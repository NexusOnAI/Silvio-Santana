// Página do Auxílio-Acidente (/areas/auxilio-acidente), com layout próprio e mais completo,
// no mesmo formato da Aposentadoria PcD (página que vai receber a campanha).
// Os dados básicos (resumo, SEO, documentos, atuação) continuam em src/content/areas.ts.
// Textos de caráter informativo (OAB, Provimento 205/2021). Precisa da validação do Dr. Silvio.

import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ButtonBase from '@mui/material/ButtonBase'
import Collapse from '@mui/material/Collapse'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { Icon, type IconName } from '../components/Icon'
import { Eyebrow, fotoCard, IconeTonal, ListaCheck, Reveal, Secao, SectionHeading, WhatsButton, useNaTela } from '../components/ui'
import { ArtigoCard, Citacao, CtaFinal, FaixaFundo, Faq, PageHero, Passos } from '../components/blocos'
import { areaPorSlug, caminhoArea } from '../content/areas'
import { artigos } from '../content/artigos'
import { linkWhatsApp, track } from '../lib/analytics'
import { cores, easeEmphasized, easeOut, fontes } from '../theme'
import { ATENDIMENTO_INICIAL, SITE_URL } from '../config'
import { useSeo, ldFaq, ldTrilha, ids, tituloPagina } from '../lib/seo'

const area = areaPorSlug('auxilio-acidente')!
const CAMINHO = caminhoArea(area)
const MENSAGEM = area.mensagem

// Sequelas (cards) e o texto do painel de cada uma
const SEQUELAS: { id: string; icone: IconName; titulo: string; resumo: string; condicao: string; detalhe: string }[] = [
  {
    id: 'fraturas',
    icone: 'accessibility_new',
    titulo: 'Fraturas com limitação',
    resumo: 'Joelho, ombro, punho, tornozelo ou outra articulação que não voltou a ter o mesmo movimento.',
    condicao: 'uma fratura que deixou limitação de movimento',
    detalhe:
      'Fraturas que deixaram rigidez, perda de movimento, encurtamento de um membro ou dor persistente podem ser avaliadas. O ponto central é se a sequela reduz a capacidade para o trabalho que você exercia na época do acidente.',
  },
  {
    id: 'maos',
    icone: 'back_hand',
    titulo: 'Mãos e dedos',
    resumo: 'Perda de parte de um dedo, perda de força, de pinça ou de sensibilidade na mão.',
    condicao: 'uma sequela nas mãos ou nos dedos',
    detalhe:
      'Lesões nas mãos e nos dedos, inclusive a perda de uma parte do dedo, costumam afetar diretamente atividades que exigem força, precisão ou rapidez. A avaliação considera a sequela e a função que você exercia.',
  },
  {
    id: 'coluna',
    icone: 'personal_injury',
    titulo: 'Coluna e lesões graves',
    resumo: 'Lesões na coluna, traumas de quedas ou de acidentes de trânsito que deixaram limitações.',
    condicao: 'uma lesão na coluna depois de um acidente',
    detalhe:
      'Quedas e acidentes de trânsito podem deixar sequelas na coluna que limitam esforço, carga ou o tempo em determinada posição. É preciso comprovar a relação entre o acidente e a limitação atual.',
  },
  {
    id: 'audicao',
    icone: 'hearing',
    titulo: 'Perda auditiva',
    resumo: 'Perda de audição causada por um acidente ou relacionada ao ambiente de trabalho.',
    condicao: 'perda auditiva',
    detalhe:
      'A perda auditiva pode ser avaliada quando decorre de um acidente ou tem relação com o trabalho, como a exposição a ruído. Exames de audiometria e o histórico profissional são importantes nessa análise.',
  },
  {
    id: 'visao',
    icone: 'visibility',
    titulo: 'Visão',
    resumo: 'Redução da visão ou perda da visão de um olho depois de um acidente.',
    condicao: 'uma redução da visão depois de um acidente',
    detalhe:
      'A redução da visão ou a perda da visão de um olho em consequência de um acidente pode ser avaliada, considerando o quanto ela interfere no trabalho habitual.',
  },
  {
    id: 'amputacao',
    icone: 'accessible_forward',
    titulo: 'Amputações e próteses',
    resumo: 'Perda de parte de um membro ou necessidade de prótese ou órtese depois do acidente.',
    condicao: 'uma amputação ou o uso de prótese depois de um acidente',
    detalhe:
      'Amputações e o uso de prótese ou órtese depois de um acidente são situações que exigem análise cuidadosa. Dependendo do caso, também vale avaliar outros benefícios, como a aposentadoria da pessoa com deficiência.',
  },
]

