export interface Servico {
  id: string
  nome: string
  descricao: string
  /** Estimativa média de mercado. CONFIRMAR com o salão. */
  tempo: string
  detalhe: string
}
export interface Categoria {
  id: string
  nome: string
  /** Imagem do card, em public/img. */
  img: string
  servicos: Servico[]
}

export const categorias: Categoria[] = [
  {
    id: 'maos-e-pes',
    nome: 'Manicure e pedicure',
    img: 'cat-maos',
    servicos: [
      { id: 'manicure', nome: 'Manicure', descricao: 'Cutícula, lixa e esmalte na cor que você escolher.', tempo: '40 min', detalhe: 'O clássico bem-feito: unha lixada no formato que você gosta, cutícula cuidada e esmaltação com acabamento limpo.' },
      { id: 'pedicure', nome: 'Pedicure', descricao: 'O mesmo capricho das mãos, agora nos pés.', tempo: '45 min', detalhe: 'Corte, lixa, cutícula e esmaltação. Venha de sandália ou chinelo para não borrar na saída.' },
      { id: 'pe-e-mao', nome: 'Pé e mão', descricao: 'Manicure e pedicure na mesma visita.', tempo: '1h30', detalhe: 'Para resolver tudo de uma vez. Conte no WhatsApp quando pretende vir e pergunte como está o movimento.' },
      { id: 'decoradas', nome: 'Unhas decoradas', descricao: 'Traga a foto de referência e a gente conversa sobre o desenho.', tempo: '1h', detalhe: 'Francesinha, flores, glitter, mármore. O tempo varia conforme o desenho, então mande a referência antes pelo WhatsApp.' },
    ],
  },
  {
    id: 'gel',
    nome: 'Esmaltação em gel',
    img: 'cat-gel',
    servicos: [
      { id: 'esmaltacao-gel', nome: 'Esmaltação em gel', descricao: 'A cor seca na cabine e você já sai pronta.', tempo: '1h', detalhe: 'Seca em 60 segundos na cabine, não descasca e dura até 15 dias.' },
      { id: 'banho-gel', nome: 'Banho de gel', descricao: 'Uma camada de gel sobre a sua unha natural.', tempo: '1h30', detalhe: 'Cobre a unha natural com gel, sem aumentar o comprimento. Pergunte se é a melhor opção para a sua unha.' },
    ],
  },
  {
    id: 'alongamento',
    nome: 'Alongamento',
    img: 'cat-alongamento',
    servicos: [
      { id: 'alongamento', nome: 'Alongamento de unhas', descricao: 'Mais comprimento, no formato que combina com você.', tempo: '2h30', detalhe: 'Aumenta o comprimento da unha e permite escolher o formato. Reserve um tempo maior para este serviço.' },
      { id: 'reparacao', nome: 'Reparação', descricao: 'Quebrou uma? Traga para a gente ver.', tempo: '30 min', detalhe: 'Conserto de unha quebrada ou danificada. Se puder, mande uma foto pelo WhatsApp antes de vir.' },
    ],
  },
  {
    id: 'pes',
    nome: 'Spa dos pés',
    img: 'cat-pes',
    servicos: [
      { id: 'plastica-pes', nome: 'Plástica dos pés', descricao: 'Cuidado para a pele ressecada e áspera.', tempo: '1h', detalhe: 'Tratamento estético para suavizar o aspecto áspero e ressecado dos pés. Tem diabetes, ferida ou infecção? Fale com seu médico antes.' },
    ],
  },
  {
    id: 'cabelo',
    nome: 'Cabelo',
    img: 'cat-cabelo',
    servicos: [
      { id: 'corte-escova', nome: 'Corte, escova e penteado', descricao: 'Do dia a dia à festa.', tempo: '1h', detalhe: 'Conte a ocasião e o comprimento do seu cabelo para receber uma estimativa mais certeira.' },
      { id: 'cronograma', nome: 'Cronograma capilar', descricao: 'Hidratação, nutrição e reconstrução.', tempo: '1h', detalhe: 'Sequência de tratamentos definida conforme o que o seu fio precisa.' },
      { id: 'coloracao', nome: 'Coloração e mechas', descricao: 'Cor nova ou retoque, a partir de uma conversa.', tempo: 'Sob avaliação', detalhe: 'O tempo depende do comprimento, da cor atual e do resultado que você quer. Mande uma foto do seu cabelo hoje e uma referência.' },
      { id: 'selante', nome: 'Selante e progressiva', descricao: 'Para alinhar os fios e reduzir o volume.', tempo: 'Sob avaliação', detalhe: 'Conte no WhatsApp o histórico químico do seu cabelo para a equipe orientar você.' },
    ],
  },
  {
    id: 'estetica',
    nome: 'Sobrancelha e estética',
    img: 'cat-estetica',
    servicos: [
      { id: 'sobrancelha', nome: 'Sobrancelha', descricao: 'Desenho que respeita o seu rosto.', tempo: '30 min', detalhe: 'Limpeza e definição do formato. Se tiver uma referência, mostre na hora.' },
      { id: 'depilacao', nome: 'Depilação', descricao: 'Escolha a área e tire suas dúvidas antes de vir.', tempo: '30 min', detalhe: 'O tempo muda conforme a área. Conte qual é pelo WhatsApp, com toda a discrição.' },
      { id: 'maquiagem', nome: 'Maquiagem', descricao: 'Para o seu evento, do leve ao marcante.', tempo: '1h', detalhe: 'Diga a data, o horário e o estilo do evento para combinar com a equipe.' },
      { id: 'massagem', nome: 'Massagem corporal', descricao: 'Uma pausa de verdade no meio da semana.', tempo: '1h', detalhe: 'Pergunte pelo WhatsApp sobre os tipos disponíveis e o melhor horário.' },
    ],
  },
]
export const todosServicos = categorias.flatMap((c) => c.servicos)
