// Página da Isenção de Imposto de Renda por Doença Grave (/areas/isencao-ir-doenca-grave).
// Terceira categoria de áreas (além de INSS e Servidor Público), porque o direito vale para os dois públicos.
// Os dados básicos (resumo, SEO, documentos, FAQ) ficam em src/content/areas.ts.
// Textos de caráter informativo (OAB, Provimento 205/2021), enviados pelo Dr. Silvio.

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { Icon, type IconName } from '../components/Icon'
import { Eyebrow, fotoCard, IconeTonal, ListaCheck, Reveal, Secao, SectionHeading, WhatsButton } from '../components/ui'
import { Citacao, CtaFinal, FaixaFundo, Faq, PageHero } from '../components/blocos'
import { areaPorSlug, caminhoArea } from '../content/areas'
import { linkWhatsApp, track } from '../lib/analytics'
import { cores, fontes } from '../theme'
import { ATENDIMENTO_INICIAL, SITE_URL } from '../config'
import { useSeo, ldFaq, ldTrilha, ids, tituloPagina } from '../lib/seo'

const area = areaPorSlug('isencao-ir-doenca-grave')!
const CAMINHO = caminhoArea(area)
const MENSAGEM = area.mensagem

// Os três pontos centrais (mesmo resumo do card da página inicial)
export const DIREITOS_IR: { icone: IconName; titulo: string; texto: string }[] = [
  { icone: 'receipt_long', titulo: 'Isenção de IR', texto: 'Sobre aposentadorias e pensões' },
  { icone: 'currency_exchange', titulo: 'Restituição', texto: 'Possibilidade de recuperar até 5 anos' },
  { icone: 'balance', titulo: 'Assistência jurídica', texto: 'Administrativa e judicial' },
]

// Doenças mais conhecidas, em destaque (cards)
const DOENCAS_DESTAQUE: { id: string; icone: IconName; titulo: string; texto: string; foto: string }[] = [
  { id: 'cancer', icone: 'oncology', titulo: 'Câncer', texto: 'Neoplasia maligna, inclusive em remissão.', foto: 'ir-cancer' },
  { id: 'cardiopatia', icone: 'cardiology', titulo: 'Cardiopatia grave', texto: 'Doenças cardíacas graves.', foto: 'ir-cardiopatia' },
  { id: 'visao', icone: 'visibility_off', titulo: 'Cegueira e visão monocular', texto: 'Inclusive a cegueira de um olho só.', foto: 'ir-visao' },
  { id: 'parkinson', icone: 'neurology', titulo: 'Doença de Parkinson', texto: 'Doença neurológica progressiva.', foto: 'ir-parkinson' },
  { id: 'nefropatia', icone: 'nephrology', titulo: 'Nefropatia grave', texto: 'Doença renal grave.', foto: 'ir-nefropatia' },
  { id: 'alzheimer', icone: 'psychology', titulo: 'Alzheimer', texto: 'Quando caracterizada a alienação mental.', foto: 'ir-alzheimer' },
]

// Demais hipóteses previstas na lei
const OUTRAS_DOENCAS = [
  'Esclerose múltipla',
  'Hepatopatia grave (doença grave do fígado)',
  'Alienação mental',
  'Hanseníase',
  'Tuberculose ativa',
  'AIDS',
  'Paralisia irreversível e incapacitante',
  'Espondiloartrose anquilosante',
  'Doença de Paget em estágio avançado',
  'Fibrose cística',
  'Contaminação por radiação',
  'Moléstia profissional, nas hipóteses previstas em lei',
]

const ATUACAO = [
  { titulo: 'Análise individualizada', texto: 'Avaliamos o histórico médico, previdenciário e tributário, identificando os requisitos legais aplicáveis.' },
  { titulo: 'Organização da documentação', texto: 'Orientamos sobre os documentos necessários para comprovar o direito à isenção.' },
  { titulo: 'Análise dos valores retroativos', texto: 'Verificamos a possibilidade de restituição do imposto pago indevidamente.' },
  { titulo: 'Pedido administrativo ou ação judicial', texto: 'Identificamos a medida jurídica adequada, considerando as particularidades de cada caso.' },
  { titulo: 'Acompanhamento', texto: 'Acompanhamos os procedimentos e mantemos o cliente informado sobre o andamento da demanda.' },
]

