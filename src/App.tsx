import { useCallback, useState } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Diferenciais } from './components/Diferenciais'
import { Servicos } from './components/Servicos'
import { Gel } from './components/Gel'
import { Galeria } from './components/Galeria'
import { Vitrine } from './components/Vitrine'
import { Sobre } from './components/Sobre'
import { Contato } from './components/Contato'
import { Footer } from './components/Footer'
import { Agendamento, type PedidoAberto } from './components/Agendamento'
import { Privacidade } from './components/Privacidade'
import { BotaoWhatsApp } from './components/BotaoWhatsApp'

export function App() {
  const [pedido, setPedido] = useState<PedidoAberto | null>(null)
  const [privacidade, setPrivacidade] = useState(false)
  const agendar = useCallback((p: PedidoAberto = {}) => setPedido(p), [])

  return (
    <>
      <a href="#conteudo" className="sr-only z-50 rounded-full bg-preto px-5 py-3 text-claro focus:not-sr-only focus:fixed focus:left-4 focus:top-3">
        Pular para o conteúdo
      </a>
      <Header onAgendar={() => agendar()} />
      <main id="conteudo">
        <Hero />
        <Diferenciais />
        <Vitrine />
        <Servicos onEscolher={(servico) => agendar({ servico })} />
        <Gel onEscolher={() => agendar({ servico: 'esmaltacao-gel' })} />
        <Galeria onEscolher={(estilo) => agendar({ servico: 'decoradas', obs: `Gostei do estilo "${estilo}" da galeria.` })} />
        <Sobre />
        <Contato />
      </main>
      <Footer onPrivacidade={() => setPrivacidade(true)} />
      <BotaoWhatsApp />
      <Agendamento pedido={pedido} onFechar={() => setPedido(null)} onPrivacidade={() => setPrivacidade(true)} />
      <Privacidade aberta={privacidade} onFechar={() => setPrivacidade(false)} />
    </>
  )
}
