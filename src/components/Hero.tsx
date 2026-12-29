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
      <picture>
        <source media="(min-width: 64rem)" type="image/webp" width="2000" height="1125" sizes="100vw"
          srcSet={`${src('hero-desktop', 1400)} 1400w, ${src('hero-desktop', 2000)} 2000w`} />
        <img src={src('hero-mobile', 720)} srcSet={`${src('hero-mobile', 720)} 720w, ${src('hero-mobile', 1080)} 1080w`} sizes="100vw"
          width="1080" height="1080" fetchPriority="high"
          alt="Leque de unhas vermelhas com uma dourada ao centro, sobre cetim preto e um fio dourado que forma um coração"
          className="heroi-img -mt-20 block h-auto w-full sm:mx-auto sm:max-w-2xl lg:absolute lg:inset-0 lg:mt-0 lg:h-full lg:max-w-none lg:object-cover lg:object-right" />
      </picture>
    </section>
  )
}
