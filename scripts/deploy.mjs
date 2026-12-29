// Publica dist/ na branch gh-pages (GitHub Pages). A branch contém só arquivos gerados.
import { execFileSync } from 'node:child_process'
const git = (args, cwd) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim()
const origem = git(['remote', 'get-url', 'origin'])
const nome = git(['config', 'user.name']), email = git(['config', 'user.email'])
git(['init', '-q', '-b', 'gh-pages'], 'dist')
git(['add', '-A'], 'dist')
git(['-c', `user.name=${nome}`, '-c', `user.email=${email}`, 'commit', '-q', '-m', 'Publica o site'], 'dist')
git(['push', '-f', origem, 'gh-pages'], 'dist')
console.log('Publicado em gh-pages')
