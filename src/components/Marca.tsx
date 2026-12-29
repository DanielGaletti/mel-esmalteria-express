import { useId } from 'react'
import { logoPath } from './logo-path'

/** Assinatura da Mel em vetor. Usar sempre sobre fundo escuro. */
export function Marca({ className = 'h-11' }: { className?: string }) {
  const id = useId()
  return (
    <svg viewBox="0 0 300 96" className={`w-auto ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={id} x2="1"><stop stopColor="#cf9a48" /><stop offset=".55" stopColor="#f5dfa0" /><stop offset="1" stopColor="#d9a856" /></linearGradient>
      </defs>
      <path fill={`url(#${id})`} d={logoPath} />
    </svg>
  )
}
