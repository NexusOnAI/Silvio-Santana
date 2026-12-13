// Áreas de atuação do escritório. Cada item vira a página /areas/<slug>, entra no menu "Áreas",
// nos cards da página inicial e no sitemap. A Aposentadoria PcD tem página própria (src/pages/AposentadoriaPcd.tsx);
// aqui ficam só os dados usados no menu, nos cards e no SEO dela.
//
// Regras de conteúdo (OAB, Provimento 205/2021): caráter informativo, sem promessa de resultado,
// sem valores de honorários e sem urgência artificial. Revisar com o Dr. Silvio antes de publicar.

import type { IconName } from '../components/Icon'

export type Grupo = 'inss' | 'servidor' | 'ir'

export interface Area {
  slug: string
  grupo: Grupo
  /** Nome completo da área */
  titulo: string
  /** Nome curto, usado no menu */
  tituloCurto: string
  icone: IconName
  /** Uma frase para o card da página inicial e o menu */
  resumo: string
  tituloSeo: string
  descricaoSeo: string
  /** Título grande do topo da página */
  chamada: string
  /** Parágrafo de abertura */
  abertura: string
  /** Quem pode ter direito / para quem é */
  paraQuem: { titulo: string; itens: string[] }
  /** Como funciona: blocos com ícone */
  pontos: { icone: IconName; titulo: string; texto: string }[]
  /** O que o escritório faz no caso */
  atuacao: string[]
  /** Documentos que ajudam na análise */
  documentos: string[]
  faq: { pergunta: string; resposta: string }[]
  /** Mensagem pronta do WhatsApp (depois de "Olá, Dr. Silvio! Vim pelo site.") */
  mensagem: string
  /** Página com layout próprio (não usa o modelo padrão) */
  paginaPropria?: boolean
}

export const GRUPOS: Record<Grupo, { titulo: string; subtitulo: string; icone: IconName }> = {
  inss: {
    titulo: 'INSS',
    subtitulo: 'Regime Geral de Previdência Social',
    icone: 'account_balance',
  },
  servidor: {
    titulo: 'Servidor Público',
    subtitulo: 'Regimes próprios e direito administrativo',
    icone: 'shield_person',
  },
  ir: {
    titulo: 'Isenção de IR',
    subtitulo: 'Aposentados, pensionistas e servidores com doença grave',
    icone: 'receipt_long',
  },
}

