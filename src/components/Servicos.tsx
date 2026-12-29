import { useRef, useState, type KeyboardEvent } from 'react'
import { Clock } from 'lucide-react'
import { categorias } from '../data/servicos'
import { Imagem } from './Imagem'

export function Servicos({ onEscolher }: { onEscolher: (id: string) => void }) {
  const [ativa, setAtiva] = useState(0)
  const abas = useRef<(HTMLButtonElement | null)[]>([])
  const teclas = (e: KeyboardEvent) => {
    const n = categorias.length
    const alvo = ({ ArrowRight: (ativa + 1) % n, ArrowLeft: (ativa - 1 + n) % n, Home: 0, End: n - 1 } as Record<string, number>)[e.key]
    if (alvo === undefined) return
    e.preventDefault()
    setAtiva(alvo)
    abas.current[alvo]?.focus()
  }

  return (
    <section id="servicos" aria-labelledby="titulo-servicos" className="py-20 sm:py-28">
      <div className="faixa text-center">
        <h2 id="titulo-servicos" className="titulo-secao">O que vamos fazer hoje?</h2>
        <p className="mx-auto mt-4 max-w-[50ch] text-lg leading-relaxed text-fumo">
          Escolha uma categoria, depois o serviço. Os valores você confirma pelo WhatsApp.
        </p>
      </div>
      <div className="faixa mt-10 max-sm:px-0">
        <div role="tablist" aria-label="Categorias de serviços" onKeyDown={teclas}
          className="flex snap-x gap-3 overflow-x-auto pb-2 pt-1.5 [scrollbar-width:none] items-start max-lg:px-5 lg:grid lg:grid-cols-6 lg:items-start lg:gap-4 lg:overflow-visible">
          {categorias.map((c, i) => (
            <button key={c.id} ref={(el) => { abas.current[i] = el }} type="button" role="tab" id={`aba-${c.id}`} aria-controls={`painel-${c.id}`}
              aria-selected={i === ativa} tabIndex={i === ativa ? 0 : -1} onClick={() => setAtiva(i)}
              className="group w-36 shrink-0 snap-start scroll-ml-5 text-left sm:w-44 lg:w-auto">
              <span className="block overflow-hidden rounded-xl outline-2 outline-offset-3 outline-transparent transition-[outline-color] duration-300 group-aria-selected:outline-bronze">
                <Imagem nome={c.img} alt="" larguras={[480, 960]} w={960} h={1200} sizes="(min-width: 64rem) 11rem, 11rem"
                  className="aspect-4/5 w-full object-cover transition-transform duration-700 ease-suave group-hover:scale-[1.05]" />
              </span>
              <span className="mt-4 block font-semibold leading-snug underline-offset-4 decoration-bronze decoration-2 group-aria-selected:underline">{c.nome}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="faixa mt-8 lg:min-h-[27rem]">
        {categorias.map((c, i) => (
          <div key={c.id} role="tabpanel" id={`painel-${c.id}`} aria-labelledby={`aba-${c.id}`} hidden={i !== ativa} className="painel-ativo">
            <ul className="divide-y divide-linha border-y border-linha">
              {c.servicos.map((s) => (
                <li key={s.id}>
                  <article className="grid items-center gap-x-8 gap-y-3 py-6 sm:grid-cols-[1fr_9.5rem_auto]">
                    <div>
                      <h3 className="text-[1.7rem] leading-tight">{s.nome}</h3>
                      <p className="mt-1 leading-relaxed text-fumo">{s.descricao}</p>
                    </div>
                    <p className="flex items-center gap-2 text-sm text-fumo">
                      <Clock className="size-4" aria-hidden="true" /><span className="sr-only">Tempo médio: </span>{s.tempo}
                    </p>
                    <button type="button" onClick={() => onEscolher(s.id)} aria-label={`Escolher ${s.nome}`} className="botao botao-linha min-h-12 max-sm:mt-1">Escolher</button>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="mt-4 text-sm text-fumo">Tempos médios estimados. Podem variar conforme o serviço e o movimento do dia.</p>
      </div>
    </section>
  )
}
