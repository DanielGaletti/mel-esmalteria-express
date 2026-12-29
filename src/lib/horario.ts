import { horarios } from '../config/site'

const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']
const SEMANA = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

/** Situação do salão agora, sempre no fuso de Marília. */
export function situacao(agora = new Date()): { aberto: boolean; texto: string } {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23' })
      .formatToParts(agora).map((x) => [x.type, x.value]),
  )
  const dia = SEMANA.indexOf(p.weekday), hora = Number(p.hour), mes = Number(p.month), d = Number(p.day)
  if ((mes === 12 && d >= 24) || (mes === 1 && d <= 2)) return { aberto: false, texto: 'Fim de ano: confirme o horário no WhatsApp' }
  const hoje = horarios[dia]
  if (hoje && hora >= hoje[0] && hora < hoje[1]) return { aberto: true, texto: `Aberto agora, até as ${hoje[1]}h` }
  if (hoje && hora < hoje[0]) return { aberto: false, texto: `Abre hoje às ${hoje[0]}h` }
  for (let i = 1; i <= 7; i++) {
    const prox = horarios[(dia + i) % 7]
    if (prox) return { aberto: false, texto: `Fechado agora. Abre ${i === 1 ? 'amanhã' : DIAS[(dia + i) % 7]} às ${prox[0]}h` }
  }
  return { aberto: false, texto: 'Fechado agora' }
}

/** Dia da semana de uma data AAAA-MM-DD, sem depender do fuso do aparelho. */
export function diaFechado(data: string): boolean {
  const d = new Date(`${data}T12:00:00Z`)
  return !Number.isNaN(d.getTime()) && horarios[d.getUTCDay()] === null
}
export const hojeEmMarilia = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date())
