import { useRef, useState, type KeyboardEvent } from 'react'
import { Clock } from 'lucide-react'
import { categorias } from '../data/servicos'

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
      <div className="faixa">
        <h2 id="titulo-servicos" className="titulo-secao">O que vamos fazer hoje?</h2>
        <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-fumo">
          Escolha o serviço e a gente já leva a informação pronta para o WhatsApp. Os valores você confirma por lá.
        </p>
      </div>
      <div className="faixa mt-9 max-sm:px-0">
        <div role="tablist" aria-label="Categorias de serviços" onKeyDown={teclas}
          className="flex snap-x gap-2 overflow-x-auto p-1 [scrollbar-width:none] max-sm:px-5 sm:-mx-1 sm:flex-wrap">
          {categorias.map((c, i) => (
            <button key={c.id} ref={(el) => { abas.current[i] = el }} type="button" role="tab" id={`aba-${c.id}`} aria-controls={`painel-${c.id}`}
              aria-selected={i === ativa} tabIndex={i === ativa ? 0 : -1} onClick={() => setAtiva(i)}
              className="min-h-12 shrink-0 snap-start scroll-ml-5 rounded-full border border-grafite/25 px-5 font-medium transition-colors hover:border-grafite aria-selected:border-mel aria-selected:bg-mel aria-selected:text-cacau">
              {c.nome}
            </button>
          ))}
        </div>
      </div>
      <div className="faixa mt-6 lg:min-h-[27rem]">
        {categorias.map((c, i) => (
          <div key={c.id} role="tabpanel" id={`painel-${c.id}`} aria-labelledby={`aba-${c.id}`} hidden={i !== ativa} className="painel-ativo">
            <ul className="divide-y divide-linha border-y border-linha">
              {c.servicos.map((s) => (
                <li key={s.id}>
                  <article className="grid items-center gap-x-8 gap-y-3 py-6 sm:grid-cols-[1fr_9.5rem_auto]">
                    <div>
                      <h3 className="text-[1.75rem] leading-tight">{s.nome}</h3>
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
