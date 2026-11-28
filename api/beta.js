// Beta landing capture for /beta.
//
// Every join click and waitlist signup is written as one JSON line
// (Vercel function logs, or the dev server terminal).
//
// To deliver waitlist emails somewhere durable, set BETA_WAITLIST_WEBHOOK_URL
// to an https endpoint. Each signup is POSTed as JSON. Slack incoming
// webhooks, Zapier, Make, and Formspree all accept that. The route still
// succeeds when the variable is unset — nothing secret is required to deploy.

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];
const PLATFORMS = new Set(['ios', 'android', 'other']);
const MAX_BODY = 8192;

function clip(value, max) {
  return String(value == null ? '' : value).replace(/[\r\n\t]/g, ' ').trim().slice(0, max);
}

function parseBody(text) {
  const raw = String(text || '').trim();
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    /* fall through */
  }
  if (!raw.includes('=')) return {};
  const out = {};
  new URLSearchParams(raw).forEach((v, k) => { out[k] = v; });
  return out;
}

async function readBody(req) {
  if (req.body != null && req.body !== '') {
    if (typeof req.body === 'string') return parseBody(req.body);
    if (typeof Buffer !== 'undefined' && Buffer.isBuffer(req.body)) return parseBody(req.body.toString('utf8'));
    if (typeof req.body === 'object') return req.body;
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) return { __tooBig: true };
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  return parseBody(Buffer.concat(chunks).toString('utf8'));
}

function header(req, name) {
  const headers = req.headers || {};
  const value = headers[name] || headers[name.toLowerCase()];
  if (Array.isArray(value)) return value[0] || '';
  return value || '';
}

function originAllowed(req) {
  const origin = header(req, 'origin') || header(req, 'referer');
  if (!origin) return true;
  let host = '';
  try {
    host = new URL(origin).hostname;
  } catch {
    return false;
  }
  if (host === 'localhost' || host === '127.0.0.1') return true;
  if (host === 'fade.bet' || host.endsWith('.fade.bet')) return true;
  if (host.endsWith('.vercel.app')) return true;
  return false;
}

function utms(body) {
  const out = {};
  for (const key of UTM_KEYS) {
    const value = clip(body[key], 120);
    if (value) out[key] = value;
  }
  return out;
}

function validEmail(email) {
  if (!email || email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

async function forwardWaitlist(payload) {
  const url = process.env.BETA_WAITLIST_WEBHOOK_URL || '';
  if (!url) return 'log';
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    console.error(JSON.stringify({ event: 'beta_waitlist_webhook_error', reason: 'invalid_url' }));
    return 'log';
  }
  if (parsed.protocol !== 'https:') {
    console.error(JSON.stringify({ event: 'beta_waitlist_webhook_error', reason: 'https_required' }));
    return 'log';
  }
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) {
      console.error(JSON.stringify({ event: 'beta_waitlist_webhook_error', status: response.status }));
      return 'log';
    }
    return 'webhook';
  } catch (err) {
    console.error(JSON.stringify({
      event: 'beta_waitlist_webhook_error',
      reason: clip(err && err.name, 40) || 'fetch_failed',
    }));
    return 'log';
  }
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    send(res, 204, {});
    return;
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    send(res, 405, { ok: false, error: 'method' });
    return;
  }
  if (!originAllowed(req)) {
    send(res, 403, { ok: false, error: 'origin' });
    return;
  }

  const body = await readBody(req);
  if (body.__tooBig) {
    send(res, 413, { ok: false, error: 'too_large' });
    return;
  }
  if (clip(body.website, 200)) {
    send(res, 200, { ok: true });
    return;
  }

  const kind = clip(body.kind, 20);
  const platform = PLATFORMS.has(body.platform) ? body.platform : 'other';
  const record = {
    platform,
    path: clip(body.path, 200) || '/beta',
    ...utms(body),
    created_at: new Date().toISOString(),
  };

  if (kind === 'click') {
    console.log(JSON.stringify({ event: 'beta_join_click', ...record }));
    send(res, 200, { ok: true });
    return;
  }

  if (kind === 'waitlist') {
    const email = clip(body.email, 254).toLowerCase();
    if (!validEmail(email)) {
      send(res, 400, { ok: false, error: 'email' });
      return;
    }
    const payload = {
      text: `Fade beta waitlist: ${email}`,
      event: 'beta_waitlist',
      email,
      ...record,
    };
    console.log(JSON.stringify(payload));
    const stored = await forwardWaitlist(payload);
    send(res, 200, { ok: true, stored });
    return;
  }

  send(res, 400, { ok: false, error: 'kind' });
}
