/** Dados do salão. Mudou telefone, endereço ou horário? Altere só aqui: página, SEO e WhatsApp acompanham. */
export const site = {
  nome: 'Mel Esmalteria Express',
  nomeCompleto: 'Mel Esmalteria & Beleza Express',
  whatsapp: '5514996659665',
  telefone: '(14) 99665-9665',
  instagram: 'https://www.instagram.com/mel_esmalteriaexpress/',
  arroba: '@mel_esmalteriaexpress',
  endereco: {
    rua: 'Avenida Brigadeiro Eduardo Gomes, 2345',
    bairro: 'Bairro Aeroporto',
    cidade: 'Marília',
    uf: 'SP',
    cep: '17514-000',
  },
  /** CONFIRMAR com o salão: faixa de preço exibida ao Google ($ a $$$$). */
  faixaDePreco: '$$',
  googlePlaceId: 'ChIJ3f0aA7zRv5QRpohrBFM0pHM',
} as const

/** Índice = dia da semana (0 = domingo). Horas inteiras; null = fechado. */
export const horarios: ([abre: number, fecha: number] | null)[] = [
  null, null, [9, 18], [9, 18], [9, 19], [9, 19], [9, 18],
]

export const horariosTexto = [
  { dias: 'Terça, quarta e sábado', horas: '9h às 18h' },
  { dias: 'Quinta e sexta', horas: '9h às 19h' },
  { dias: 'Domingo e segunda', horas: 'Fechado' },
]

const busca = encodeURIComponent(
  `Mel Esmalteria, ${site.endereco.rua}, ${site.endereco.cidade} - ${site.endereco.uf}, ${site.endereco.cep}`,
)
export const links = {
  rota: `https://www.google.com/maps/dir/?api=1&destination=${busca}&destination_place_id=${site.googlePlaceId}`,
  mapa: `https://www.google.com/maps?q=${busca}&hl=pt-BR&z=16&output=embed`,
  avaliacoes: `https://search.google.com/local/reviews?placeid=${site.googlePlaceId}`,
}

export const navegacao = [
  { id: 'inicio', rotulo: 'Início' },
  { id: 'servicos', rotulo: 'Serviços' },
  { id: 'galeria', rotulo: 'Galeria' },
  { id: 'sobre', rotulo: 'Sobre' },
  { id: 'contato', rotulo: 'Contato' },
]
