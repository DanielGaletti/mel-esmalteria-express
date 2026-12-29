import { useEffect, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { X } from 'lucide-react'

interface Props { aberto: boolean; onFechar: () => void; titulo: string; tipo?: 'gaveta' | 'tela'; onKeyDown?: (e: KeyboardEvent) => void; children: ReactNode }

/** <dialog> nativo: prende o foco, fecha com Esc e devolve o foco ao botão de origem. */
export function Dialogo({ aberto, onFechar, titulo, tipo = 'gaveta', onKeyDown, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (aberto && !d.open) d.showModal()
    if (!aberto && d.open) d.close()
  }, [aberto])

  return (
    <dialog ref={ref} aria-label={titulo} className={tipo === 'tela' ? 'tela escuro' : 'gaveta'} onClose={onFechar} onKeyDown={onKeyDown}
      onClick={(e) => { if (e.target === e.currentTarget) onFechar() }}>
      {aberto && (
        <div className={tipo === 'tela' ? 'flex h-full flex-col' : 'p-6 pb-10 sm:p-8'}>
          <div className={`flex items-start justify-between gap-4 ${tipo === 'tela' ? 'p-4 sm:px-8' : 'mb-6'}`}>
            <h2 className="pt-1 text-3xl leading-tight">{titulo}</h2>
            <button type="button" onClick={onFechar} aria-label="Fechar" className="-mr-2 grid size-12 shrink-0 place-items-center rounded-full hover:bg-current/10">
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  )
}
