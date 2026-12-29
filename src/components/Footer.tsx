import { navegacao, site } from '../config/site'
import { Marca } from './Marca'

export function Footer({ onPrivacidade }: { onPrivacidade: () => void }) {
  return (
    <footer className="escuro bg-cacau text-nude">
      <div className="faixa border-t border-nude/20 pb-28 pt-10 sm:pb-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <Marca />
          <nav aria-label="Rodapé">
            <ul className="-mx-3 flex flex-wrap">
              {navegacao.map((n) => <li key={n.id}><a href={`#${n.id}`} className="block px-3 py-2.5 hover:text-mel">{n.rotulo}</a></li>)}
              <li><button type="button" onClick={onPrivacidade} className="px-3 py-2.5 hover:text-mel">Política de privacidade</button></li>
            </ul>
          </nav>
        </div>
        <p className="mt-6 text-sm text-nude/80">© 2026 {site.nomeCompleto}. Todos os direitos reservados. {site.endereco.cidade} - {site.endereco.uf}.</p>
      </div>
    </footer>
  )
}
