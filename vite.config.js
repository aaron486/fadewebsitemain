import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { pathToFileURL } from 'url'

// Serves /launch and /api/beta during `vite` and `vite preview`.
// /beta, /testflight, and /waitlist redirect to the App Store, matching vercel.json.
// Production uses Vercel: public/launch.html, plus the /api/beta function.
function betaDevPlugin() {
  const betaHref = pathToFileURL(resolve(__dirname, 'api/beta.js')).href
  const appStore = 'https://apps.apple.com/us/app/fade-bet/id6756923217'
  let handlerPromise
  const loadHandler = () => {
    if (!handlerPromise) handlerPromise = import(betaHref).then((mod) => mod.default)
    return handlerPromise
  }
  const attach = (server) => {
    server.middlewares.use(async (req, res, next) => {
      if (!req.url) return next()
      const q = req.url.indexOf('?')
      const path = q === -1 ? req.url : req.url.slice(0, q)
      const search = q === -1 ? '' : req.url.slice(q)
      if (path === '/beta' || path === '/beta.html' || path === '/testflight' || path === '/waitlist') {
        res.statusCode = 307
        res.setHeader('Location', appStore)
        res.end()
        return
      }
      const pages = { '/launch': '/launch.html' }
      if (pages[path]) {
        req.url = pages[path] + search
        return next()
      }
      if (path !== '/api/beta') return next()
      try {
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
    name: 'fade-beta-dev',
    configureServer: attach,
    configurePreviewServer: attach,
  }
}

// Multi-entry: the marketing site (index.html) and the standalone
// deck builder tool (deck.html) build independently and never interfere.
export default defineConfig({
  plugins: [react(), betaDevPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        deck: resolve(__dirname, 'deck.html'),
      },
    },
  },
})
