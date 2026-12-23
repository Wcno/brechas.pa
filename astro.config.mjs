import { defineConfig } from 'astro/config'

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  // GitHub Pages sirve el sitio en una subcarpeta. En local se usa la raíz.
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
})
