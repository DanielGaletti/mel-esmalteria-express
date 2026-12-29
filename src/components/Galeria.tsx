import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { site } from '../config/site'
import { galeria, ilustrativa } from '../data/galeria'
import { Dialogo } from './Dialogo'
import { IconeInstagram } from './icones'
import { Imagem, src } from './Imagem'
import { LinkExterno } from './LinkExterno'

export function Galeria({ onEscolher }: { onEscolher: (estilo: string) => void }) {
  const [i, setI] = useState<number | null>(null)
  const foto = i === null ? null : galeria[i]
  const mover = (d: number) => setI((x) => (x === null ? x : (x + d + galeria.length) % galeria.length))

  return (
    <section id="galeria" aria-labelledby="titulo-galeria" className="pb-20 sm:pb-28">
      <div className="faixa flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <h2 id="titulo-galeria" className="titulo-secao">Escolha a sua próxima unha</h2>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-fumo">
            {ilustrativa ? 'Ideias para se inspirar, em imagens ilustrativas. Os trabalhos feitos no salão estão no Instagram.' : 'Trabalhos feitos aqui no salão. Toque para ver de perto.'}
          </p>
        </div>
        <LinkExterno href={site.instagram} className="botao botao-linha"><IconeInstagram /> Seguir {site.arroba}</LinkExterno>
      </div>
      <ul className="faixa mt-10 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
        {galeria.map((g, n) => (
          <li key={g.img} className={n === 0 ? 'col-span-2 row-span-2' : ''}>
            <button type="button" onClick={() => setI(n)} className="group relative block size-full overflow-hidden rounded-2xl text-left" aria-label={`Ampliar: ${g.titulo}`}>
              <Imagem nome={g.img} alt={g.alt} larguras={[480, 960]} w={960} h={1200}
                sizes={n === 0 ? '(min-width: 64rem) 34rem, 92vw' : '(min-width: 64rem) 17rem, 45vw'}
                className="aspect-4/5 size-full object-cover transition-transform duration-700 ease-suave group-hover:scale-[1.04]" />
              <span className="absolute bottom-2.5 left-2.5 rounded-full bg-nude px-3 py-1.5 text-xs font-semibold sm:bottom-3.5 sm:left-3.5 sm:text-sm">{g.titulo}</span>
            </button>
          </li>
        ))}
      </ul>
      <Dialogo aberto={foto !== null} onFechar={() => setI(null)} titulo={foto?.titulo ?? 'Galeria'} tipo="tela"
        onKeyDown={(e) => { if (e.key === 'ArrowRight') mover(1); if (e.key === 'ArrowLeft') mover(-1) }}>
        {foto && (
          <div className="flex min-h-0 flex-1 flex-col items-center gap-5 px-4 pb-6">
            <img key={foto.img} src={src(foto.img, 960)} alt={foto.alt} width="960" height="1200" className="painel-ativo min-h-0 w-auto max-w-full flex-1 rounded-2xl object-contain" />
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => mover(-1)} aria-label="Imagem anterior" className="grid size-13 place-items-center rounded-full border border-nude/40 hover:bg-nude/10"><ChevronLeft aria-hidden="true" /></button>
              <button type="button" onClick={() => { setI(null); onEscolher(foto.titulo) }} className="botao bg-mel px-6 text-cacau hover:bg-nude">Quero esse estilo</button>
              <button type="button" onClick={() => mover(1)} aria-label="Próxima imagem" className="grid size-13 place-items-center rounded-full border border-nude/40 hover:bg-nude/10"><ChevronRight aria-hidden="true" /></button>
            </div>
            <p className="sr-only" aria-live="polite">{foto.titulo}, imagem {i! + 1} de {galeria.length}</p>
          </div>
        )}
      </Dialogo>
    </section>
  )
}
