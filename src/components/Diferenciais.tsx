import { Armchair, Clock, ShieldCheck, Sparkles } from 'lucide-react'

const itens = [
  { Icone: Clock, titulo: 'Sem hora marcada', texto: 'Chegue dentro do horário e seja atendida. Quer saber do movimento? Pergunte no WhatsApp.' },
  { Icone: ShieldCheck, titulo: 'Biossegurança', texto: 'Higiene e esterilização dos instrumentos levadas a sério em cada atendimento.' },
  { Icone: Sparkles, titulo: 'Cor que dura', texto: 'Esmaltação em gel que não descasca, com até 15 dias de durabilidade.' },
  { Icone: Armchair, titulo: 'Lugar gostoso', texto: 'Mão, pé, cabelo e estética no mesmo endereço, com calma para você respirar.' },
]

export function Diferenciais() {
  return (
    <section aria-labelledby="titulo-express" className="bg-rosa text-grafite">
      <div className="faixa py-14 sm:py-16">
        <h2 id="titulo-express" className="sr-only">Por que escolher a Mel</h2>
        <ul className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          {itens.map(({ Icone, titulo, texto }) => (
            <li key={titulo} className="grid grid-cols-[auto_1fr] gap-x-4 lg:block">
              <Icone className="mt-1 size-7 text-bronze lg:mb-4" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <h3 className="text-[1.75rem] leading-tight">{titulo}</h3>
                <p className="mt-1.5 leading-relaxed">{texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
