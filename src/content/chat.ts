// Mensagens do chat de WhatsApp do canto da tela. A cada visita, o chat sorteia frases de acordo com a página:
// saudação (conforme o horário) → 2 frases sobre o assunto da página → uma pergunta final.
// Os "atalhos" são botões que abrem o WhatsApp já com a mensagem pronta.
//
// Regras da OAB (Provimento 205/2021): tom informativo, sem promessa de resultado e sem urgência artificial.
// Para incluir frases, basta acrescentar itens às listas abaixo.

import { areaPorSlug, type Area } from './areas'
import { artigos } from './artigos'
import { ATENDIMENTO_INICIAL, MENSAGEM_PADRAO } from '../config'

export interface Atalho {
  rotulo: string
  mensagem: string
}
export interface Roteiro {
  mensagens: string[]
  atalhos: Atalho[]
}

// ---------- Frases gerais ----------
const APRESENTACAO = [
  'Aqui é da equipe do escritório Silvio Santana.',
  'Você está falando com a equipe do Dr. Silvio Santana.',
  'Seja bem-vindo(a) ao escritório Silvio Santana.',
]

const GERAIS = [
  'Atendemos segurados do INSS e servidores públicos, online em todo o Brasil e presencialmente em São Paulo.',
  'Muitas pessoas não conhecem todas as regras previdenciárias que se aplicam ao seu caso. Uma análise do histórico ajuda a esclarecer.',
  'Se o INSS negou ou cortou o seu benefício, ainda pode haver caminhos administrativos ou judiciais.',
  ATENDIMENTO_INICIAL,
  'Você não precisa ter todos os documentos para começar. Nós orientamos o que for necessário.',
  'Cada caso é analisado individualmente, com base no seu histórico de contribuições e nos seus documentos.',
  'Suas informações são tratadas com sigilo profissional.',
]

const PERGUNTAS_GERAIS = [
  'Como podemos ajudar você hoje?',
  'Quer nos contar um pouco sobre a sua situação?',
  'Sobre qual assunto você gostaria de conversar?',
]

// ---------- Frases por área ----------
const POR_AREA: Record<string, string[]> = {
  'aposentadoria-pcd': [
    'Coluna, visão monocular, perda auditiva e sequelas de acidente estão entre as condições que podem ser avaliadas na aposentadoria PcD.',
    'Muitas pessoas convivem com uma limitação há anos e nunca imaginaram que isso poderia contar na aposentadoria.',
    'A aposentadoria da pessoa com deficiência não exige que você pare de trabalhar.',
    'Mesmo sem um laudo dizendo que você é PcD, o INSS faz uma avaliação própria da sua condição.',
  ],
  'planejamento-previdenciario': [
    'Antes de pedir a aposentadoria, vale comparar todas as regras: a diferença no valor pode ser significativa.',
    'Períodos de trabalho que não aparecem no CNIS são mais comuns do que parece.',
    'O simulador do Meu INSS considera só o que já está no CNIS. Um planejamento olha o histórico completo.',
  ],
  aposentadorias: [
    'Quem já contribuía antes da Reforma de 2019 pode ter regras de transição mais vantajosas que a regra geral.',
    'Cada regra de aposentadoria tem um cálculo diferente. Vale simular antes de fazer o pedido.',
    'Tempo rural, especial ou no serviço público pode somar na sua aposentadoria.',
  ],
  'auxilio-acidente': [
    'O auxílio-acidente pode ser recebido junto com o salário, mesmo trabalhando normalmente.',
    'Acidentes fora do trabalho, como de trânsito ou domésticos, também podem dar direito ao auxílio-acidente.',
    'O auxílio-acidente não exige número mínimo de contribuições.',
  ],
  'beneficio-por-incapacidade': [
    'Laudos e relatórios médicos bem organizados fazem muita diferença na perícia.',
    'Benefício negado ou cortado na perícia pode ser contestado por recurso ou ação judicial.',
    'Acidentes e algumas doenças graves dispensam a carência de 12 contribuições.',
  ],
  'salario-maternidade': [
    'Desempregadas, autônomas e MEIs também podem ter direito ao salário-maternidade.',
    'É possível pedir o salário-maternidade até cinco anos depois do nascimento, com valores retroativos.',
    'Em caso de adoção ou guarda para adoção, o salário-maternidade também é devido.',
  ],
  'bpc-loas': [
    'O BPC/LOAS não exige que a pessoa tenha contribuído para o INSS.',
    'Negativas do BPC por renda familiar podem, em muitos casos, ser revistas.',
    'Doenças de longo prazo que geram limitações importantes podem ser avaliadas como deficiência no BPC.',
  ],
  'revisao-de-beneficio': [
    'Benefícios concedidos há menos de dez anos ainda podem ser revisados.',
    'Antes de pedir uma revisão, fazemos o cálculo para verificar se ela é realmente vantajosa.',
    'Períodos ignorados pelo INSS e salários errados no cálculo estão entre os erros mais comuns.',
  ],
  'pad-processo-administrativo-disciplinar': [
    'Acompanhar o PAD desde a instauração evita que oportunidades de defesa se percam.',
    'Os prazos no processo disciplinar costumam ser curtos, por isso vale buscar orientação desde o início.',
    'Falhas de procedimento podem levar à nulidade do processo disciplinar.',
  ],
  'readaptacao-servidor': [
    'A readaptação deve manter a remuneração do cargo de origem.',
    'Professores readaptados merecem atenção especial em relação à aposentadoria.',
    'Readaptações em funções incompatíveis com as suas limitações podem ser questionadas.',
  ],
  'isencao-ir-doenca-grave': [
    'Aposentados e pensionistas com determinadas doenças graves podem ter direito à isenção do Imposto de Renda sobre o benefício.',
    'Além de afastar os descontos futuros, pode haver restituição do imposto pago nos últimos cinco anos.',
    'A remissão da doença, como no caso de quem já tratou um câncer, não afasta, por si só, o direito à isenção.',
    'Visão monocular também está entre as hipóteses de isenção.',
  ],
  'aposentadoria-do-servidor': [
    'Quem ingressou no serviço público até 2003 pode ter direito à integralidade e à paridade.',
    'O tempo trabalhado com carteira assinada pode ser averbado no regime próprio.',
    'Quem já pode se aposentar e continua trabalhando pode ter direito ao abono de permanência.',
  ],
}

