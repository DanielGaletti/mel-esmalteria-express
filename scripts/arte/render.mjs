// Renderiza as cenas 3D em PNG usando o Chrome headless. Uso: node scripts/arte/render.mjs <pasta> [escala] [cena...]
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'
import os from 'node:os'
const dir = path.dirname(fileURLToPath(import.meta.url))
const m = { exports: {} }
new Function('module', readFileSync(path.join(dir, 'cenas.js'), 'utf8'))(m)
const [out = 'renders', k = '1', ...only] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe'
for (const [nome, c] of Object.entries(m.exports)) {
  if (only.length && !only.includes(nome)) continue
  const url = pathToFileURL(path.join(dir, 'cena.html')).href + `?s=${nome}&k=${k}`
  execFileSync(chrome, ['--headless=new', '--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars',
    `--user-data-dir=${path.join(os.tmpdir(), 'mel-render-' + process.pid)}`, '--timeout=120000',
    `--window-size=${Math.round(c.w * k)},${Math.round(c.h * k)}`, `--screenshot=${path.resolve(out, nome + '.png')}`, url], { stdio: 'ignore' })
  console.log(nome)
}