const FAQ_IR = [...area.faq, { pergunta: 'Como funciona o atendimento inicial?', resposta: ATENDIMENTO_INICIAL }]

export function IsencaoIr() {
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
        serviceType: 'Isenção de Imposto de Renda por doença grave (art. 6º, XIV e XXI, da Lei 7.713/1988)',
        description: area.descricaoSeo,
        provider: { '@id': ids.escritorio },
        areaServed: { '@type': 'Country', name: 'Brasil' },
        url: SITE_URL + CAMINHO,
      },
      ldFaq(FAQ_IR),
      ldTrilha([
        { nome: 'Início', caminho: '/' },
        { nome: 'Isenção de IR', caminho: '/#isencao-ir' },
        { nome: area.tituloCurto, caminho: CAMINHO },
      ]),
    ],
  })

  return (
    <>
      <PageHero
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'Áreas · Isenção de IR', href: '/#isencao-ir' }, { rotulo: area.tituloCurto }]}
        eyebrow="Aposentados, pensionistas e servidores"
        titulo="Isenção de Imposto de Renda por Doença Grave"
        texto="A sua saúde merece atenção. Os seus direitos também. Conheça o direito à isenção e a possível restituição do imposto pago sobre a sua aposentadoria ou pensão."
        acoes={
          <>
            <WhatsButton origem="ir-topo" mensagem={MENSAGEM} size="large">
              Analisar meu caso
            </WhatsButton>
            <Button href="#doencas" size="large" variant="outlined" endIcon={<Icon name="arrow_downward" />} sx={{ color: cores.marfim, borderColor: alpha(cores.marfim, 0.35) }}>
              Ver as doenças
            </Button>
          </>
        }
      />
      <Abertura />
      <Doencas />
      <FaixaFundo>
        <Box sx={{ display: 'grid', gap: { xs: 4, md: 10 }, gridTemplateColumns: { lg: '1fr 1.2fr' } }}>
          <SectionHeading claro eyebrow="Um ponto importante" title="E se a doença estiver controlada ou em remissão?" />
          <Reveal sx={{ display: 'grid', gap: 2.5, pt: { lg: 6 }, color: alpha(cores.marfim, 0.82) }}>
            <Typography>A ausência de sintomas atuais, o controle da doença ou a remissão não afastam, por si só, o direito à isenção.</Typography>
            <Typography>
              O Superior Tribunal de Justiça, por meio da Súmula 627, estabelece que não é necessária a demonstração da contemporaneidade dos sintomas ou da recidiva da enfermidade para a concessão ou manutenção da isenção.
            </Typography>
            <Typography>Essa situação é especialmente relevante para pessoas que passaram por tratamentos oncológicos.</Typography>
          </Reveal>
        </Box>
        <Box sx={{ mt: { xs: 7, md: 10 } }}>
          <Citacao>Enfrentar uma doença grave já exige dedicação, cuidados e atenção. Conhecer os seus direitos também faz parte desse processo.</Citacao>
        </Box>
      </FaixaFundo>
      <Regras />
      <QuemTemDireito />

      {/* Atuação + documentos */}
      <Secao fundo="escuro">
        <Box sx={{ display: 'grid', gap: { xs: 6, md: 8 }, gridTemplateColumns: { lg: '1.15fr 0.85fr' } }}>
          <Box>
            <SectionHeading claro eyebrow="Como podemos ajudar" title="Como funciona a nossa atuação" />
            <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0, mt: 5, display: 'grid' }}>
              {ATUACAO.map((t, i) => (
                <Reveal key={t.titulo} delay={i}>
                  <Box component="li" sx={{ display: 'flex', alignItems: 'baseline', gap: 3, py: 2.25, borderBottom: `1px solid ${alpha(cores.marfim, 0.1)}` }}>
                    <Typography sx={{ fontFamily: fontes.titulo, fontSize: '1.5rem', color: cores.bronzeClaro, minWidth: 32 }}>{String(i + 1).padStart(2, '0')}</Typography>
                    <Box>
                      <Typography sx={{ fontSize: { xs: '1.02rem', md: '1.12rem' }, fontWeight: 600, color: cores.marfim }}>{t.titulo}</Typography>
                      <Typography sx={{ mt: 0.5, fontSize: '0.93rem', color: alpha(cores.marfim, 0.7) }}>{t.texto}</Typography>
                    </Box>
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
              <WhatsButton origem="ir-documentos" mensagem={MENSAGEM} fullWidth sx={{ mt: 3 }}>
                Enviar meu caso
              </WhatsButton>
            </Box>
          </Reveal>
        </Box>
      </Secao>

      <Secao fundo="branco" id="duvidas">
        <SectionHeading centro eyebrow="Dúvidas" title="Perguntas frequentes sobre a isenção de IR" />
        <Box sx={{ mt: { xs: 5, md: 7 } }}>
          <Faq itens={FAQ_IR} colunas={2} />
        </Box>
      </Secao>
      <CtaFinal
        origem="ir-final"
        mensagem={MENSAGEM}
        eyebrow="Isenção de IR"
        titulo="Informação, segurança jurídica e respeito à sua história"
        texto="O escritório Silvio Santana oferece orientação jurídica individualizada para aposentados, pensionistas e servidores públicos, com atuação administrativa e judicial."
      />
    </>
  )
}

// ---------------- Abertura: o que é + os três pontos centrais ----------------
function Abertura() {
  return (
    <Box component="section" sx={{ bgcolor: cores.marfim }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 4 }, pt: { xs: 7, md: 11 }, pb: { xs: 4, md: 6 } }}>
        <Box sx={{ display: 'grid', gap: { xs: 5, md: 8 }, gridTemplateColumns: { lg: '1.1fr 0.9fr' }, alignItems: 'center' }}>
          <Reveal>
            <Eyebrow>O que é</Eyebrow>
            <Typography sx={{ mt: 2.5, fontFamily: fontes.titulo, fontSize: { xs: '1.55rem', md: '2.1rem' }, lineHeight: 1.3, letterSpacing: '-0.01em' }}>
              Você é aposentado ou pensionista e foi diagnosticado com uma doença grave? A legislação prevê a possibilidade de isenção do Imposto de Renda sobre a aposentadoria ou pensão, além da restituição de valores pagos indevidamente.
            </Typography>
            <Typography sx={{ mt: 3, color: 'text.secondary', maxWidth: 620 }}>
              Muitas pessoas desconhecem esse direito e continuam sofrendo descontos mensais que poderiam ser afastados, comprometendo parte da renda necessária para tratamentos, medicamentos e despesas do dia a dia.
            </Typography>
          </Reveal>
          <Reveal delay={1} sx={{ position: 'relative', pr: { xs: 2, md: 3 }, pb: { xs: 2, md: 3 } }}>
            <Box aria-hidden sx={{ position: 'absolute', top: { xs: 16, md: 24 }, left: { xs: 16, md: 24 }, right: 0, bottom: 0, border: `1px solid ${cores.bronze}` }} />
            <Box
              component="img"
              {...fotoCard('ir-casal', '(min-width: 1200px) 520px, 100vw')}
              alt=""
              loading="lazy"
              sx={{ position: 'relative', display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', filter: 'saturate(.65) sepia(.1)' }}
            />
          </Reveal>
        </Box>
        <Reveal sx={{ mt: { xs: 6, md: 9 }, bgcolor: cores.grafite, color: cores.marfim, p: { xs: 3, md: 4.5 } }}>
            <Eyebrow claro>Conheça seus direitos</Eyebrow>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: 2, display: 'grid', columnGap: 5, gridTemplateColumns: { md: 'repeat(3, 1fr)' } }}>
              {DIREITOS_IR.map((d) => (
                <Box component="li" key={d.titulo} sx={{ display: 'flex', alignItems: 'center', gap: 2.5, py: 2.5, borderBottom: { xs: `1px solid ${alpha(cores.marfim, 0.1)}`, md: 0 }, '&:last-of-type': { borderBottom: 0 } }}>
                  <Box sx={{ flexShrink: 0, display: 'grid', placeItems: 'center', width: 48, height: 48, bgcolor: cores.dourado, color: cores.sobreDourado }}>
                    <Icon name={d.icone} />
                  </Box>
                  <Box>
                    <Typography sx={{ fontFamily: fontes.titulo, fontSize: '1.4rem', lineHeight: 1.2 }}>{d.titulo}</Typography>
                    <Typography sx={{ fontSize: '0.9rem', color: alpha(cores.marfim, 0.7) }}>{d.texto}</Typography>
                  </Box>
                </Box>
              ))}
            </Box>
        </Reveal>
        <Reveal sx={{ mt: { xs: 6, md: 9 }, pt: 4, borderTop: `1px solid ${cores.linha}` }}>
          <Typography variant="eyebrow" component="p" sx={{ color: 'text.secondary' }}>
            Base legal
          </Typography>
          <Typography sx={{ mt: 1.5, maxWidth: 860 }}>
            {area.abertura} A medida contribui para reduzir o impacto financeiro decorrente das condições de saúde e das despesas relacionadas ao tratamento.
          </Typography>
        </Reveal>
      </Box>
    </Box>
  )
}