const ONDE: { icone: IconName; texto: string }[] = [
  { icone: 'directions_car', texto: 'Trânsito' },
  { icone: 'construction', texto: 'No trabalho' },
  { icone: 'home', texto: 'Em casa' },
  { icone: 'sports_soccer', texto: 'Esporte e lazer' },
  { icone: 'swap_horiz', texto: 'No trajeto' },
]

const LINHA_DO_TEMPO = [
  { icone: 'personal_injury' as IconName, titulo: 'O acidente', texto: 'De qualquer natureza: trânsito, trabalho, em casa ou no lazer.' },
  { icone: 'medical_services' as IconName, titulo: 'O afastamento', texto: 'Em geral, há um período de auxílio-doença durante o tratamento.' },
  { icone: 'event_available' as IconName, titulo: 'A alta do INSS', texto: 'Você volta a trabalhar, mas a sequela continua.' },
  { icone: 'payments' as IconName, titulo: 'O auxílio-acidente', texto: 'Pode ser devido a partir do dia seguinte ao fim do auxílio-doença.' },
]

const FAQ_ACIDENTE = [
  ...area.faq,
  {
    pergunta: 'Posso receber o auxílio-acidente e continuar trabalhando?',
    resposta: 'Sim. O auxílio-acidente tem natureza indenizatória e pode ser recebido junto com o salário, sem a necessidade de se afastar do trabalho.',
  },
  {
    pergunta: 'Recebi alta do INSS, mas fiquei com sequela. O que fazer?',
    resposta:
      'Essa é uma das situações mais comuns. Se a sequela reduz a capacidade para o trabalho que você exercia, pode ser o caso de analisar o auxílio-acidente, que pode ser devido a partir do dia seguinte ao fim do auxílio-doença.',
  },
  {
    pergunta: 'Até quando o auxílio-acidente é pago?',
    resposta: 'Em regra, até a véspera do início de qualquer aposentadoria. Ele não é acumulado com a aposentadoria, mas o seu valor entra no cálculo dela.',
  },
  {
    pergunta: 'Qual é o valor do benefício?',
    resposta: 'O valor corresponde a 50% do salário de benefício. O cálculo depende do seu histórico de contribuições e precisa ser feito caso a caso.',
  },
  {
    pergunta: 'O acidente foi há muitos anos. Ainda é possível pedir?',
    resposta:
      'Pode ser. É preciso verificar quando o acidente aconteceu, se havia vínculo com o INSS na época e se houve afastamento. Em regra, só podem ser cobradas as parcelas dos últimos cinco anos. Cada caso precisa ser analisado.',
  },
  { pergunta: 'Como funciona o atendimento inicial?', resposta: ATENDIMENTO_INICIAL },
]

