import { useEffect, useState } from 'react'
import { situacao } from '../lib/horario'

/** Calculado só no navegador: o HTML pré-renderizado mostra o texto neutro. */
export function StatusAgora() {
  const [s, setS] = useState<ReturnType<typeof situacao> | null>(null)
  useEffect(() => {
    const f = () => setS(situacao())
    f()
    const t = setInterval(f, 60_000)
    return () => clearInterval(t)
  }, [])
  return (
    <span className="inline-flex items-center gap-2.5 font-medium">
      <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${s?.aberto ? 'bg-[#5fc27e]' : 'bg-ouro'}`} />
      {s?.texto ?? 'Aberto de terça a sábado, a partir das 9h'}
    </span>
  )
}
