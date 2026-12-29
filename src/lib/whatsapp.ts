import { site } from '../config/site'

/** Remove caracteres de controle e de marcação, junta espaços e limita o tamanho. */
export function limpar(texto: string, max = 200): string {
  return texto
    .normalize('NFC')
    .replace(/[\p{Cc}\p{Cf}]/gu, ' ')
    .replace(/[<>`{}\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)
}

export interface Pedido { servico: string; nome?: string; data?: string; periodo?: string; obs?: string }

export function linkWhatsApp(mensagem = 'Oi, Mel! Vi o site e quero ir até aí. Como está o movimento hoje?'): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`
}

export function mensagemPedido(p: Pedido): string {
  const nome = limpar(p.nome ?? '', 60)
  const obs = limpar(p.obs ?? '', 200)
  const data = /^\d{4}-\d{2}-\d{2}$/.test(p.data ?? '') ? p.data!.split('-').reverse().join('/') : ''
  return [
    `Oi, Mel! ${nome ? `Aqui é ${nome}. ` : ''}Vim pelo site.`,
    `Serviço: ${limpar(p.servico, 100)}`,
    data && `Dia: ${data}`,
    p.periodo && `Período: ${limpar(p.periodo, 30)}`,
    obs && `Observação: ${obs}`,
    'Pode me confirmar?',
  ].filter(Boolean).join('\n')
}