// ---------------- Doenças: as mais conhecidas em cards + a lista completa ----------------
function Doencas() {
  return (
    <Box component="section" id="doencas" sx={{ bgcolor: cores.marfim }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 4 }, pt: { xs: 7, md: 9 }, pb: { xs: 8, md: 12 } }}>
        <SectionHeading eyebrow="Quais doenças dão direito" title="A lei prevê uma lista de doenças graves" text="Entre as hipóteses legais, estas são as mais conhecidas. Toque na sua para falar com a equipe sobre o seu caso." />
        <Box sx={{ mt: { xs: 4, md: 6 }, display: 'grid', gap: 2, gridTemplateColumns: { sm: '1fr 1fr', lg: 'repeat(3, 1fr)' } }}>
          {DOENCAS_DESTAQUE.map((d, i) => (
            <Reveal key={d.id} delay={i % 3} sx={{ height: '100%' }}>
              <Box
                component="a"
                href={linkWhatsApp(`Fui diagnosticado(a) com ${d.titulo.toLowerCase()} e gostaria de saber se posso ter direito à isenção do Imposto de Renda.`)}
                target="_blank"
                rel="noopener"
                onClick={() => track('generate_lead', { origem: 'card-doenca-ir', doenca: d.id })}
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  bgcolor: '#fff',
                  color: cores.tinta,
                  textDecoration: 'none',
                  border: `1px solid ${cores.linha}`,
                  transition: 'border-color .3s',
                  '&:hover': { borderColor: cores.bronze },
                  '&:hover img': { transform: 'scale(1.04)' },
                }}
              >
                <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                  <Box
                    component="img"
                    {...fotoCard(d.foto, '(min-width: 1200px) 380px, (min-width: 600px) 50vw, 100vw')}
                    alt=""
                    loading="lazy"
                    sx={{ display: 'block', width: '100%', aspectRatio: '4 / 3', objectFit: 'cover', filter: 'saturate(.7) sepia(.08)', transition: 'transform .6s' }}
                  />
                  <Box sx={{ position: 'absolute', left: { xs: 24, md: 28 }, bottom: -24, display: 'grid', placeItems: 'center', width: 48, height: 48, bgcolor: cores.dourado, color: cores.sobreDourado }}>
                    <Icon name={d.icone} />
                  </Box>
                </Box>
                <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', px: { xs: 3, md: 3.5 }, pb: { xs: 3, md: 3.5 }, pt: 2 }}>
                <Typography sx={{ mt: 3, fontFamily: fontes.titulo, fontSize: { xs: '1.45rem', md: '1.6rem' }, lineHeight: 1.15 }}>{d.titulo}</Typography>
                <Typography sx={{ mt: 1, mb: 2.5, fontSize: '0.92rem', lineHeight: 1.6, color: 'text.secondary' }}>{d.texto}</Typography>
                <Box sx={{ mt: 'auto', display: 'inline-flex', alignItems: 'center', gap: 0.75, fontSize: '0.85rem', fontWeight: 700, color: cores.bronzeEscuro }}>
                  Falar sobre o meu caso
                  <Icon name="arrow_forward" sx={{ fontSize: 18 }} />
                </Box>
                </Box>
              </Box>
            </Reveal>
          ))}
        </Box>

        <Reveal sx={{ mt: { xs: 6, md: 8 }, pt: 4, borderTop: `1px solid ${cores.linha}` }}>
          <Typography variant="eyebrow" component="p" sx={{ color: 'text.secondary' }}>
            Outras doenças previstas na lei
          </Typography>
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: 2.5, display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
            {OUTRAS_DOENCAS.map((d) => (
              <Box component="li" key={d} sx={{ px: 2, py: 1, borderRadius: '999px', bgcolor: '#fff', border: `1px solid ${cores.linha}`, fontSize: '0.9rem', fontWeight: 600 }}>
                {d}
              </Box>
            ))}
          </Box>
          <Typography sx={{ mt: 3, fontSize: '0.86rem', color: 'text.secondary', maxWidth: 760 }}>
            Cada situação deve ser analisada individualmente, considerando o diagnóstico, a documentação médica e a natureza dos rendimentos recebidos.
          </Typography>
        </Reveal>
      </Box>
    </Box>
  )
}

