import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { pathToFileURL } from 'url'

// Serves /beta, /launch, /ugc, and /api/beta during `vite` and `vite preview`.
// Production uses Vercel: public/beta.html, public/launch.html, public/ugc.html, plus the /api/beta function.
function betaDevPlugin() {
  const betaHref = pathToFileURL(resolve(__dirname, 'api/beta.js')).href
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
      const pages = { '/beta': '/beta.html', '/launch': '/launch.html', '/ugc': '/ugc.html' }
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