export function AuxilioAcidente() {
  useSeo({
    titulo: tituloPagina(area.tituloSeo),
    descricao: area.descricaoSeo,
    caminho: CAMINHO,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${SITE_URL}${CAMINHO}#servico`,
        name: area.titulo,
        serviceType: 'Auxílio-acidente (art. 86 da Lei 8.213/1991)',
        description: area.descricaoSeo,
        provider: { '@id': ids.escritorio },
        areaServed: { '@type': 'Country', name: 'Brasil' },
        url: SITE_URL + CAMINHO,
      },
      ldFaq(FAQ_ACIDENTE),
      ldTrilha([
        { nome: 'Início', caminho: '/' },
        { nome: 'INSS', caminho: '/#areas' },
        { nome: area.tituloCurto, caminho: CAMINHO },
      ]),
    ],
  })

  const leituras = artigos.filter((a) => a.area === area.slug || a.area === 'beneficio-por-incapacidade').slice(0, 3)

  return (
    <>
      <PageHero
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'Áreas · INSS', href: '/#areas' }, { rotulo: area.tituloCurto }]}
        eyebrow="INSS · Benefício indenizatório"
        titulo="Auxílio-Acidente"
        texto="Ficou com uma sequela depois de um acidente e voltou a trabalhar? Mesmo trabalhando, você pode ter direito a uma indenização mensal do INSS."
        acoes={
          <>
            <WhatsButton origem="acidente-topo" mensagem={MENSAGEM} size="large">
              Analisar meu caso
            </WhatsButton>
            <Button href="#sequelas" size="large" variant="outlined" endIcon={<Icon name="arrow_downward" />} sx={{ color: cores.marfim, borderColor: alpha(cores.marfim, 0.35) }}>
              Ver situações
            </Button>
          </>
        }
      />
      <Abertura />
      <Sequelas />
      <FaixaFundo>
        <Box sx={{ display: 'grid', gap: { xs: 4, md: 10 }, gridTemplateColumns: { lg: '1fr 1.2fr' } }}>
          <SectionHeading claro eyebrow="Um ponto importante" title="Voltou a trabalhar depois do acidente? Isso não impede o benefício." />
          <Reveal sx={{ display: 'grid', gap: 2.5, pt: { lg: 6 }, color: alpha(cores.marfim, 0.82) }}>
            <Typography>
              Muita gente acredita que, depois da alta do INSS, não há mais nada a fazer. Mas o auxílio-acidente existe justamente para quem continua trabalhando com uma sequela permanente.
            </Typography>
            <Typography>
              O que se avalia é se o acidente deixou uma sequela que reduz a capacidade para o trabalho que você exercia, ainda que você consiga trabalhar normalmente ou tenha mudado de função.
            </Typography>
          </Reveal>
        </Box>
        <Box sx={{ mt: { xs: 7, md: 10 } }}>
          <Citacao>Você não precisa saber se tem direito. Precisa apenas contar a sua história. A análise é com a gente.</Citacao>
        </Box>
      </FaixaFundo>
      <Regras />
      <LinhaDoTempo />
      <QuemTemDireito />

      {/* Atuação + documentos */}
      <Secao fundo="escuro">
        <Box sx={{ display: 'grid', gap: { xs: 6, md: 8 }, gridTemplateColumns: { lg: '1.15fr 0.85fr' } }}>
          <Box>
            <SectionHeading claro eyebrow="Como podemos ajudar" title="O que fazemos no seu caso" />
            <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0, mt: 5, display: 'grid' }}>
              {area.atuacao.map((t, i) => (
                <Reveal key={t} delay={i}>
                  <Box component="li" sx={{ display: 'flex', alignItems: 'baseline', gap: 3, py: 2.25, borderBottom: `1px solid ${alpha(cores.marfim, 0.1)}` }}>
                    <Typography sx={{ fontFamily: fontes.titulo, fontSize: '1.5rem', color: cores.bronzeClaro, minWidth: 32 }}>{String(i + 1).padStart(2, '0')}</Typography>
                    <Typography sx={{ fontSize: { xs: '1.02rem', md: '1.12rem' }, color: alpha(cores.marfim, 0.88) }}>{t}</Typography>
                  </Box>
                </Reveal>
              ))}
            </Box>
          </Box>
          <Reveal delay={1}>
            <Box sx={{ p: { xs: 3, md: 4 }, bgcolor: alpha(cores.marfim, 0.05), border: `1px solid ${alpha(cores.marfim, 0.1)}` }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                <IconeTonal name="folder_open" tamanho={44} escuro />
                <Typography variant="h4" component="h2" sx={{ color: cores.marfim }}>
                  Documentos que ajudam
                </Typography>
              </Box>
              <ListaCheck itens={area.documentos} claro />
              <Typography sx={{ mt: 3, fontSize: '0.86rem', color: alpha(cores.marfim, 0.55) }}>
                Não tem todos? Tudo bem. Comece pela conversa e a equipe orienta o que for necessário.
              </Typography>
              <WhatsButton origem="acidente-documentos" mensagem={MENSAGEM} fullWidth sx={{ mt: 3 }}>
                Enviar meu caso
              </WhatsButton>
            </Box>
          </Reveal>
        </Box>
      </Secao>

      <Secao fundo="marfim">
        <SectionHeading centro eyebrow="Passo a passo" title="Como funciona o atendimento" />
        <Box sx={{ mt: { xs: 6, md: 9 } }}>
          <Passos />
        </Box>
      </Secao>
      <Secao fundo="branco" id="duvidas">
        <SectionHeading centro eyebrow="Dúvidas" title="Perguntas frequentes sobre o auxílio-acidente" />
        <Box sx={{ mt: { xs: 5, md: 7 } }}>
          <Faq itens={FAQ_ACIDENTE} colunas={2} />
        </Box>
      </Secao>
      {leituras.length > 0 && (
        <Secao fundo="marfim">
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 3 }}>
            <SectionHeading eyebrow="Blog" title="Entenda os seus direitos no INSS" />
            <Button href="/artigos" variant="tonal" endIcon={<Icon name="east" />}>
              Ver o blog
            </Button>
          </Box>
          <Box sx={{ mt: 5, display: 'grid', columnGap: 5, gridTemplateColumns: { md: 'repeat(3, 1fr)' } }}>
            {leituras.map((a, i) => (
              <ArtigoCard key={a.slug} artigo={a} delay={i} />
            ))}
          </Box>
        </Secao>
      )}
      <CtaFinal
        origem="acidente-final"
        mensagem={MENSAGEM}
        eyebrow="Auxílio-acidente"
        titulo="O acidente deixou marcas no seu trabalho? Conte o que aconteceu."
        texto="Cada sequela tem um peso diferente na vida de cada pessoa. Fale com a equipe pelo WhatsApp, explique a sua situação e entenda quais caminhos podem existir para o seu caso."
      />
    </>
  )
}

