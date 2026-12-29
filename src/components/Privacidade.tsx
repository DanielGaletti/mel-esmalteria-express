import { site } from '../config/site'
import { Dialogo } from './Dialogo'

export function Privacidade({ aberta, onFechar }: { aberta: boolean; onFechar: () => void }) {
  return (
    <Dialogo aberto={aberta} onFechar={onFechar} titulo="Política de privacidade">
      <div className="space-y-5 leading-relaxed [&_h3]:mb-1 [&_h3]:text-2xl">
        <p>Esta página explica, de forma direta, o que acontece com seus dados aqui, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018).</p>
        <section><h3>O que coletamos</h3><p>Nada fica guardado neste site. O que você escreve no formulário monta uma mensagem e abre o seu WhatsApp. O salão só recebe os dados se você enviar a mensagem.</p></section>
        <section><h3>Como usamos</h3><p>As informações enviadas pelo WhatsApp servem para responder, combinar o atendimento e tirar suas dúvidas.</p></section>
        <section><h3>Cookies e outros serviços</h3><p>Não usamos cookies próprios, analytics nem pixels de anúncio. O mapa da página é do Google e pode usar cookies do Google quando carrega. WhatsApp, Instagram e Google têm políticas próprias, e a hospedagem pode registrar dados técnicos de acesso, como o endereço IP, por segurança.</p></section>
        <section><h3>Seus direitos</h3><p>Você pode pedir acesso, correção ou exclusão dos dados que enviou ao salão. Fale com a gente pelo WhatsApp {site.telefone}.</p></section>
        <p className="text-sm text-fumo">Atualizada em 29 de dezembro de 2026.</p>
      </div>
    </Dialogo>
  )
}
