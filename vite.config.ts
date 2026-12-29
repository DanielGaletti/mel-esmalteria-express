import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { montarHead } from './src/seo/head'

// Domínio próprio: defina SITE_URL (com barra no final) antes do build.
const SITE_URL = process.env.SITE_URL || 'https://danielgaletti.github.io/mel-esmalteria-express/'

export default defineConfig(({ command }) => ({
  base: new URL(SITE_URL).pathname,
  plugins: [
    react(),
    tailwindcss(),
    { name: 'mel-seo', transformIndexHtml: (html: string) => html.replace('<!--head-->', () => montarHead(SITE_URL, command === 'build')) },
  ],
  server: { port: 5178, strictPort: true },
  preview: { port: 4178, strictPort: true },
}))
