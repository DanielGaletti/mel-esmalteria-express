import { useEffect, useState, type FormEvent } from 'react'
import { Clock } from 'lucide-react'
import { categorias, todosServicos } from '../data/servicos'
import { diaFechado, hojeEmMarilia } from '../lib/horario'
import { linkWhatsApp, mensagemPedido } from '../lib/whatsapp'
import { Dialogo } from './Dialogo'
import { IconeWhatsApp } from './icones'

export interface PedidoAberto { servico?: string; obs?: string }
const periodos = ['Manhã', 'Tarde', 'Fim do dia']

export function Agendamento({ pedido, onFechar, onPrivacidade }: { pedido: PedidoAberto | null; onFechar: () => void; onPrivacidade: () => void }) {
  return (
    <Dialogo aberto={pedido !== null} onFechar={onFechar} titulo="Combinar meu horário">
      {pedido && <Formulario pedido={pedido} onFechar={onFechar} onPrivacidade={onPrivacidade} />}
    </Dialogo>
  )
}

/** Nada é salvo: os campos vivem só na memória da página até abrir o WhatsApp. */
function Formulario({ pedido, onFechar, onPrivacidade }: { pedido: PedidoAberto; onFechar: () => void; onPrivacidade: () => void }) {
  const [id, setId] = useState(pedido.servico ?? '')
  const [data, setData] = useState('')
  const [periodo, setPeriodo] = useState('')
  const [nome, setNome] = useState('')
  const [obs, setObs] = useState(pedido.obs ?? '')
  const [hoje, setHoje] = useState('')
  const [erro, setErro] = useState('')
  useEffect(() => setHoje(hojeEmMarilia()), [])
  const servico = todosServicos.find((s) => s.id === id)

  const enviar = (e: FormEvent) => {
    e.preventDefault()
    if (data && diaFechado(data)) {
      setErro('Domingo e segunda a Mel não abre. Escolha um dia de terça a sábado.')
      document.getElementById('ag-data')?.focus()
      return
    }
    const msg = mensagemPedido({ servico: servico?.nome ?? 'Ainda não decidi, quero ajuda', nome, data, periodo, obs })
    window.open(linkWhatsApp(msg), '_blank', 'noopener,noreferrer')
    onFechar()
  }

  return (
    <form onSubmit={enviar} className="space-y-6">
      <p className="leading-relaxed text-fumo">Na Mel você pode chegar sem hora marcada. Se preferir combinar antes, preencha o que quiser e envie pelo WhatsApp.</p>
      <div>
        <label htmlFor="ag-servico" className="mb-2 block font-semibold">Serviço</label>
        <select id="ag-servico" value={id} onChange={(e) => setId(e.target.value)} className="campo">
          <option value="">Ainda não decidi</option>
          {categorias.map((c) => (
            <optgroup key={c.id} label={c.nome}>{c.servicos.map((s) => <option key={s.id} value={s.id}>{s.nome}</option>)}</optgroup>
          ))}
        </select>
        {servico && (
          <div className="mt-3 rounded-xl bg-rosa/50 p-4 text-[0.95rem] leading-relaxed">
            <p>{servico.detalhe}</p>
            <p className="mt-2 flex items-center gap-2 font-semibold"><Clock className="size-4" aria-hidden="true" /> Tempo médio: {servico.tempo}</p>
          </div>
        )}
      </div>
      <div>
        <label htmlFor="ag-data" className="mb-2 block font-semibold">Dia <span className="font-normal text-fumo">(opcional)</span></label>
        <input id="ag-data" type="date" min={hoje || undefined} value={data} onChange={(e) => { setData(e.target.value); setErro('') }}
          aria-invalid={!!erro} aria-describedby={erro ? 'ag-erro' : undefined} className="campo" />
        {erro && <p id="ag-erro" role="alert" className="mt-2 text-sm font-medium text-[#a3261c]">{erro}</p>}
      </div>
      <fieldset>
        <legend className="mb-2 font-semibold">Período <span className="font-normal text-fumo">(opcional)</span></legend>
        <div className="grid grid-cols-3 gap-2">
          {periodos.map((p) => (
            <label key={p} className="grid min-h-12 cursor-pointer place-items-center rounded-xl border border-[#8f7b78] bg-white px-2 text-center text-[0.95rem] font-medium has-checked:border-ouro has-checked:bg-ouro has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-bronze">
              <input type="radio" name="periodo" value={p} checked={periodo === p} onChange={() => setPeriodo(p)} className="sr-only" />{p}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="ag-nome" className="mb-2 block font-semibold">Seu nome <span className="font-normal text-fumo">(opcional)</span></label>
        <input id="ag-nome" value={nome} onChange={(e) => setNome(e.target.value)} maxLength={60} autoComplete="given-name" className="campo" />
      </div>
      <div>
        <label htmlFor="ag-obs" className="mb-2 block font-semibold">Quer contar mais alguma coisa? <span className="font-normal text-fumo">(opcional)</span></label>
        <textarea id="ag-obs" value={obs} onChange={(e) => setObs(e.target.value)} maxLength={200} rows={2} className="campo py-3" />
      </div>
      <button type="submit" className="botao botao-cheio w-full"><IconeWhatsApp /> Enviar pelo WhatsApp</button>
      <p className="text-sm leading-relaxed text-fumo">
        O horário só vale depois da confirmação do salão. Este site não guarda seus dados.{' '}
        <button type="button" onClick={onPrivacidade} className="underline underline-offset-2">Política de privacidade</button>
      </p>
    </form>
  )
}
