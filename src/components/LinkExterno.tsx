import type { ComponentProps } from 'react'

/** Todo link para fora do site abre em nova aba, sem acesso a esta página. */
export function LinkExterno({ children, ...props }: ComponentProps<'a'>) {
  return <a {...props} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (abre em nova aba)</span></a>
}
