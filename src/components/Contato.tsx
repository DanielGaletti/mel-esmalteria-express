import { MapPin } from 'lucide-react'
import { horariosTexto, links, site } from '../config/site'
import { linkWhatsApp } from '../lib/whatsapp'
import { IconeInstagram, IconeWhatsApp } from './icones'
import { LinkExterno } from './LinkExterno'

export function Contato() {
  const e = site.endereco
  return (
    <section id="contato" aria-labelledby="titulo-contato" className="escuro bg-cacau text-nude">
      <div className="faixa grid gap-12 py-20 sm:py-28 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div>
          <h2 id="titulo-contato" className="titulo-secao">Vem para a Mel</h2>
          <address className="mt-6 text-lg not-italic leading-relaxed">
            {e.rua}<br />{e.bairro}, {e.cidade} - {e.uf}<br />CEP {e.cep}
          </address>
          <dl className="mt-8 divide-y divide-nude/20 border-y border-nude/20">
            {horariosTexto.map((h) => (
              <div key={h.dias} className="flex justify-between gap-4 py-3.5"><dt>{h.dias}</dt><dd className="font-semibold tabular-nums">{h.horas}</dd></div>
            ))}
          </dl>
          <p className="mt-3 text-sm text-nude/80">Em feriados e no fim de ano, confirme antes pelo WhatsApp.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <LinkExterno href={linkWhatsApp()} className="botao bg-mel text-cacau hover:bg-nude"><IconeWhatsApp /> {site.telefone}</LinkExterno>
            <LinkExterno href={links.rota} className="botao border border-nude/40 hover:bg-nude/10"><MapPin className="size-5" aria-hidden="true" /> Traçar rota</LinkExterno>
          </div>
          <LinkExterno href={site.instagram} className="mt-5 inline-flex min-h-12 items-center gap-2.5 underline decoration-mel underline-offset-4 hover:text-mel"><IconeInstagram /> {site.arroba}</LinkExterno>
        </div>
        <iframe src={links.mapa} title="Mapa com a localização da Mel Esmalteria Express em Marília" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
          width="600" height="480" className="h-96 w-full rounded-2xl border-0 bg-nude/10 lg:h-full lg:min-h-[30rem]" />
      </div>
    </section>
  )
}
