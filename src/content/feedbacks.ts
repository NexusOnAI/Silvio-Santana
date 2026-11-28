// Feedbacks de clientes exibidos em /feedbacks.
// Campos: texto (obrigatório), autor (primeiro nome + inicial do sobrenome), local (cidade/UF), tema (opcional).
// Regras da OAB: sem nome completo, foto, valores ou promessa de resultado; publicar só com autorização do cliente.

export interface Feedback {
  texto: string
  autor: string
  local?: string
  tema?: string
}

export const feedbacks: Feedback[] = [
  {
    texto:
      'Eu tinha bastante dúvida sobre a minha situação e não sabia nem por onde começar. Procurei o Dr. Silvio e gostei muito da forma como ele me atendeu. Ele ouviu tudo com atenção e explicou as possibilidades de um jeito simples, sem complicar. Saí da conversa bem mais tranquilo e sabendo quais seriam os próximos passos.',
    autor: 'Gabrielle',
    local: 'São Paulo/SP',
  },
  {
    texto: 'Estava cheio de dúvidas sobre minha aposentadoria. O Dr. Silvio explicou tudo de forma simples e me orientou muito bem.',
    autor: 'Carlos H.',
    local: 'São Paulo/SP',
  },
  {
    texto: 'Fui muito bem atendida. Explicaram tudo com calma e de um jeito que consegui entender.',
    autor: 'Mariana O.',
    local: 'Osasco/SP',
  },
  {

    texto: 'Estava tentando resolver tudo sozinho pelo INSS e estava muito complicado. O Dr. Silvio analisou meu caso e me mostrou o caminho.',
    autor: 'Ricardo A.',
    local: 'São Bernardo do Campo/SP',
  },
  {
    texto: 'Já estava cansada de tentar resolver as coisas pelo INSS. Procurei o escritório e finalmente consegui entender o que precisava fazer.',
    autor: 'Luciana F.',
    local: 'Diadema/SP',
  },
]
