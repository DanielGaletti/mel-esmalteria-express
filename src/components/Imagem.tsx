const base = import.meta.env.BASE_URL
export const src = (nome: string, largura: number) => `${base}img/${nome}-${largura}.webp`

interface Props { nome: string; alt: string; larguras: [number, number]; w: number; h: number; sizes: string; className?: string }
export function Imagem({ nome, alt, larguras: [menor, maior], w, h, sizes, className }: Props) {
  return (
    <img src={src(nome, menor)} srcSet={`${src(nome, menor)} ${menor}w, ${src(nome, maior)} ${maior}w`} sizes={sizes}
      width={w} height={h} alt={alt} loading="lazy" decoding="async" className={className} />
  )
}