// ---------------- Abertura: o que é + onde o acidente pode ter acontecido ----------------
function Abertura() {
  return (
    <Box component="section" sx={{ bgcolor: cores.marfim }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 4 }, pt: { xs: 7, md: 11 }, pb: { xs: 4, md: 6 } }}>
        <Box sx={{ display: 'grid', gap: { xs: 5, md: 8 }, gridTemplateColumns: { lg: '1.1fr 0.9fr' }, alignItems: 'center' }}>
          <Reveal>
            <Eyebrow>O que é</Eyebrow>
            <Typography sx={{ mt: 2.5, fontFamily: fontes.titulo, fontSize: { xs: '1.55rem', md: '2.1rem' }, lineHeight: 1.3, letterSpacing: '-0.01em' }}>{area.abertura}</Typography>
          </Reveal>
          <Reveal delay={1} sx={{ position: 'relative', pr: { xs: 2, md: 3 }, pb: { xs: 2, md: 3 } }}>
            <Box aria-hidden sx={{ position: 'absolute', top: { xs: 16, md: 24 }, left: { xs: 16, md: 24 }, right: 0, bottom: 0, border: `1px solid ${cores.bronze}` }} />
            <Box
              component="img"
              {...fotoCard("acidente", "(min-width: 1200px) 520px, 100vw")}
              alt=""
              loading="lazy"
              sx={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', filter: 'saturate(.65) sepia(.1)' }}
            />
          </Reveal>
        </Box>
        <Reveal sx={{ mt: { xs: 6, md: 9 }, pt: 4, borderTop: `1px solid ${cores.linha}` }}>
          <Typography variant="eyebrow" component="p" sx={{ color: 'text.secondary' }}>
            Acidentes de qualquer natureza
          </Typography>
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: 2.5, display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
            {ONDE.map((o) => (
              <Box
                component="li"
                key={o.texto}
                sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 2, py: 1, borderRadius: '999px', bgcolor: '#fff', border: `1px solid ${cores.linha}`, fontSize: '0.9rem', fontWeight: 600 }}
              >
                <Icon name={o.icone} sx={{ fontSize: 18, color: cores.bronzeEscuro }} />
                {o.texto}
              </Box>
            ))}
          </Box>
        </Reveal>
      </Box>
    </Box>
  )
}

