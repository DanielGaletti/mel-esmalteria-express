# Mel Esmalteria Express

Site da Mel Esmalteria & Beleza Express, em Marília/SP: https://danielgaletti.github.io/mel-esmalteria-express/

React 19, TypeScript, Vite e Tailwind CSS. O HTML sai pré-renderizado no build, então buscadores e a prévia do WhatsApp leem o conteúdo sem executar JavaScript.

## Rodar

```sh
npm install
npm run dev       # http://localhost:5178/mel-esmalteria-express/
npm run build     # gera dist/
npm run deploy    # gera dist/ e publica na branch gh-pages
```

## Onde mexer

| O quê | Arquivo |
| --- | --- |
| Telefone, endereço, horários, links | `src/config/site.ts` |
| Serviços, descrições e tempos | `src/data/servicos.ts` |
| Galeria | `src/data/galeria.ts` e `public/img` |
| Títulos, Open Graph e JSON-LD | `src/seo/head.ts` |
| Cabeçalhos de segurança | `vercel.json` |
| Cores e fontes | `src/index.css` |
| Logo | `scripts/arte/logo.py` (gera `src/components/logo-path.ts` e `public/img/logo.svg`) |

```
src/
  components/   seções e peças de interface
  config/       dados do salão
  data/         serviços e galeria
  lib/          horário de funcionamento e mensagem do WhatsApp
  seo/          meta tags e dados estruturados
scripts/        pré-renderização, publicação, fotos e logo
```

## Confirmar com o salão

- Tempos médios dos serviços: são estimativas.
- Faixa de preço enviada ao Google (`$$`).
- Textos sobre biossegurança e esterilização.
- Horário de fim de ano: de 24/12 a 02/01 o site pede para confirmar pelo WhatsApp.

## Trocar pelas fotos reais

As fotos atuais são do Unsplash (créditos em `FOTOS.md`, geradas por `scripts/fotos.py`) e estão identificadas como ilustrativas na página. Para usar fotos do salão:

1. Salve cada foto em 4:5 como `public/img/nome-960.webp` e `public/img/nome-480.webp`.
2. Atualize `img`, `titulo` e `alt` em `src/data/galeria.ts`.
3. Mude `ilustrativa` para `false`.

## Domínio próprio e segurança

Defina a variável `SITE_URL` antes do build, com barra no final (ex.: `https://www.exemplo.com.br/`). Ela ajusta caminhos, canonical, Open Graph, JSON-LD e sitemap.

O GitHub Pages não aceita cabeçalhos HTTP personalizados. Lá, a Content-Security-Policy e a Referrer-Policy valem por `<meta>`, e `X-Frame-Options` não tem efeito. Na Vercel, `vercel.json` aplica todos os cabeçalhos.

O site não usa cookies próprios, analytics nem pixels. Se algum for adicionado, inclua antes um banner de consentimento e atualize a política de privacidade.