export const areas: Area[] = [
  // ======================= INSS =======================
  {
    slug: 'aposentadoria-pcd',
    grupo: 'inss',
    titulo: 'Aposentadoria da Pessoa com Deficiência',
    tituloCurto: 'Aposentadoria PcD',
    icone: 'accessible_forward',
    resumo: 'Regras diferenciadas para quem trabalha ou trabalhou convivendo com uma limitação de longo prazo.',
    tituloSeo: 'Aposentadoria PcD: Advogado em SP',
    descricaoSeo:
      'Aposentadoria da pessoa com deficiência (PcD): coluna, visão monocular, perda auditiva ou sequela de acidente podem contar. Advogado em SP e online.',
    chamada: '',
    abertura: '',
    paraQuem: { titulo: '', itens: [] },
    pontos: [],
    atuacao: [],
    documentos: [],
    faq: [],
    mensagem: 'Gostaria de saber se posso ter direito à aposentadoria da pessoa com deficiência.',
    paginaPropria: true,
  },
  {
    slug: 'planejamento-previdenciario',
    grupo: 'inss',
    titulo: 'Planejamento e Cálculos Previdenciários',
    tituloCurto: 'Planejamento e cálculos',
    icone: 'calculate',
    resumo: 'Descubra a melhor regra, o melhor momento e o valor estimado da sua aposentadoria antes de pedir.',
    tituloSeo: 'Planejamento Previdenciário em SP',
    descricaoSeo:
      'Planejamento previdenciário: análise do CNIS, regras de transição e cálculo do valor estimado da aposentadoria. Atendimento online e em São Paulo.',
    chamada: 'Antes de pedir a aposentadoria, entenda qual regra é melhor para você.',
    abertura:
      'Depois da Reforma da Previdência de 2019, a mesma pessoa pode se encaixar em várias regras diferentes, cada uma com idade, tempo e valor próprios. O planejamento compara esses caminhos com base no seu histórico real e mostra, com números, qual faz mais sentido e quando.',
    paraQuem: {
      titulo: 'Para quem é indicado',
      itens: [
        'Quem está a poucos anos da aposentadoria e quer escolher a melhor regra',
        'Quem tem períodos de trabalho que não aparecem no extrato do INSS (CNIS)',
        'Quem trabalhou em atividade especial, rural, no serviço público ou no exterior',
        'Autônomos e MEIs que querem saber se vale complementar contribuições',
        'Quem já pensa em pedir e quer evitar um benefício menor do que o possível',
      ],
    },
    pontos: [
      {
        icone: 'manage_search',
        titulo: 'Revisão do CNIS',
        texto: 'Conferimos vínculo a vínculo o seu extrato do INSS para encontrar períodos faltando, salários errados e pendências.',
      },
      {
        icone: 'timeline',
        titulo: 'Simulação das regras',
        texto: 'Comparamos as regras permanentes e de transição (pontos, idade mínima progressiva e pedágios) aplicáveis ao seu caso.',
      },
      {
        icone: 'payments',
        titulo: 'Valor estimado',
        texto: 'Calculamos a renda estimada em cada cenário, para você decidir com base em números e não em suposições.',
      },
      {
        icone: 'event_available',
        titulo: 'Melhor momento',
        texto: 'Indicamos a data em que cada requisito é cumprido e se compensa esperar, contribuir mais ou pedir agora.',
      },
    ],
    atuacao: [
      'Análise completa do CNIS e da carteira de trabalho',
      'Cálculo do tempo de contribuição e da carência em cada regra',
      'Estimativa da renda mensal inicial em diferentes cenários',
      'Orientação sobre contribuições em atraso ou complementação',
      'Relatório claro com as opções e os próximos passos',
    ],
    documentos: [
      'Extrato do CNIS (disponível no Meu INSS)',
      'Carteiras de trabalho, inclusive as antigas',
      'Carnês ou guias de contribuição, se for autônomo',
      'PPP ou laudos, se trabalhou exposto a agentes nocivos',
      'Certidão de tempo de serviço público, se houver',
    ],
    faq: [
      {
        pergunta: 'Preciso fazer planejamento se ainda faltam alguns anos?',
        resposta:
          'É justamente quando ele é mais útil. Com antecedência, há tempo para corrigir o CNIS, reunir documentos e decidir se vale ajustar as contribuições.',
      },
      {
        pergunta: 'O simulador do Meu INSS não é suficiente?',
        resposta:
          'O simulador usa apenas o que já está no CNIS. Períodos ausentes, tempo especial ou rural e salários errados não entram no cálculo, o que pode distorcer o resultado.',
      },
      {
        pergunta: 'O planejamento garante um valor de aposentadoria?',
        resposta:
          'Não. Ele é uma estimativa técnica com base nas regras e nos documentos disponíveis. A concessão e o valor final dependem da análise do INSS.',
      },
    ],
    mensagem: 'Gostaria de fazer um planejamento da minha aposentadoria.',
  },
  {
    slug: 'aposentadorias',
    grupo: 'inss',
    titulo: 'Aposentadoria por Tempo de Contribuição e por Idade',
    tituloCurto: 'Aposentadorias',
    icone: 'elderly',
    resumo: 'Regras permanentes e de transição da Reforma, com análise de qual caminho se aplica a você.',
    tituloSeo: 'Advogado de Aposentadoria do INSS em SP',
    descricaoSeo:
      'Aposentadoria por idade e por tempo de contribuição depois da Reforma da Previdência: regras de transição e qual se aplica a você. Advogado em SP.',
    chamada: 'Aposentadoria por idade ou por tempo de contribuição: qual regra vale para você?',
    abertura:
      'Desde a Reforma da Previdência (Emenda Constitucional 103/2019), a aposentadoria depende da data em que você começou a contribuir. Quem já contribuía antes de 13/11/2019 pode usar regras de transição, que muitas vezes são mais vantajosas do que a regra nova.',
    paraQuem: {
      titulo: 'Quem pode se aposentar',
      itens: [
        'Pela regra geral: mulheres a partir de 62 anos e homens a partir de 65, com o tempo mínimo de contribuição',
        'Pelas regras de transição: quem já contribuía antes da Reforma, por pontos, idade mínima progressiva ou pedágio',
        'Professores da educação básica, com requisitos reduzidos',
        'Trabalhadores rurais e segurados especiais, com idade menor',
        'Quem soma tempo de atividade especial, rural ou no serviço público',
      ],
    },
    pontos: [
      {
        icone: 'hourglass_top',
        titulo: 'Regra geral',
        texto: 'Idade mínima de 62 anos (mulheres) e 65 anos (homens), com tempo mínimo de contribuição que varia conforme a data de filiação.',
      },
      {
        icone: 'trending_up',
        titulo: 'Regra dos pontos',
        texto: 'Soma de idade e tempo de contribuição, com uma pontuação mínima que aumenta a cada ano até o limite previsto na Reforma.',
      },
      {
        icone: 'stairs',
        titulo: 'Idade progressiva',
        texto: 'Tempo mínimo de contribuição com uma idade mínima que sobe seis meses por ano até chegar à idade da regra geral.',
      },
      {
        icone: 'sync_alt',
        titulo: 'Pedágios de 50% e 100%',
        texto: 'Regras para quem estava perto de se aposentar em 2019, que exigem um tempo adicional sobre o que faltava na época.',
      },
    ],
    atuacao: [
      'Identificação de todas as regras em que você se encaixa',
      'Comparação do valor do benefício em cada uma',
      'Inclusão de períodos que o INSS não considerou',
      'Pedido administrativo completo e bem documentado',
      'Recurso ou ação judicial em caso de negativa',
    ],
    documentos: [
      'Documento de identidade e CPF',
      'Extrato do CNIS',
      'Carteiras de trabalho e contracheques antigos',
      'Comprovantes de contribuição como autônomo',
      'Documentos de atividade rural ou especial, se houver',
    ],
    faq: [
      {
        pergunta: 'Ainda existe aposentadoria só por tempo de contribuição?',
        resposta:
          'Para quem começou a contribuir depois da Reforma, não: é preciso idade mínima. Para quem já contribuía antes de 13/11/2019, as regras de transição ainda permitem caminhos baseados no tempo de contribuição, com requisitos adicionais.',
      },
      {
        pergunta: 'Qual regra de transição é a melhor?',
        resposta:
          'Depende da sua idade, do seu tempo de contribuição e dos seus salários. Cada regra tem uma forma de cálculo, e só a simulação com o seu histórico mostra a mais vantajosa.',
      },
      {
        pergunta: 'O INSS negou meu pedido. O que posso fazer?',
        resposta:
          'É possível apresentar recurso administrativo ou, em alguns casos, ingressar com ação judicial. O primeiro passo é entender o motivo da negativa e o que faltou comprovar.',
      },
    ],
    mensagem: 'Gostaria de saber qual regra de aposentadoria se aplica ao meu caso.',
  },
  {
    slug: 'auxilio-acidente',
    grupo: 'inss',
    titulo: 'Auxílio-Acidente',
    tituloCurto: 'Auxílio-acidente',
    icone: 'personal_injury',
    resumo: 'Indenização mensal para quem ficou com sequela de um acidente, mesmo continuando a trabalhar.',
    tituloSeo: 'Auxílio-Acidente do INSS: Advogado em SP',
    descricaoSeo:
      'Auxílio-acidente: indenização mensal do INSS para quem ficou com sequela de acidente. Pode ser recebido junto com o salário. Advogado em SP.',
    chamada: 'Ficou com uma sequela depois de um acidente? Você pode ter direito a uma indenização mensal.',
    abertura:
      'O auxílio-acidente é um benefício de natureza indenizatória. Ele é pago a quem, depois de um acidente de qualquer natureza, ficou com sequela permanente que reduz a capacidade para o trabalho que exercia. Diferente do auxílio-doença, você pode continuar trabalhando e receber o benefício ao mesmo tempo.',
    paraQuem: {
      titulo: 'Quem pode ter direito',
      itens: [
        'Empregados com carteira assinada, inclusive empregados domésticos',
        'Trabalhadores avulsos',
        'Segurados especiais (trabalhadores rurais em regime de economia familiar)',
        'Quem sofreu acidente de trabalho, de trânsito, doméstico ou de lazer',
        'Quem ficou com sequela que reduz, mas não impede, o trabalho habitual',
      ],
    },
    pontos: [
      {
        icone: 'healing',
        titulo: 'Sequela permanente',
        texto: 'É preciso que o acidente tenha deixado uma sequela definitiva que reduza a capacidade para o trabalho habitual.',
      },
      {
        icone: 'work',
        titulo: 'Pode trabalhar',
        texto: 'O benefício é uma indenização e pode ser recebido junto com o salário, sem precisar se afastar.',
      },
      {
        icone: 'percent',
        titulo: 'Metade do salário de benefício',
        texto: 'O valor corresponde a 50% do salário de benefício e é pago até a concessão de uma aposentadoria.',
      },
      {
        icone: 'event_repeat',
        titulo: 'Sem carência',
        texto: 'Não há exigência de número mínimo de contribuições, mas é preciso ter qualidade de segurado na data do acidente.',
      },
    ],
    atuacao: [
      'Análise da sequela e da relação com o trabalho exercido',
      'Orientação sobre laudos e exames que comprovam a redução da capacidade',
      'Pedido administrativo ou ação judicial',
      'Acompanhamento na perícia médica',
      'Cobrança de valores desde o fim do auxílio-doença, quando cabível',
    ],
    documentos: [
      'Boletim de ocorrência ou CAT (comunicação de acidente de trabalho), se houver',
      'Prontuários, exames e relatórios médicos do atendimento',
      'Laudos que descrevam a sequela atual',
      'Carteira de trabalho e extrato do CNIS',
      'Comunicações de decisão do INSS, se já tiver pedido',
    ],
    faq: [
      {
        pergunta: 'Preciso ter recebido auxílio-doença antes?',
        resposta:
          'Na maioria dos casos o auxílio-acidente começa depois do fim do auxílio-doença, mas isso não é um requisito absoluto. O ponto central é a existência da sequela e da redução da capacidade.',
      },
      {
        pergunta: 'Autônomos e MEIs têm direito?',
        resposta:
          'Pela lei atual, contribuintes individuais (autônomos e MEIs) e segurados facultativos não têm direito ao auxílio-acidente. Vale analisar se, na época do acidente, você tinha outro vínculo.',
      },
      {
        pergunta: 'O acidente precisa ter sido no trabalho?',
        resposta: 'Não. Acidentes de qualquer natureza contam, como trânsito, queda em casa ou acidente durante o lazer.',
      },
    ],
    mensagem: 'Sofri um acidente, fiquei com sequela e gostaria de saber se tenho direito ao auxílio-acidente.',
    // Página própria e mais completa (src/pages/AuxilioAcidente.tsx); os dados acima continuam sendo usados nela
    paginaPropria: true,
  },
  {
    slug: 'beneficio-por-incapacidade',
    grupo: 'inss',
    titulo: 'Benefício por Incapacidade (Auxílio-Doença)',
    tituloCurto: 'Auxílio-doença',
    icone: 'medical_services',
    resumo: 'Auxílio-doença e aposentadoria por incapacidade, da perícia ao recurso contra a negativa.',
    tituloSeo: 'Auxílio-Doença e Incapacidade: Advogado',
    descricaoSeo:
      'Auxílio-doença e aposentadoria por incapacidade permanente: requisitos, perícia do INSS e o que fazer se o pedido for negado. Advogado em SP.',
    chamada: 'Afastado por doença ou acidente? Entenda o seu direito ao benefício por incapacidade.',
    abertura:
      'Quando uma doença ou lesão impede o trabalho, o INSS pode conceder o benefício por incapacidade temporária (o antigo auxílio-doença) ou, se não houver possibilidade de recuperação, a aposentadoria por incapacidade permanente. A forma como a incapacidade é documentada faz muita diferença na perícia.',
    paraQuem: {
      titulo: 'Quem pode ter direito',
      itens: [
        'Segurados do INSS incapazes para o trabalho por mais de 15 dias',
        'Quem tem pelo menos 12 contribuições, em regra',
        'Quem sofreu acidente de qualquer natureza ou tem doença grave prevista em lei, sem exigência de carência',
        'Quem teve o benefício negado ou cessado na perícia',
        'Quem ainda está no período de graça, mesmo sem contribuir no momento',
      ],
    },
    pontos: [
      {
        icone: 'stethoscope',
        titulo: 'Perícia médica',
        texto: 'A incapacidade é avaliada por perícia do INSS ou por análise documental, conforme o caso e as regras vigentes.',
      },
      {
        icone: 'badge',
        titulo: 'Qualidade de segurado',
        texto: 'É preciso estar contribuindo ou dentro do período de graça quando a incapacidade começou.',
      },
      {
        icone: 'event_repeat',
        titulo: 'Carência',
        texto: 'Em regra, 12 contribuições mensais. Acidentes e doenças graves listadas em lei dispensam esse requisito.',
      },
      {
        icone: 'gavel',
        titulo: 'Negativa e cessação',
        texto: 'Benefício negado ou cortado pode ser contestado por recurso administrativo ou ação judicial, com nova perícia.',
      },
    ],
    atuacao: [
      'Organização dos documentos médicos antes da perícia',
      'Orientação sobre como relatar as limitações ao perito',
      'Pedido de prorrogação quando a incapacidade continua',
      'Recurso administrativo e ação judicial contra negativas',
      'Análise de conversão em aposentadoria por incapacidade permanente',
    ],
    documentos: [
      'Atestados e relatórios médicos com CID, data de início e limitações',
      'Exames de imagem e laboratoriais',
      'Receitas e comprovantes de tratamento',
      'Carteira de trabalho e extrato do CNIS',
      'Carta de indeferimento ou de cessação do INSS',
    ],
    faq: [
      {
        pergunta: 'O perito negou meu benefício, mas meu médico diz que não posso trabalhar. E agora?',
        resposta:
          'Divergências entre o médico assistente e a perícia são comuns. É possível recorrer ou ingressar com ação judicial, em que uma nova perícia é feita por perito do juízo.',
      },
      {
        pergunta: 'Posso trabalhar enquanto recebo auxílio-doença?',
        resposta:
          'Não na atividade para a qual você foi considerado incapaz. Voltar a trabalhar pode levar ao cancelamento do benefício e à cobrança dos valores.',
      },
      {
        pergunta: 'Qual a diferença para o auxílio-acidente?',
        resposta:
          'O auxílio-doença substitui a renda enquanto você não pode trabalhar. O auxílio-acidente é uma indenização paga a quem ficou com sequela e pode trabalhar normalmente.',
      },
    ],
    mensagem: 'Estou com um problema de saúde que me impede de trabalhar e gostaria de orientação sobre o auxílio-doença.',
  },
  {
    slug: 'salario-maternidade',
    grupo: 'inss',
    titulo: 'Salário-Maternidade',
    tituloCurto: 'Salário-maternidade',
    icone: 'pregnant_woman',
    resumo: 'Para mães e pais por nascimento ou adoção, inclusive desempregadas, autônomas e MEIs.',
    tituloSeo: 'Salário-Maternidade: Advogado em SP',
    descricaoSeo:
      'Salário-maternidade para empregadas, desempregadas, autônomas, MEIs, seguradas especiais e adotantes. Requisitos, prazos e o que fazer se o INSS negar.',
    chamada: 'O salário-maternidade é um direito de muitas mães que nem sabem que podem pedir.',
    abertura:
      'O salário-maternidade é pago por 120 dias em caso de parto, adoção ou guarda judicial para fins de adoção. Ele não é exclusivo de quem tem carteira assinada: desempregadas dentro do período de graça, autônomas, MEIs, contribuintes facultativas e trabalhadoras rurais também podem ter direito.',
    paraQuem: {
      titulo: 'Quem pode ter direito',
      itens: [
        'Empregadas com carteira assinada e empregadas domésticas',
        'Desempregadas que ainda mantêm a qualidade de segurada',
        'Autônomas, MEIs e contribuintes facultativas',
        'Trabalhadoras rurais e seguradas especiais',
        'Quem adota ou obtém guarda judicial para fins de adoção, inclusive homens',
      ],
    },
    pontos: [
      {
        icone: 'calendar_month',
        titulo: '120 dias',
        texto: 'Duração do benefício em caso de parto, adoção ou guarda para adoção. Em caso de aborto não criminoso, o período é menor.',
      },
      {
        icone: 'badge',
        titulo: 'Qualidade de segurada',
        texto: 'É preciso estar contribuindo ou dentro do período de graça na data do parto ou da adoção.',
      },
      {
        icone: 'balance',
        titulo: 'Carência',
        texto: 'Empregadas não precisam de carência. Para as demais seguradas, decisão do STF de 2024 alterou as exigências, o que vale verificar no seu caso.',
      },
      {
        icone: 'history',
        titulo: 'Prazo para pedir',
        texto: 'O pedido pode ser feito até cinco anos depois do parto ou da adoção, inclusive com pagamento retroativo.',
      },
    ],
    atuacao: [
      'Verificação da qualidade de segurada e da carência',
      'Pedido administrativo pelo INSS',
      'Recurso e ação judicial em caso de negativa',
      'Pedidos de períodos passados, dentro do prazo de cinco anos',
      'Orientação para trabalhadoras rurais sobre a prova da atividade',
    ],
    documentos: [
      'Certidão de nascimento ou termo de guarda/adoção',
      'Documento de identidade e CPF',
      'Carteira de trabalho e extrato do CNIS',
      'Comprovantes de contribuição como autônoma ou MEI',
      'Documentos da atividade rural, se for o caso',
    ],
    faq: [
      {
        pergunta: 'Estou desempregada. Posso receber?',
        resposta:
          'Pode, se ainda estiver no período de graça, que mantém a qualidade de segurada por um tempo depois do fim das contribuições. Esse prazo varia conforme o histórico.',
      },
      {
        pergunta: 'Meu filho nasceu há alguns anos. Ainda dá tempo?',
        resposta: 'Se o nascimento foi há menos de cinco anos, ainda é possível pedir e receber os valores retroativos.',
      },
      {
        pergunta: 'O pai pode receber o salário-maternidade?',
        resposta:
          'Em caso de adoção ou guarda para adoção, sim. Também pode haver direito em caso de falecimento da mãe, quando o benefício é transferido ao cônjuge ou companheiro segurado.',
      },
    ],
    mensagem: 'Gostaria de saber se tenho direito ao salário-maternidade.',
  },
  {
    slug: 'bpc-loas',
    grupo: 'inss',
    titulo: 'BPC/LOAS — Idoso e Pessoa com Deficiência',
    tituloCurto: 'BPC/LOAS',
    icone: 'volunteer_activism',
    resumo: 'Um salário mínimo por mês para idosos e pessoas com deficiência ou doença de longo prazo de baixa renda.',
    tituloSeo: 'BPC/LOAS Idoso e PcD: Advogado em SP',
    descricaoSeo:
      'BPC/LOAS: benefício de um salário mínimo para idosos a partir de 65 anos e pessoas com deficiência ou doença de longo prazo em situação de baixa renda.',
    chamada: 'BPC/LOAS: um salário mínimo por mês para quem mais precisa, mesmo sem nunca ter contribuído.',
    abertura:
      'O Benefício de Prestação Continuada (BPC), previsto na Lei Orgânica da Assistência Social (LOAS), garante um salário mínimo mensal a idosos e a pessoas com deficiência que não têm meios de se manter. Não é preciso ter contribuído para o INSS. Doenças de longo prazo que geram limitações importantes podem ser avaliadas como deficiência.',
    paraQuem: {
      titulo: 'Quem pode ter direito',
      itens: [
        'Pessoas com 65 anos ou mais',
        'Pessoas com deficiência de qualquer idade, inclusive crianças',
        'Pessoas com doença de longo prazo (dois anos ou mais) que gera barreiras no dia a dia',
        'Famílias com renda por pessoa de até 1/4 do salário mínimo, ou um pouco acima, conforme o caso',
        'Inscritos no CadÚnico com os dados atualizados',
      ],
    },
    pontos: [
      {
        icone: 'payments',
        titulo: 'Um salário mínimo',
        texto: 'Valor mensal fixo. O BPC não paga 13º e não gera pensão por morte, porque não é aposentadoria.',
      },
      {
        icone: 'family_restroom',
        titulo: 'Renda da família',
        texto: 'Em regra, até 1/4 do salário mínimo por pessoa. Gastos com saúde e outras situações podem flexibilizar esse limite.',
      },
      {
        icone: 'accessibility_new',
        titulo: 'Avaliação da deficiência',
        texto: 'Para pessoas com deficiência, há avaliação médica e social que considera as barreiras enfrentadas no dia a dia.',
      },
      {
        icone: 'assignment',
        titulo: 'CadÚnico em dia',
        texto: 'A inscrição no Cadastro Único, atualizada e com todos os membros da família, é requisito para o pedido.',
      },
    ],
    atuacao: [
      'Análise da composição e da renda familiar',
      'Orientação sobre o CadÚnico antes do pedido',
      'Organização de laudos para a avaliação da deficiência',
      'Recurso e ação judicial contra negativas por renda ou perícia',
      'Defesa em revisões e cortes do benefício',
    ],
    documentos: [
      'Documentos de identidade e CPF de todos da família',
      'Comprovante de inscrição no CadÚnico',
      'Comprovantes de renda de quem mora na casa',
      'Laudos, exames e relatórios médicos (no caso de deficiência)',
      'Comprovantes de gastos com medicamentos e tratamentos',
    ],
    faq: [
      {
        pergunta: 'O INSS negou porque a renda passou um pouco do limite. Tem saída?',
        resposta:
          'Em muitos casos, sim. A lei e a jurisprudência permitem considerar a situação concreta da família, como gastos com saúde, e há rendas que não entram no cálculo.',
      },
      {
        pergunta: 'Quem recebe BPC pode trabalhar?',
        resposta:
          'A pessoa com deficiência pode, em certas condições, ter o BPC suspenso enquanto trabalha e recebê-lo de volta depois. Cada situação precisa ser analisada para evitar perda do benefício.',
      },
      {
        pergunta: 'Doença conta como deficiência para o BPC?',
        resposta:
          'Pode contar, se for de longo prazo e criar impedimentos para participar da sociedade em igualdade de condições. Não basta o diagnóstico: o que se avalia são as limitações.',
      },
    ],
    mensagem: 'Gostaria de saber se posso ter direito ao BPC/LOAS.',
  },
  {
    slug: 'revisao-de-beneficio',
    grupo: 'inss',
    titulo: 'Revisão de Benefício',
    tituloCurto: 'Revisão de benefício',
    icone: 'published_with_changes',
    resumo: 'Correção de aposentadorias e benefícios calculados com erro, dentro do prazo de dez anos.',
    tituloSeo: 'Revisão de Aposentadoria INSS: Advogado',
    descricaoSeo:
      'Revisão de aposentadoria do INSS: períodos não contados, tempo especial, salários errados e erros de cálculo. Prazo de dez anos. Advogado em SP.',
    chamada: 'Seu benefício pode ter sido calculado com erro. A revisão corrige o valor e pode gerar atrasados.',
    abertura:
      'É comum o INSS conceder um benefício sem considerar todos os períodos trabalhados ou com salários errados no cálculo. A revisão corrige esses pontos e pode aumentar o valor mensal, com pagamento das diferenças. Há prazo: em regra, dez anos contados do primeiro pagamento.',
    paraQuem: {
      titulo: 'Quando vale analisar',
      itens: [
        'Aposentados há menos de dez anos',
        'Quem teve períodos de trabalho ignorados pelo INSS',
        'Quem trabalhou exposto a agentes nocivos e não teve o tempo especial reconhecido',
        'Quem teve salários de contribuição errados ou faltando no CNIS',
        'Quem recebeu ganhos trabalhistas reconhecidos depois da aposentadoria',
      ],
    },
    pontos: [
      {
        icone: 'schedule',
        titulo: 'Prazo de dez anos',
        texto: 'Em regra, a revisão deve ser pedida em até dez anos a partir do mês seguinte ao primeiro pagamento.',
      },
      {
        icone: 'fact_check',
        titulo: 'Análise da carta de concessão',
        texto: 'Conferimos o cálculo feito pelo INSS item por item, comparando com o seu histórico real.',
      },
      {
        icone: 'add_chart',
        titulo: 'Períodos e salários',
        texto: 'Inclusão de vínculos, tempo especial, rural ou de serviço público e correção dos salários de contribuição.',
      },
      {
        icone: 'savings',
        titulo: 'Diferenças atrasadas',
        texto: 'Quando a revisão é reconhecida, as diferenças dos últimos cinco anos podem ser pagas com correção.',
      },
    ],
    atuacao: [
      'Leitura técnica da carta de concessão e do processo administrativo',
      'Recálculo do benefício com os dados corretos',
      'Avaliação de viabilidade antes de qualquer pedido',
      'Pedido de revisão administrativa no INSS',
      'Ação judicial de revisão, quando necessário',
    ],
    documentos: [
      'Carta de concessão do benefício',
      'Cópia do processo administrativo (pode ser obtida no Meu INSS)',
      'Extrato do CNIS',
      'Carteiras de trabalho e contracheques',
      'PPP, laudos ou sentença trabalhista, se houver',
    ],
    faq: [
      {
        pergunta: 'A revisão pode diminuir o meu benefício?',
        resposta:
          'Por isso é essencial fazer o cálculo antes. Analisamos a viabilidade e o impacto da revisão antes de qualquer pedido.',
      },
      {
        pergunta: 'Me aposentei há mais de dez anos. Ainda posso revisar?',
        resposta:
          'Em regra, o prazo de dez anos impede a revisão do cálculo. Há situações específicas que merecem análise, mas é preciso cuidado para não criar expectativas.',
      },
      {
        pergunta: 'E a revisão da vida toda?',
        resposta:
          'O STF decidiu contra a tese em 2024. Hoje, a análise se concentra em outros tipos de revisão, como períodos não computados e erros de cálculo.',
      },
    ],
    mensagem: 'Gostaria de saber se meu benefício pode ser revisado.',
  },

  // ======================= SERVIDOR PÚBLICO =======================
  {
    slug: 'pad-processo-administrativo-disciplinar',
    grupo: 'servidor',
    titulo: 'PAD — Processo Administrativo Disciplinar',
    tituloCurto: 'PAD',
    icone: 'gavel',
    resumo: 'Defesa técnica de servidores em sindicâncias e processos disciplinares, desde a instauração.',
    tituloSeo: 'Advogado para PAD de Servidor Público',
    descricaoSeo:
      'Defesa de servidores públicos em processo administrativo disciplinar (PAD) e sindicância: acompanhamento, defesa escrita, recursos e revisão judicial.',
    chamada: 'Respondendo a um PAD ou sindicância? A defesa técnica faz diferença desde o primeiro ato.',
    abertura:
      'O processo administrativo disciplinar pode resultar em advertência, suspensão, demissão ou cassação de aposentadoria. O servidor tem direito à ampla defesa e ao contraditório em todas as fases, e erros de procedimento podem tornar o processo nulo. Acompanhar desde o início evita que oportunidades de defesa se percam.',
    paraQuem: {
      titulo: 'Quando procurar um advogado',
      itens: [
        'Ao receber a notificação de instauração de sindicância ou PAD',
        'Ao ser intimado para depoimento ou interrogatório',
        'Quando houver indiciamento e prazo para defesa escrita',
        'Após uma penalidade aplicada, para recurso ou revisão',
        'Servidores federais, estaduais e municipais',
      ],
    },
    pontos: [
      {
        icone: 'policy',
        titulo: 'Instauração',
        texto: 'Análise da portaria, da comissão e dos fatos imputados, verificando prescrição e regularidade do procedimento.',
      },
      {
        icone: 'record_voice_over',
        titulo: 'Instrução',
        texto: 'Acompanhamento de depoimentos, produção de provas, indicação de testemunhas e preparação para o interrogatório.',
      },
      {
        icone: 'description',
        titulo: 'Defesa escrita',
        texto: 'Defesa técnica após o indiciamento, com teses de mérito e de nulidade, dentro de prazos curtos.',
      },
      {
        icone: 'balance',
        titulo: 'Julgamento e revisão',
        texto: 'Recursos administrativos, pedido de revisão e controle judicial da penalidade aplicada.',
      },
    ],
    atuacao: [
      'Defesa em sindicância investigativa e punitiva',
      'Acompanhamento em todas as audiências e oitivas',
      'Defesa escrita e alegações finais',
      'Recursos e pedidos de reconsideração',
      'Ação judicial para anular penalidades irregulares',
    ],
    documentos: [
      'Portaria de instauração e notificações recebidas',
      'Cópia integral do processo, se já tiver acesso',
      'Termos de depoimento e documentos juntados',
      'Ficha funcional e avaliações de desempenho',
      'Provas e nomes de testemunhas a seu favor',
    ],
    faq: [
      {
        pergunta: 'Sou obrigado a ter advogado no PAD?',
        resposta:
          'Não é obrigatório, mas a defesa técnica ajuda a identificar nulidades, prescrição e falhas na prova, que muitas vezes passam despercebidas.',
      },
      {
        pergunta: 'O PAD pode levar à demissão?',
        resposta:
          'Sim, a depender da infração imputada. Por isso a defesa deve ser cuidadosa desde a fase de instrução, e não apenas depois do indiciamento.',
      },
      {
        pergunta: 'Posso questionar a penalidade na Justiça?',
        resposta:
          'Sim. O Judiciário pode anular penalidades aplicadas com violação ao devido processo legal, à ampla defesa ou à proporcionalidade.',
      },
    ],
    mensagem: 'Sou servidor público, estou respondendo a um PAD/sindicância e gostaria de orientação.',
  },
  {
    slug: 'readaptacao-servidor',
    grupo: 'servidor',
    titulo: 'Readaptação do Servidor Público',
    tituloCurto: 'Readaptação',
    icone: 'swap_horiz',
    resumo: 'Para servidores com limitação de saúde que precisam de atribuições compatíveis, sem perder a remuneração.',
    tituloSeo: 'Readaptação de Servidor: Advogado em SP',
    descricaoSeo:
      'Readaptação do servidor público com limitação física ou mental: requisitos, junta médica, manutenção da remuneração e o que fazer se for negada.',
    chamada: 'Sua saúde mudou, mas você ainda pode trabalhar. A readaptação é o caminho para continuar com segurança.',
    abertura:
      'A readaptação permite que o servidor com limitação física ou mental, que já não consegue exercer todas as atribuições do cargo, passe a desempenhar funções compatíveis com a sua condição. Desde a Emenda Constitucional 103/2019, a Constituição garante que a readaptação mantenha a remuneração do cargo de origem.',
    paraQuem: {
      titulo: 'Quem pode ter direito',
      itens: [
        'Servidores efetivos com limitação física ou mental comprovada',
        'Quem não consegue mais exercer parte das atribuições do cargo',
        'Professores afastados da sala de aula por motivo de saúde',
        'Servidores que tiveram o pedido de readaptação negado',
        'Readaptados que enfrentam desvio de função ou perda de vantagens',
      ],
    },
    pontos: [
      {
        icone: 'stethoscope',
        titulo: 'Junta médica oficial',
        texto: 'A limitação é avaliada por perícia ou junta médica do órgão, que define as restrições e as atividades compatíveis.',
      },
      {
        icone: 'payments',
        titulo: 'Remuneração mantida',
        texto: 'A Constituição assegura a manutenção da remuneração do cargo de origem durante a readaptação.',
      },
      {
        icone: 'work_history',
        titulo: 'Atribuições compatíveis',
        texto: 'As novas funções devem respeitar a escolaridade exigida e as limitações indicadas pela perícia.',
      },
      {
        icone: 'school',
        titulo: 'Reflexos na aposentadoria',
        texto: 'No caso de professores, a readaptação pode ter impacto na aposentadoria especial do magistério, o que exige atenção.',
      },
    ],
    atuacao: [
      'Orientação sobre o pedido e a documentação médica',
      'Acompanhamento na junta médica',
      'Recurso contra indeferimento ou readaptação inadequada',
      'Defesa contra desvio de função e redução de vantagens',
      'Análise dos efeitos sobre a aposentadoria',
    ],
    documentos: [
      'Laudos e relatórios médicos com as limitações',
      'Descrição das atribuições do cargo',
      'Laudos da junta médica do órgão, se já houver',
      'Ficha funcional e holerites',
      'Legislação ou estatuto do seu órgão, se tiver acesso',
    ],
    faq: [
      {
        pergunta: 'A readaptação reduz o salário?',
        resposta:
          'Não deveria. A Constituição garante a manutenção da remuneração do cargo de origem. Reduções indevidas podem ser questionadas.',
      },
      {
        pergunta: 'Professor readaptado perde a aposentadoria especial?',
        resposta:
          'Depende da legislação do ente e das atividades exercidas depois da readaptação. Há decisões que reconhecem o direito em várias situações, por isso cada caso deve ser analisado.',
      },
      {
        pergunta: 'Readaptação e aposentadoria por incapacidade são a mesma coisa?',
        resposta:
          'Não. A readaptação acontece quando o servidor ainda pode trabalhar em outras atividades. A aposentadoria por incapacidade se aplica quando não há possibilidade de readaptação.',
      },
    ],
    mensagem: 'Sou servidor público, tenho uma limitação de saúde e gostaria de orientação sobre readaptação.',
  },
  {
    slug: 'aposentadoria-do-servidor',
    grupo: 'servidor',
    titulo: 'Aposentadoria do Servidor Público',
    tituloCurto: 'Aposentadoria do servidor',
    icone: 'account_balance',
    resumo: 'Regimes próprios, regras de transição, integralidade e paridade, abono de permanência e averbação.',
    tituloSeo: 'Aposentadoria do Servidor: Advogado (RPPS)',
    descricaoSeo:
      'Aposentadoria do servidor público (RPPS): regras de transição, integralidade e paridade, professor, abono de permanência e averbação do INSS.',
    chamada: 'Aposentadoria do servidor: regras próprias, que dependem da data de ingresso e do seu ente.',
    abertura:
      'O servidor efetivo se aposenta por um regime próprio de previdência (RPPS), com regras que variam entre União, estados e municípios. Data de ingresso no serviço público, tempo no cargo e na carreira e tempo de contribuição em outros regimes definem o direito à integralidade, à paridade e ao melhor momento para se aposentar.',
    paraQuem: {
      titulo: 'Para quem é indicado',
      itens: [
        'Servidores federais, estaduais e municipais em regime próprio',
        'Professores da educação básica com regras diferenciadas',
        'Quem ingressou antes de 2003 e quer preservar integralidade e paridade',
        'Quem tem tempo no INSS ou em outro ente a averbar',
        'Servidores que trabalharam em atividade insalubre ou de risco',
      ],
    },
    pontos: [
      {
        icone: 'rule',
        titulo: 'Regras de transição',
        texto: 'Cada ente define as suas regras após a Reforma. Identificamos todas as aplicáveis ao seu histórico funcional.',
      },
      {
        icone: 'equal',
        titulo: 'Integralidade e paridade',
        texto: 'O direito ao último salário e aos mesmos reajustes da ativa depende da data de ingresso e de requisitos específicos.',
      },
      {
        icone: 'savings',
        titulo: 'Abono de permanência',
        texto: 'Quem já pode se aposentar e continua trabalhando pode ter direito ao reembolso da contribuição previdenciária.',
      },
      {
        icone: 'link',
        titulo: 'Averbação de tempo',
        texto: 'Tempo no INSS ou em outro ente entra com a Certidão de Tempo de Contribuição (CTC), com regras de contagem próprias.',
      },
    ],
    atuacao: [
      'Análise da vida funcional e da legislação do seu ente',
      'Simulação das regras de aposentadoria e do valor',
      'Averbação de tempo do INSS e de outros entes',
      'Pedido de abono de permanência',
      'Recurso e ação judicial em caso de indeferimento ou cálculo incorreto',
    ],
    documentos: [
      'Certidão de tempo de serviço/contribuição do órgão',
      'Ficha funcional e atos de nomeação e progressão',
      'Holerites recentes',
      'CTC do INSS ou de outros entes, se houver',
      'Extrato do CNIS',
    ],
    faq: [
      {
        pergunta: 'Ainda é possível se aposentar com integralidade e paridade?',
        resposta:
          'Para quem ingressou no serviço público até 31/12/2003, em regra sim, desde que cumpridos os requisitos da regra de transição aplicável no seu ente.',
      },
      {
        pergunta: 'As regras são as mesmas para servidor federal, estadual e municipal?',
        resposta:
          'Não. A Reforma de 2019 se aplicou diretamente à União, e cada estado e município pôde aprovar as suas próprias regras. Por isso a análise começa pela legislação do seu ente.',
      },
      {
        pergunta: 'Posso usar o tempo que trabalhei com carteira assinada?',
        resposta:
          'Sim, por meio da Certidão de Tempo de Contribuição emitida pelo INSS. O tempo é averbado no regime próprio e conta para a aposentadoria, conforme as regras de contagem recíproca.',
      },
    ],
    mensagem: 'Sou servidor público e gostaria de orientação sobre a minha aposentadoria.',
  },
  // ======================= ISENÇÃO DE IR =======================
  // Vale para os dois públicos (INSS e servidor). Página própria: src/pages/IsencaoIr.tsx
  {
    slug: 'isencao-ir-doenca-grave',
    grupo: 'ir',
    titulo: 'Isenção de Imposto de Renda por Doença Grave',
    tituloCurto: 'Isenção de IR por doença grave',
    icone: 'receipt_long',
    resumo: 'Aposentados e pensionistas diagnosticados com determinadas doenças podem ter direito à isenção do IR e à restituição de valores pagos indevidamente.',
    tituloSeo: 'Isenção de IR por Doença Grave: Advogado em SP',
    descricaoSeo:
      'Isenção de Imposto de Renda por doença grave para aposentados, pensionistas e servidores: câncer, cardiopatia, visão monocular e outras. Restituição de até 5 anos.',
    chamada: 'A sua saúde merece atenção. Os seus direitos também.',
    abertura:
      'Prevista no artigo 6º, incisos XIV e XXI, da Lei nº 7.713/1988, a isenção do Imposto de Renda é um direito concedido aos beneficiários que apresentam determinadas doenças previstas na legislação e recebem rendimentos abrangidos pela norma.',
    paraQuem: {
      titulo: 'Quem tem direito?',
      itens: [
        'Aposentados pelo INSS',
        'Servidores públicos aposentados, sejam federais, estaduais ou municipais',
        'Pensionistas',
        'Militares reformados ou da reserva remunerada',
        'Beneficiários de determinadas modalidades de previdência complementar',
      ],
    },
    pontos: [
      { icone: 'money_off', titulo: 'Fim dos descontos', texto: 'A isenção afasta os descontos mensais de IR sobre a aposentadoria ou a pensão.' },
      { icone: 'currency_exchange', titulo: 'Restituição', texto: 'Possibilidade de recuperar o imposto pago indevidamente nos últimos cinco anos.' },
      { icone: 'event_available', titulo: 'Diagnóstico posterior', texto: 'O direito pode existir mesmo quando a doença foi diagnosticada depois da aposentadoria ou da pensão.' },
      { icone: 'healing', titulo: 'Doença controlada', texto: 'A remissão ou a ausência de sintomas atuais não afastam, por si só, o direito à isenção.' },
    ],
    atuacao: [
      'Análise do histórico médico, previdenciário e tributário',
      'Orientação sobre os documentos que comprovam o direito',
      'Análise dos valores retroativos que podem ser restituídos',
      'Pedido administrativo ou ação judicial, conforme o caso',
      'Acompanhamento de todo o procedimento',
    ],
    documentos: [
      'Documentos pessoais',
      'Comprovante de aposentadoria ou pensão',
      'Holerites ou extratos de pagamento do benefício',
      'Informes de rendimentos',
      'Declarações de Imposto de Renda',
      'Laudos e relatórios médicos',
      'Exames que comprovem o diagnóstico',
      'Histórico de tratamentos realizados',
      'Eventual decisão administrativa de indeferimento',
    ],
    faq: [
      {
        pergunta: 'Quem teve câncer e está curado pode ter direito?',
        resposta: 'Sim. A remissão da doença não impede, por si só, o reconhecimento da isenção.',
      },
      {
        pergunta: 'Quem possui visão monocular pode solicitar a isenção?',
        resposta: 'Sim. A cegueira monocular está abrangida pela hipótese legal de cegueira.',
      },
      {
        pergunta: 'Preciso estar aposentado por invalidez?',
        resposta: 'Não. A modalidade da aposentadoria não impede o reconhecimento do direito.',
      },
      {
        pergunta: 'Servidor público aposentado também tem direito?',
        resposta: 'Sim. A legislação também contempla aposentados vinculados aos regimes próprios de previdência social.',
      },
      {
        pergunta: 'Ainda estou trabalhando. Posso obter a isenção?',
        resposta:
          'A isenção por doença grave não abrange os rendimentos provenientes do trabalho ativo. Caso a pessoa também receba aposentadoria ou pensão, esses rendimentos poderão ser abrangidos pela isenção.',
      },
      {
        pergunta: 'Preciso de um laudo médico oficial?',
        resposta:
          'Na via administrativa, exige-se, em regra, laudo emitido por serviço médico oficial. Na via judicial, outros documentos médicos poderão ser aceitos como prova suficiente, conforme a Súmula 598 do STJ.',
      },
      {
        pergunta: 'Meu pedido foi negado. O que posso fazer?',
        resposta: 'É possível avaliar os motivos do indeferimento e verificar o cabimento de recurso administrativo ou ação judicial.',
      },
    ],
    mensagem: 'Gostaria de saber se posso ter direito à isenção do Imposto de Renda por doença grave.',
    paginaPropria: true,
  },
]

export const areaPorSlug = (slug: string) => areas.find((a) => a.slug === slug)
export const areasDoGrupo = (grupo: Grupo) => areas.filter((a) => a.grupo === grupo)
export const caminhoArea = (a: Pick<Area, 'slug'>) => `/areas/${a.slug}`
