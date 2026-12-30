import { defineConfig } from 'astro/config'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const base = process.env.ASTRO_BASE || '/'
export default defineConfig({
  base,
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [
    {
      name: 'portable-public-files',
      hooks: {
        // Astro handles its own chunks. Qualify literal public paths in the single static page too.
        'astro:build:done': ({ dir }) => {
          const prefix = base.replace(/\/+$/, '')
          if (!prefix) return
          const path = join(fileURLToPath(dir), 'index.html')
          const page = readFileSync(path, 'utf8').replace(
            /((?:src|href|poster)=["']|url\(["']?)(\/(?!\/)[^"')\s>]+)/g,
            (match, lead, url) => (url.startsWith(prefix + '/') ? match : lead + prefix + url),
          )
          writeFileSync(path, page)
        },
      },
    },
  ],
})
