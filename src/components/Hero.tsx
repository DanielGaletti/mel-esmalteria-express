import { linkWhatsApp } from '../lib/whatsapp'
import { src } from './Imagem'
import { IconeWhatsApp } from './icones'
import { LinkExterno } from './LinkExterno'
import { StatusAgora } from './StatusAgora'

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="titulo" className="relative isolate overflow-hidden bg-[#dbcdbe] lg:min-h-[40rem] xl:min-h-[min(46rem,94svh)] 2xl:min-h-[min(52rem,94svh)]">
      <div className="faixa relative z-10 pt-28 lg:flex lg:min-h-[40rem] xl:min-h-[min(46rem,94svh)] 2xl:min-h-[min(52rem,94svh)] lg:flex-col lg:justify-start lg:pt-32 xl:pt-36">
        <h1 id="titulo" className="max-w-[11ch] text-[3.35rem] leading-[0.94] tracking-[-0.03em] sm:text-7xl xl:text-[5.4rem]">
          Unhas impecáveis, a hora que você quiser.
        </h1>
        <p className="mt-5 max-w-[34ch] text-lg leading-relaxed lg:max-w-[26ch] xl:text-xl xl:leading-relaxed">
          Esmalteria em Marília sem hora marcada. Deu vontade, é só chegar.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <LinkExterno href={linkWhatsApp()} className="botao botao-cheio"><IconeWhatsApp /> Agendar pelo WhatsApp</LinkExterno>
          <a href="#servicos" className="botao botao-linha">Ver serviços</a>
        </div>
        <p className="mt-6 text-sm"><StatusAgora /></p>
      </div>
      <picture>
        <source media="(min-width: 64rem)" type="image/webp" width="2000" height="1125" sizes="100vw"
          srcSet={`${src('hero-desktop', 1400)} 1400w, ${src('hero-desktop', 2000)} 2000w`} />
        <img src={src('hero-mobile', 720)} srcSet={`${src('hero-mobile', 720)} 720w, ${src('hero-mobile', 1080)} 1080w`} sizes="100vw"
          width="1080" height="1080" fetchPriority="high"
          alt="Leque de cinco unhas em tons de mel, tartaruga, glitter dourado e francesinha sobre um fio de mel"
          className="heroi-img -mt-14 block h-auto w-full sm:mx-auto sm:max-w-2xl lg:absolute lg:inset-0 lg:mt-0 lg:h-full lg:max-w-none lg:object-cover lg:object-right" />
      </picture>
    </section>
  )
}
