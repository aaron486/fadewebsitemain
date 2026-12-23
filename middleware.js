// Server-side access gate for the roster page.
export const config = { matcher: ['/roster', '/roster.html'] };

export default function middleware(req) {
  const cookie = req.headers.get('cookie') || '';
  if (cookie.includes('fmgate=ok')) return;
  const url = new URL(req.url);
  const next = encodeURIComponent(url.pathname + url.search);
  return Response.redirect(new URL('/gate?next=' + next, req.url), 302);
}
