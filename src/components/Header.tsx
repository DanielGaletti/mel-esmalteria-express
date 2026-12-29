import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navegacao } from '../config/site'
import { Marca } from './Marca'

function useSecaoAtiva() {
  const [ativa, setAtiva] = useState('inicio')
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setAtiva(e.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    navegacao.forEach(({ id }) => { const el = document.getElementById(id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [])
  return ativa
}

export function Header({ onAgendar }: { onAgendar: () => void }) {
  const ativa = useSecaoAtiva()
  const [menu, setMenu] = useState(false)
  const [rolou, setRolou] = useState(false)
  useEffect(() => {
    const f = () => setRolou(window.scrollY > 12)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    if (!menu) return
    const f = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false)
    window.addEventListener('keydown', f)
    return () => window.removeEventListener('keydown', f)
  }, [menu])

  return (
    <header className={`escuro fixed inset-x-0 top-0 z-40 border-b text-claro transition-colors duration-300 ${rolou || menu ? 'border-claro/15 bg-preto' : 'border-transparent'}`}>
      <div className="faixa flex h-18 items-center justify-between gap-4">
        <a href="#inicio" aria-label="Mel Esmalteria Express, início" onClick={() => setMenu(false)}><Marca /></a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-1">
            {navegacao.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} aria-current={ativa === n.id ? 'location' : undefined}
                  className="block border-b-2 border-transparent px-3 py-2 text-[0.95rem] font-medium transition-colors hover:border-claro/40 aria-[current]:border-ouro">
                  {n.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => { setMenu(false); onAgendar() }} className="botao botao-ouro min-h-11 whitespace-nowrap px-5 text-sm">
            Agendar<span className="-ml-1 hidden sm:inline"> horário</span>
          </button>
          <button type="button" className="-mr-2 grid size-12 place-items-center rounded-full lg:hidden" aria-expanded={menu} aria-controls="menu-celular"
            aria-label={menu ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenu(!menu)}>
            {menu ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="menu-celular" aria-label="Menu do celular" hidden={!menu} className="border-t border-claro/15 bg-preto lg:hidden">
        <ul className="faixa divide-y divide-claro/15 pb-4">
          {navegacao.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={() => setMenu(false)} aria-current={ativa === n.id ? 'location' : undefined}
                className="block py-3.5 font-titulo text-2xl aria-[current]:text-ouro">{n.rotulo}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
