import { Star } from 'lucide-react'
import { links } from '../config/site'
import { Imagem } from './Imagem'
import { LinkExterno } from './LinkExterno'

export function Sobre() {
  return (
    <section id="sobre" aria-labelledby="titulo-sobre" className="bg-areia/45">
      <div className="grid lg:grid-cols-2">
        <div className="relative">
          <Imagem nome="sobre" alt="Três vidros de esmalte, nas cores mel, vermelho e nude, ao lado de unhas nas mesmas cores" larguras={[640, 1200]} w={1200} h={1400}
          sizes="(min-width: 64rem) 50vw, 100vw" className="aspect-5/4 size-full object-cover lg:absolute lg:inset-0 lg:aspect-auto" />
        </div>
        <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:max-w-[36rem] lg:py-20 lg:pl-16">
          <h2 id="titulo-sobre" className="titulo-secao">Express no relógio, sem pressa no cuidado</h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed">
            <p>A ideia da Mel é simples: se arrumar não deveria depender de agenda cheia. Por isso o atendimento é sem hora marcada, no Bairro Aeroporto, em Marília.</p>
            <p>Você chega, escolhe a cor, senta e respira. Pode ser a unha de sempre, o cabelo da festa ou uma hora só sua no meio da semana. O que importa é sair daqui se sentindo bonita do seu jeito.</p>
            <p>E bonita com segurança: higiene do espaço e esterilização dos instrumentos fazem parte do serviço. Ficou com dúvida? É só perguntar.</p>
          </div>
          <LinkExterno href={links.avaliacoes} className="botao botao-linha mt-8 self-start"><Star className="size-5" aria-hidden="true" /> Ver avaliações no Google</LinkExterno>
        </div>
      </div>
    </section>
  )
}
