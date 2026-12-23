import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { pathToFileURL } from 'url'

// Old Fade Media URLs redirect home during `vite` and `vite preview`.
// Production uses the matching redirects in vercel.json.
function fadeMediaRedirectPlugin() {
  const gone = new Set([
    '/fademedia',
    '/fademedia.html',
    '/fade-media',
    '/fade-media.html',
    '/article',
    '/article.html',
  ])
  const attach = (server) => {
    server.middlewares.use((req, res, next) => {
      if (!req.url) return next()
      const q = req.url.indexOf('?')
      const path = q === -1 ? req.url : req.url.slice(0, q)
      if (!gone.has(path)) return next()
      res.statusCode = 307
      res.setHeader('Location', '/')
      res.end()
    })
  }
  return {
    name: 'fade-media-redirects',
    configureServer: attach,
    configurePreviewServer: attach,
  }
}

// Serves /gate, protects /roster, and handles /api/gate during `vite` and `vite preview`.
// Production uses Vercel middleware, public/gate.html, and the /api/gate function.
function rosterGatePlugin() {
  const gateHref = pathToFileURL(resolve(__dirname, 'api/gate.js')).href
  let handlerPromise
  const loadHandler = () => {
    if (!handlerPromise) handlerPromise = import(gateHref).then((mod) => mod.default)
    return handlerPromise
  }
  const attach = (server) => {
    server.middlewares.use(async (req, res, next) => {
      if (!req.url) return next()
      const q = req.url.indexOf('?')
      const path = q === -1 ? req.url : req.url.slice(0, q)
      const search = q === -1 ? '' : req.url.slice(q)
      if (path === '/gate') {
        req.url = '/gate.html' + search
        return next()
      }
      if (path === '/roster' || path === '/roster.html') {
        const cookie = req.headers.cookie || ''
        if (!cookie.includes('fmgate=ok')) {
          const dest = encodeURIComponent(path + search)
          res.statusCode = 302
          res.setHeader('Location', '/gate?next=' + dest)
          res.end()
          return
        }
        if (path === '/roster') {
          req.url = '/roster.html' + search
        }
        return next()
      }
      if (path !== '/api/gate') return next()
      try {
        const chunks = []
        for await (const chunk of req) chunks.push(chunk)
        if (chunks.length) req.body = Buffer.concat(chunks).toString('utf8')
        const handler = await loadHandler()
        await handler(req, res)
      } catch (err) {
        console.error(err)
        if (!res.headersSent) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(JSON.stringify({ ok: false }))
        }
      }
    })
  }
  return {
    name: 'fade-roster-gate',
    configureServer: attach,
    configurePreviewServer: attach,
  }
}

// Serves /launch during `vite` and `vite preview`.
// /beta, /testflight, /waitlist, and the bio short links redirect to the App Store,
// matching vercel.json. Production uses Vercel: public/launch.html.
function launchDevPlugin() {
  const appStore = 'https://apps.apple.com/us/app/fade-bet/id6756923217'
  const storeRedirects = new Set([
    '/beta',
    '/beta.html',
    '/testflight',
    '/waitlist',
    '/tiktok',
    '/ig',
    '/instagram',
    '/x',
    '/reddit',
    '/join',
  ])
  const attach = (server) => {
    server.middlewares.use((req, res, next) => {
      if (!req.url) return next()
      const q = req.url.indexOf('?')
      const path = q === -1 ? req.url : req.url.slice(0, q)
      const search = q === -1 ? '' : req.url.slice(q)
      if (storeRedirects.has(path)) {
        res.statusCode = 307
        res.setHeader('Location', appStore)
        res.end()
        return
      }
      if (path === '/launch') {
        req.url = '/launch.html' + search
      }
      next()
    })
  }
  return {
    name: 'fade-launch-dev',
    configureServer: attach,
    configurePreviewServer: attach,
  }
}

// Multi-entry: the marketing site (index.html) and the standalone
// deck builder tool (deck.html) build independently and never interfere.
export default defineConfig({
  plugins: [react(), fadeMediaRedirectPlugin(), rosterGatePlugin(), launchDevPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        deck: resolve(__dirname, 'deck.html'),
      },
    },
  },
})
