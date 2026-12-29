import { useEffect, useState } from 'react'
import { linkWhatsApp } from '../lib/whatsapp'
import { IconeWhatsApp } from './icones'
import { LinkExterno } from './LinkExterno'

/** Só aparece depois que o botão principal do topo sai da tela. */
export function BotaoWhatsApp() {
  const [visivel, setVisivel] = useState(false)
  useEffect(() => {
    const f = () => setVisivel(window.scrollY > window.innerHeight * 0.8)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <LinkExterno href={linkWhatsApp()} aria-label="Chamar a Mel no WhatsApp (abre em nova aba)"
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-30 grid size-14 place-items-center rounded-full bg-[#157a48] text-white shadow-[0_6px_20px_rgb(14_11_10/0.35)] transition-[opacity,scale,visibility] duration-300 hover:scale-105 ${visivel ? '' : 'invisible scale-75 opacity-0'}`}>
      <IconeWhatsApp className="size-7" />
    </LinkExterno>
  )
}