// ---------------- Como funciona o direito ----------------
function Regras() {
  return (
    <Secao id="restituicao" fundo="branco">
      <SectionHeading
        centro
        eyebrow="É possível recuperar o IR já pago?"
        title="Sim. Além de afastar os descontos futuros, pode haver restituição."
        text="O beneficiário poderá ter direito à restituição dos valores pagos indevidamente nos últimos cinco anos, observados os prazos legais e a data de início do direito."
      />
      <Box sx={{ mt: { xs: 6, md: 8 }, display: 'grid', columnGap: 5, gridTemplateColumns: { sm: '1fr 1fr', lg: 'repeat(4, 1fr)' } }}>
        {area.pontos.map((p, i) => (
          <Reveal key={p.titulo} delay={i}>
            <Box sx={{ pt: 3.5, pb: 4, borderTop: `1px solid ${cores.linha}` }}>
              <IconeTonal name={p.icone} tamanho={46} />
              <Typography variant="h4" component="h3" sx={{ mt: 2.5 }}>
                {p.titulo}
              </Typography>
              <Typography sx={{ mt: 1, fontSize: '0.93rem', color: 'text.secondary' }}>{p.texto}</Typography>
            </Box>
          </Reveal>
        ))}
      </Box>
      <Typography sx={{ mt: 4, fontSize: '0.82rem', color: 'text.secondary', maxWidth: 760 }}>
        A análise jurídica permite identificar o período passível de restituição e os procedimentos necessários para a recuperação desses valores.
      </Typography>
    </Secao>
  )
}