// ---------------- Sequelas: cards + painel de detalhes ----------------
function Sequelas() {
  const [aberta, setAberta] = useState<string | null>(null)
  const atual = SEQUELAS.find((s) => s.id === aberta)

  const escolher = (id: string) => {
    const nova = aberta === id ? null : id
    setAberta(nova)
    if (nova) {
      track('select_content', { content_type: 'sequela', item_id: nova })
      window.setTimeout(() => document.getElementById('painel-sequela')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 380)
    }
  }

  return (
    <Box component="section" id="sequelas" sx={{ bgcolor: cores.marfim }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 4 }, pt: { xs: 7, md: 9 }, pb: { xs: 8, md: 12 } }}>
        <SectionHeading eyebrow="Identificação" title="Você ficou com alguma dessas sequelas?" text="Toque na situação mais parecida com a sua para entender como ela pode ser avaliada." />
        <Box sx={{ mt: { xs: 4, md: 6 }, display: 'grid', gap: 2, gridTemplateColumns: { sm: '1fr 1fr', lg: 'repeat(3, 1fr)' } }}>
          {SEQUELAS.map((s, i) => {
            const ativa = aberta === s.id
            return (
              <Reveal key={s.id} delay={i % 3} sx={{ height: '100%' }}>
                <ButtonBase
                  aria-expanded={ativa}
                  aria-controls="painel-sequela"
                  onClick={() => escolher(s.id)}
                  sx={{
                    height: '100%',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    textAlign: 'left',
                    p: { xs: 3, md: 3.5 },
                    bgcolor: ativa ? cores.grafite : '#fff',
                    color: ativa ? cores.marfim : cores.tinta,
                    border: `1px solid ${ativa ? cores.grafite : cores.linha}`,
                    transition: `background-color .4s ${easeOut}, color .4s ${easeOut}, border-color .4s`,
                    '&:hover': { borderColor: cores.bronze },
                  }}
                >
                  <Box sx={{ display: 'grid', placeItems: 'center', width: 48, height: 48, bgcolor: cores.dourado, color: cores.sobreDourado }}>
                    <Icon name={s.icone} />
                  </Box>
                  <Typography sx={{ mt: 3, fontFamily: fontes.titulo, fontSize: { xs: '1.45rem', md: '1.6rem' }, lineHeight: 1.15 }}>{s.titulo}</Typography>
                  <Typography sx={{ mt: 1, mb: 2.5, fontSize: '0.92rem', lineHeight: 1.6, color: ativa ? alpha(cores.marfim, 0.75) : 'text.secondary' }}>{s.resumo}</Typography>
                  <Box sx={{ mt: 'auto', display: 'inline-flex', alignItems: 'center', gap: 0.75, fontSize: '0.85rem', fontWeight: 700, color: ativa ? cores.bronzeClaro : cores.bronzeEscuro }}>
                    {ativa ? 'Fechar detalhes' : 'Ver como é avaliado'}
                    <Icon name={ativa ? 'keyboard_arrow_down' : 'arrow_forward'} sx={{ fontSize: 18 }} />
                  </Box>
                </ButtonBase>
              </Reveal>
            )
          })}
        </Box>

        <Collapse in={Boolean(atual)} timeout={500} easing={easeEmphasized} id="painel-sequela">
          {atual && (
            <Box key={atual.id} aria-live="polite" sx={{ mt: 3, p: { xs: 3, md: 5 }, bgcolor: cores.grafite, color: cores.marfim, display: 'grid', gap: { xs: 3, md: 6 }, gridTemplateColumns: { md: '1.2fr 1fr' } }}>
              <Box>
                <Eyebrow claro>Sobre a sua situação</Eyebrow>
                <Typography variant="h3" component="h3" sx={{ mt: 1.5, color: cores.marfim }}>
                  {atual.titulo}
                </Typography>
                <Typography sx={{ mt: 2, color: alpha(cores.marfim, 0.8) }}>{atual.detalhe}</Typography>
              </Box>
              <Box>
                <Typography variant="eyebrow" component="p" sx={{ color: cores.bronzeClaro }}>
                  O que é analisado no seu caso
                </Typography>
                <Box sx={{ mt: 2 }}>
                  <ListaCheck
                    claro
                    itens={['Quando e como o acidente aconteceu', 'Qual sequela ficou e como ela afeta o seu trabalho', 'O seu vínculo com o INSS na data do acidente', 'Exames, laudos e o histórico de afastamentos']}
                  />
                </Box>
                <Box sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2 }}>
                  <Button
                    component="a"
                    variant="contained"
                    href={linkWhatsApp(`Sofri um acidente e fiquei com ${atual.condicao}. Gostaria de saber se posso ter direito ao auxílio-acidente.`)}
                    target="_blank"
                    rel="noopener"
                    onClick={() => track('generate_lead', { origem: 'painel-sequela', sequela: atual.id })}
                  >
                    Falar com a equipe sobre isso
                  </Button>
                  <Button onClick={() => setAberta(null)} sx={{ color: alpha(cores.marfim, 0.7) }}>
                    Fechar
                  </Button>
                </Box>
              </Box>
            </Box>
          )}
        </Collapse>
      </Box>
    </Box>
  )
}

