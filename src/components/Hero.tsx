import { linkWhatsApp } from '../lib/whatsapp'
import { src } from './Imagem'
import { IconeWhatsApp } from './icones'
import { LinkExterno } from './LinkExterno'
import { StatusAgora } from './StatusAgora'

const altura = 'lg:min-h-[40rem] xl:min-h-[min(46rem,94svh)] 2xl:min-h-[min(52rem,94svh)]'

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="titulo" className={`escuro relative isolate overflow-hidden bg-preto text-claro ${altura}`}>
      <div className={`faixa relative z-10 pt-28 lg:flex lg:flex-col lg:justify-center lg:pt-20 ${altura}`}>
        <h1 id="titulo" className="max-w-[10ch] text-[3.5rem] leading-[1] sm:text-7xl xl:text-[5.6rem]">
          Você linda, a hora que quiser
        </h1>
        <p className="mt-5 max-w-[32ch] text-lg leading-relaxed text-claro/90 lg:max-w-[26ch] xl:text-xl xl:leading-relaxed">
          Unhas impecáveis em Marília, sem hora marcada. Deu vontade, é só chegar.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:max-xl:flex-col lg:max-xl:items-start">
          <LinkExterno href={linkWhatsApp()} className="botao botao-ouro"><IconeWhatsApp /> Agendar pelo WhatsApp</LinkExterno>
          <a href="#servicos" className="botao border border-claro/45 hover:border-ouro hover:text-ouro">Ver serviços</a>
        </div>
        <p className="mt-6 text-sm"><StatusAgora /></p>
      </div>
      <img src={src('hero', 1000)} srcSet={`${src('hero', 1000)} 1000w, ${src('hero', 2000)} 2000w`}
        sizes="(min-width: 64rem) 66vw, 130vw" width="2000" height="1333" fetchPriority="high"
        alt="Manicure passando esmalte rosa-claro na unha de uma cliente"
        className="heroi-img mt-8 block aspect-square h-auto w-full object-cover sm:aspect-3/2 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:h-full lg:w-[66%]" />
    </section>
  )
}
