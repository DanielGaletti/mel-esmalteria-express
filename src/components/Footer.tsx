import { navegacao, site } from '../config/site'
import { Marca } from './Marca'

export function Footer({ onPrivacidade }: { onPrivacidade: () => void }) {
  return (
    <footer className="escuro bg-preto text-claro">
      <div className="faixa border-t border-claro/20 pb-28 pt-10 sm:pb-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <Marca className="h-16" />
          <nav aria-label="Rodapé">
            <ul className="-mx-3 flex flex-wrap">
              {navegacao.map((n) => <li key={n.id}><a href={`#${n.id}`} className="block px-3 py-2.5 hover:text-ouro">{n.rotulo}</a></li>)}
              <li><button type="button" onClick={onPrivacidade} className="px-3 py-2.5 hover:text-ouro">Política de privacidade</button></li>
            </ul>
          </nav>
        </div>
        <p className="mt-6 text-sm text-claro/80">© 2026 {site.nomeCompleto}. Todos os direitos reservados. {site.endereco.cidade} - {site.endereco.uf}. Fotos ilustrativas: Unsplash.</p>
      </div>
    </footer>
  )
}