// ---------------- Quem tem direito + pontos de atenção ----------------
function QuemTemDireito() {
  return (
    <Secao fundo="marfim">
      <SectionHeading eyebrow="Quem tem direito" title="Vale para segurados do INSS e para servidores públicos" />
      <Box sx={{ mt: { xs: 5, md: 7 }, display: 'grid', gap: 2, gridTemplateColumns: { md: '1.2fr 1fr' } }}>
        <Reveal sx={{ p: { xs: 3, md: 4 }, bgcolor: cores.areiaClara }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
            <IconeTonal name="check_circle" tamanho={44} />
            <Typography variant="h4" component="h3">
              A isenção pode beneficiar
            </Typography>
          </Box>
          <ListaCheck itens={area.paraQuem.itens} />
        </Reveal>
        <Reveal delay={1} sx={{ p: { xs: 3, md: 4 }, bgcolor: cores.grafite, color: cores.marfim }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
            <IconeTonal name="info" tamanho={44} escuro />
            <Typography variant="h4" component="h3" sx={{ color: cores.marfim }}>
              Bom saber
            </Typography>
          </Box>
          <ListaCheck
            claro
            itens={[
              'O direito pode ser reconhecido mesmo quando a doença é diagnosticada após a concessão da aposentadoria ou pensão',
              'Não é necessário que a aposentadoria tenha sido concedida por invalidez',
              'A isenção não abrange os rendimentos do trabalho ativo, apenas a aposentadoria, a pensão ou a reforma',
            ]}
          />
        </Reveal>
      </Box>
    </Secao>
  )
}