// ---------- Utilitários ----------
const sortear = <T,>(lista: T[]) => lista[Math.floor(Math.random() * lista.length)]
const sortearVarios = <T,>(lista: T[], n: number) => [...lista].sort(() => Math.random() - 0.5).slice(0, n)

function saudacaoDoHorario() {
  const h = new Date().getHours()
  return h < 12 ? 'Bom dia!' : h < 18 ? 'Boa tarde!' : 'Boa noite!'
}

const atalhoAnalise = (mensagem = MENSAGEM_PADRAO): Atalho => ({ rotulo: 'Quero analisar meu caso', mensagem })

function roteiroArea(area: Area): Roteiro {
  const especificas = POR_AREA[area.slug] ?? []
  const dosPontos = area.pontos.map((p) => `${p.titulo}: ${p.texto}`)
  const frases = [...sortearVarios(especificas, 2), ...(especificas.length < 2 ? sortearVarios(dosPontos, 1) : [])]
  const nome = area.tituloCurto
  return {
    mensagens: [
      `${saudacaoDoHorario()} ${sortear(APRESENTACAO)}`,
      ...frases,
      sortear([`Quer que a gente analise o seu caso de ${nome}?`, `Posso ajudar com alguma dúvida sobre ${nome}?`, `Como podemos ajudar você com ${nome}?`]),
    ],
    atalhos: [
      atalhoAnalise(area.mensagem),
      { rotulo: `Tenho uma dúvida sobre ${nome}`, mensagem: `Tenho uma dúvida sobre ${nome}.` },
      { rotulo: 'Quais documentos preciso?', mensagem: `Quais documentos preciso para ${nome}?` },
      ...(area.grupo === 'inss' ? [{ rotulo: 'O INSS negou meu pedido', mensagem: 'O INSS negou meu pedido e gostaria de entender o que posso fazer.' }] : []),
    ],
  }
}

function roteiroGeral(): Roteiro {
  return {
    mensagens: [`${saudacaoDoHorario()} ${sortear(APRESENTACAO)}`, ...sortearVarios(GERAIS, 2), sortear(PERGUNTAS_GERAIS)],
    atalhos: [
      atalhoAnalise(),
      { rotulo: 'O INSS negou meu pedido', mensagem: 'O INSS negou meu pedido e gostaria de entender o que posso fazer.' },
      { rotulo: 'Quero planejar minha aposentadoria', mensagem: 'Gostaria de fazer um planejamento da minha aposentadoria.' },
      { rotulo: 'Sou servidor público', mensagem: 'Sou servidor público e gostaria de orientação.' },
    ],
  }
}

/** Monta o roteiro do chat para o endereço atual (sorteado a cada chamada) */
export function roteiroChat(caminho: string): Roteiro {
  if (caminho.startsWith('/areas/')) {
    const area = areaPorSlug(caminho.slice(7))
    if (area) return roteiroArea(area)
  }
  if (caminho.startsWith('/artigos/')) {
    const artigo = artigos.find((a) => a.slug === caminho.slice(9))
    const area = artigo?.area ? areaPorSlug(artigo.area) : undefined
    if (area) {
      const r = roteiroArea(area)
      r.mensagens.splice(1, 0, 'Esperamos que o artigo tenha ajudado. Se quiser entender como isso se aplica ao seu caso, estamos à disposição.')
      r.mensagens.splice(3, 1)
      return r
    }
  }
  return roteiroGeral()
}