// ---------------- Requisitos e características do benefício ----------------
function Regras() {
  const requisitos: { icone: IconName; titulo: string; texto: string }[] = [
    { icone: 'badge', titulo: 'Vínculo com o INSS', texto: 'Ter qualidade de segurado na data do acidente, como empregado, doméstico, avulso ou segurado especial.' },
    { icone: 'healing', titulo: 'Sequela permanente', texto: 'O acidente precisa ter deixado uma sequela definitiva, já consolidada depois do tratamento.' },
    { icone: 'work', titulo: 'Redução da capacidade', texto: 'A sequela reduz a capacidade para o trabalho que você exercia, ainda que você continue trabalhando.' },
  ]
  return (
    <Secao id="regras" fundo="branco">
      <SectionHeading centro eyebrow="As regras" title="Quem pode receber e como funciona o benefício" text="O auxílio-acidente está previsto no artigo 86 da Lei 8.213/1991. Três pontos definem o direito:" />
      <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0, mt: { xs: 6, md: 8 }, display: 'grid', gap: 2, gridTemplateColumns: { md: 'repeat(3, 1fr)' } }}>
        {requisitos.map((r, i) => (
          <Box component="li" key={r.titulo}>
            <Reveal delay={i} sx={{ height: '100%', p: { xs: 3, md: 4 }, bgcolor: cores.areiaClara }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <IconeTonal name={r.icone} tamanho={46} />
                <Typography sx={{ fontFamily: fontes.titulo, fontSize: '2.2rem', lineHeight: 1, color: cores.bronzeEscuro }}>{String(i + 1).padStart(2, '0')}</Typography>
              </Box>
              <Typography variant="h4" component="h3" sx={{ mt: 3 }}>
                {r.titulo}
              </Typography>
              <Typography sx={{ mt: 1, fontSize: '0.93rem', color: 'text.secondary' }}>{r.texto}</Typography>
            </Reveal>
          </Box>
        ))}
      </Box>

      <Reveal sx={{ mt: { xs: 8, md: 11 } }}>
        <Typography variant="h3" component="h3" sx={{ pb: 2, borderBottom: `1px solid ${cores.tinta}` }}>
          Como é o benefício
        </Typography>
      </Reveal>
      <Box sx={{ mt: 1, display: 'grid', columnGap: 5, gridTemplateColumns: { sm: '1fr 1fr', lg: 'repeat(4, 1fr)' } }}>
        {area.pontos.map((p, i) => (
          <Reveal key={p.titulo} delay={i}>
            <Box sx={{ pt: 3.5, pb: 4, borderBottom: { xs: `1px solid ${cores.linha}`, lg: 0 } }}>
              <IconeTonal name={p.icone} tamanho={46} />
              <Typography variant="h4" component="h4" sx={{ mt: 2.5 }}>
                {p.titulo}
              </Typography>
              <Typography sx={{ mt: 1, fontSize: '0.93rem', color: 'text.secondary' }}>{p.texto}</Typography>
            </Box>
          </Reveal>
        ))}
      </Box>
      <Typography sx={{ mt: 4, fontSize: '0.82rem', color: 'text.secondary', maxWidth: 760 }}>
        Regras gerais, de caráter informativo. O direito e o valor do benefício dependem do histórico de contribuições, dos documentos e da perícia do INSS.
      </Typography>
    </Secao>
  )
}

