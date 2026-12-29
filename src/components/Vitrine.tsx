import { Imagem } from './Imagem'

/** Fileira de esmaltes entre os diferenciais e os serviços. */
export function Vitrine() {
  return (
    <Imagem nome="esmaltes" alt="Sete vidros de esmalte com tampa preta e anel dourado: nude, vermelho, rosé, vinho, dourado, framboesa e preto"
      larguras={[1000, 2000]} w={2000} h={760} sizes="(min-width: 48rem) 100vw, 200vw" className="h-60 w-full object-cover sm:h-auto" />
  )
}
