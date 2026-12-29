import { Imagem } from './Imagem'

const fatos = [
  { valor: '60 segundos', texto: 'para secar na cabine' },
  { valor: 'Até 15 dias', texto: 'de durabilidade' },
  { valor: 'Não descasca', texto: 'e mantém o brilho' },
]

export function Gel({ onEscolher }: { onEscolher: () => void }) {
  return (
    <section aria-labelledby="titulo-gel" className="escuro bg-preto text-claro">
      <div className="grid lg:grid-cols-2">
        <div className="order-last flex flex-col justify-center px-5 py-16 sm:px-8 lg:order-first lg:ml-auto lg:w-full lg:max-w-[36rem] lg:py-24 lg:pr-16">
          <h2 id="titulo-gel" className="titulo-secao">A esmaltação em gel</h2>
          <dl className="mt-8 divide-y divide-claro/20 border-y border-claro/20">
            {fatos.map((f) => (
              <div key={f.valor} className="flex flex-col gap-x-6 py-5 sm:flex-row sm:items-baseline sm:justify-between">
                <dt className="font-titulo text-3xl text-ouro sm:text-4xl">{f.valor}</dt>
                <dd className="text-claro/85">{f.texto}</dd>
              </div>
            ))}
          </dl>
          <button type="button" onClick={onEscolher} className="botao botao-ouro mt-9 self-start">Quero fazer em gel</button>
        </div>
        <div className="relative">
          <Imagem nome="gel" alt="Mão de cliente dentro da cabine de luz que seca o gel" larguras={[640, 1200]} w={1200} h={1400}
            sizes="(min-width: 64rem) 50vw, 100vw" className="aspect-square size-full object-cover lg:absolute lg:inset-0 lg:aspect-auto" />
        </div>
      </div>
    </section>
  )
}