// ---------------- Linha do tempo: do acidente ao benefício ----------------
function LinhaDoTempo() {
  const [ref, ativo] = useNaTela<HTMLOListElement>()
  return (
    <Secao fundo="marfim">
      <SectionHeading eyebrow="O caminho mais comum" title="Do acidente ao auxílio-acidente" />
      <Box
        component="ol"
        ref={ref}
        sx={{
          listStyle: 'none',
          p: 0,
          m: 0,
          mt: { xs: 6, md: 9 },
          position: 'relative',
          display: 'grid',
          gap: { xs: 4, md: 3 },
          gridTemplateColumns: { md: 'repeat(4, 1fr)' },
          // Linha que se desenha ao aparecer na tela
          '&::before': {
            content: '""',
            position: 'absolute',
            bgcolor: cores.bronze,
            transition: `transform 1.4s ${easeOut} .2s`,
            top: { xs: 0, md: 24 },
            left: { xs: 23, md: 0 },
            width: { xs: '1px', md: '100%' },
            height: { xs: '100%', md: '1px' },
            transformOrigin: { xs: 'top', md: 'left' },
            transform: ativo ? 'none' : { xs: 'scaleY(0)', md: 'scaleX(0)' },
          },
          'html:not(.js) &::before': { transform: 'none' },
        }}
      >
        {LINHA_DO_TEMPO.map((p, i) => (
          <Box component="li" key={p.titulo} sx={{ position: 'relative', display: 'flex', flexDirection: { xs: 'row', md: 'column' }, gap: { xs: 2.5, md: 3 } }}>
            <Box
              sx={{
                flexShrink: 0,
                display: 'grid',
                placeItems: 'center',
                width: 48,
                height: 48,
                bgcolor: i === LINHA_DO_TEMPO.length - 1 ? cores.dourado : cores.grafite,
                color: i === LINHA_DO_TEMPO.length - 1 ? cores.sobreDourado : cores.bronzeClaro,
                opacity: ativo ? 1 : 0,
                transform: ativo ? 'none' : 'scale(.6)',
                transition: `opacity .5s ${easeOut} ${0.3 + i * 0.3}s, transform .5s ${easeOut} ${0.3 + i * 0.3}s`,
                'html:not(.js) &': { opacity: 1, transform: 'none' },
              }}
            >
              <Icon name={p.icone} />
            </Box>
            <Box>
              <Typography variant="eyebrow" component="p" sx={{ color: cores.bronzeEscuro }}>
                Etapa {i + 1}
              </Typography>
              <Typography variant="h4" component="h3" sx={{ mt: 0.75 }}>
                {p.titulo}
              </Typography>
              <Typography sx={{ mt: 0.75, fontSize: '0.93rem', color: 'text.secondary', maxWidth: 280 }}>{p.texto}</Typography>
            </Box>
          </Box>
        ))}
      </Box>
      <Typography sx={{ mt: { xs: 5, md: 7 }, fontSize: '0.86rem', color: 'text.secondary', maxWidth: 760 }}>
        Ter recebido auxílio-doença antes não é um requisito absoluto. O ponto central é a existência da sequela e da redução da capacidade para o trabalho.
      </Typography>
    </Secao>
  )
}

// ---------------- Quem tem direito / quem não tem ----------------
function QuemTemDireito() {
  return (
    <Secao fundo="branco">
      <SectionHeading eyebrow="Quem pode ter direito" title="O tipo de vínculo com o INSS na data do acidente faz diferença" />
      <Box sx={{ mt: { xs: 5, md: 7 }, display: 'grid', gap: 2, gridTemplateColumns: { md: '1.2fr 1fr' } }}>
        <Reveal sx={{ p: { xs: 3, md: 4 }, bgcolor: cores.areiaClara }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
            <IconeTonal name="check_circle" tamanho={44} />
            <Typography variant="h4" component="h3">
              Podem ter direito
            </Typography>
          </Box>
          <ListaCheck itens={area.paraQuem.itens} />
        </Reveal>
        <Reveal delay={1} sx={{ p: { xs: 3, md: 4 }, bgcolor: cores.grafite, color: cores.marfim }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
            <IconeTonal name="info" tamanho={44} escuro />
            <Typography variant="h4" component="h3" sx={{ color: cores.marfim }}>
              Pela lei atual, não têm direito
            </Typography>
          </Box>
          <ListaCheck claro itens={['Contribuintes individuais (autônomos e MEIs)', 'Segurados facultativos (quem contribui sem exercer atividade remunerada)']} />
          <Typography sx={{ mt: 3, fontSize: '0.9rem', color: alpha(cores.marfim, 0.7) }}>
            Hoje é autônomo, mas tinha carteira assinada na época do acidente? Vale analisar, porque o que conta é o vínculo na data do acidente.
          </Typography>
        </Reveal>
      </Box>
    </Secao>
  )
}
