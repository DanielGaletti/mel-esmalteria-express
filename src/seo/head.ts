import { site, horarios, links } from '../config/site'
import { todosServicos } from '../data/servicos'

const titulo = 'Mel Esmalteria Express | Esmalteria em Marília sem hora marcada'
const descricao = 'Esmalteria em Marília/SP, no Bairro Aeroporto, sem hora marcada. Manicure, pedicure, esmaltação em gel, alongamento, cabelo e estética. Chame no WhatsApp.'
const SEMANA = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const h = (n: number) => `${String(n).padStart(2, '0')}:00`

export function jsonLd(url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': ['NailSalon', 'BeautySalon'],
    '@id': `${url}#salao`,
    name: site.nome,
    alternateName: site.nomeCompleto,
    description: descricao,
    url,
    image: `${url}img/og.jpg`,
    telephone: `+${site.whatsapp}`,
    priceRange: site.faixaDePreco,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${site.endereco.rua} - ${site.endereco.bairro}`,
      addressLocality: site.endereco.cidade,
      addressRegion: site.endereco.uf,
      postalCode: site.endereco.cep,
      addressCountry: 'BR',
    },
    hasMap: links.rota,
    areaServed: { '@type': 'City', name: 'Marília' },
    openingHoursSpecification: horarios.flatMap((x, i) =>
      x ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: SEMANA[i], opens: h(x[0]), closes: h(x[1]) }] : []),
    sameAs: [site.instagram],
    makesOffer: todosServicos.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.nome, description: s.descricao } })),
  }
}

/** Política aplicada também por <meta>, porque o GitHub Pages não permite cabeçalhos próprios. */
const csp = [
  "default-src 'self'", "script-src 'self'", "style-src 'self'", "img-src 'self' data:", "font-src 'self'",
  "connect-src 'self'", 'frame-src https://www.google.com', "object-src 'none'", "base-uri 'self'", "form-action 'self'",
].join('; ')

export function montarHead(url: string, producao: boolean): string {
  const base = new URL(url).pathname
  return [
    producao && `<meta http-equiv="Content-Security-Policy" content="${csp}">`,
    '<meta name="referrer" content="strict-origin-when-cross-origin">',
    `<title>${titulo}</title>`,
    `<meta name="description" content="${descricao}">`,
    `<link rel="canonical" href="${url}">`,
    '<meta name="robots" content="index, follow, max-image-preview:large">',
    '<meta name="theme-color" content="#ddcfc0">',
    '<meta property="og:type" content="website">',
    '<meta property="og:locale" content="pt_BR">',
    `<meta property="og:site_name" content="${site.nome}">`,
    `<meta property="og:title" content="${titulo}">`,
    `<meta property="og:description" content="${descricao}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:image" content="${url}img/og.jpg">`,
    '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="Unhas em tons de mel ao lado do nome Mel Esmalteria Express">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">`,
    `<link rel="preload" href="${base}fonts/cormorant-600.woff2" as="font" type="font/woff2" crossorigin>`,
    `<link rel="preload" href="${base}fonts/jakarta.woff2" as="font" type="font/woff2" crossorigin>`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd(url)).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ')
}
