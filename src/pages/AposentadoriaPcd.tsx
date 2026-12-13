// Página da Aposentadoria da Pessoa com Deficiência (/areas/aposentadoria-pcd).
// É a antiga landing page do site, com layout próprio: situações com painel de detalhes,
// vídeo de fundo, os dois caminhos da LC 142/2013, vídeo do Silvio e FAQ.

import { useEffect, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ButtonBase from '@mui/material/ButtonBase'
import Collapse from '@mui/material/Collapse'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { Icon, type IconName } from '../components/Icon'
import { Eyebrow, fotoCard, IconeTonal, ListaCheck, Reveal, Secao, SectionHeading, WhatsButton, useNaTela } from '../components/ui'
import { ArtigoCard, CtaFinal, Faq, PageHero, Passos } from '../components/blocos'
import { VideoSilvio } from '../components/VideoSilvio'
import { areaPorSlug } from '../content/areas'
import { artigos } from '../content/artigos'
import { linkWhatsApp, track } from '../lib/analytics'
import { cores, easeEmphasized, easeOut, fontes } from '../theme'
import { ATENDIMENTO_INICIAL, SITE_URL } from '../config'
import { useSeo, ldFaq, ldTrilha, ids, tituloPagina } from '../lib/seo'

const CAMINHO = '/areas/aposentadoria-pcd'

// Situações (cards) e o texto do painel de cada uma. Precisa da validação do Dr. Silvio.
const SITUACOES: { id: string; icone: IconName; foto: string; titulo: string; resumo: string; condicao: string; detalhe: string }[] = [
  {
    id: 'coluna',
    icone: 'accessibility_new',
    foto: 'coluna',
    titulo: 'Coluna e ossos',
    resumo: 'Hérnia de disco, artrose, problemas nos joelhos ou quadris, dores e limitações que acompanham você há anos.',
    condicao: 'problema na coluna ou nos ossos',
    detalhe:
      'Problemas como hérnia de disco ou artrose, por si só, não garantem o direito. O que se avalia é se a condição é de longo prazo e se gera limitações reais no trabalho e no dia a dia, como dor ao fazer esforço, dificuldade para ficar muito tempo sentado ou em pé.',
  },
  {
    id: 'visao',
    icone: 'visibility',
    foto: 'visao',
    titulo: 'Visão',
    resumo: 'Baixa visão, perda parcial da visão, visão monocular ou cegueira.',
    condicao: 'uma condição de visão',
    detalhe:
      'A visão monocular é reconhecida por lei como deficiência visual. Baixa visão e perda parcial da visão também podem ser relevantes. O grau da deficiência é definido em avaliação médica e social do INSS.',
  },
  {
    id: 'audicao',
    icone: 'hearing',
    foto: 'audicao',
    titulo: 'Audição',
    resumo: 'Perda auditiva, surdez ou dificuldade importante para se comunicar.',
    condicao: 'perda auditiva',
    detalhe:
      'A perda auditiva de longo prazo pode ser considerada quando cria barreiras no trabalho e na comunicação do dia a dia. O grau da deficiência é definido em avaliação médica e social do INSS.',
  },
  {
    id: 'mobilidade',
    icone: 'accessible_forward',
    foto: 'mobilidade',
    titulo: 'Mobilidade',
    resumo: 'Dificuldade para andar ou ficar em pé, perda de força, uso de prótese, órtese ou outros aparelhos.',
    condicao: 'dificuldade de mobilidade',
    detalhe:
      'Dificuldade para andar, ficar em pé ou fazer força, e o uso de prótese, órtese ou outros aparelhos, podem ser considerados quando a limitação é de longo prazo e afeta o trabalho.',
  },
  {
    id: 'acidente',
    icone: 'personal_injury',
    foto: 'acidente',
    titulo: 'Sequelas de acidente',
    resumo: 'Fraturas que deixaram sequelas, amputações ou limitação de movimentos depois de um acidente.',
    condicao: 'sequelas de um acidente',
    detalhe:
      'Sequelas que causam limitações de longo prazo podem ser consideradas. É preciso analisar quando o acidente aconteceu, quais limitações ficaram e o seu tempo de contribuição.',
  },
  {
    id: 'mental',
    icone: 'psychology',
    foto: 'mental',
    titulo: 'Intelectual, mental ou psicossocial',
    resumo: 'Condições de longo prazo que afetam sua forma de trabalhar, aprender ou se relacionar.',
    condicao: 'uma condição intelectual, mental ou psicossocial',
    detalhe:
      'Condições intelectuais, mentais ou psicossociais de longo prazo também entram na avaliação, que considera as barreiras enfrentadas no trabalho, no aprendizado e nas relações do dia a dia.',
  },
]

const FAQ_PCD = [
  {
    pergunta: 'Tenho problema na coluna. Posso me aposentar como pessoa com deficiência?',
    resposta:
      'Depende. Problemas como hérnia de disco ou artrose, por si só, não garantem o direito. O que se avalia é se a condição é de longo prazo e se gera limitações reais no trabalho e no dia a dia. Por isso, é importante analisar o seu caso.',
  },
  {
    pergunta: 'Tenho visão monocular. Tenho direito à aposentadoria da pessoa com deficiência?',
    resposta:
      'A visão monocular é reconhecida por lei como deficiência visual. Isso pode ser relevante para a sua aposentadoria, mas o direito e o grau da deficiência dependem de avaliação e do seu histórico de contribuições.',
  },
  {
    pergunta: 'Nunca tive laudo dizendo que sou PcD. Mesmo assim posso ter direito?',
    resposta:
      'Sim, é possível. Muitas pessoas nunca tiveram esse reconhecimento formal. O INSS faz uma avaliação médica e social própria, e documentos como exames, receitas e relatórios médicos ajudam a comprovar a sua condição.',
  },
  {
    pergunta: 'Tive a deficiência só em parte da minha vida profissional. Isso conta?',
    resposta:
      'Pode contar. A lei permite considerar os períodos trabalhados com e sem deficiência, com regras de ajuste do tempo. Cada situação precisa ser calculada individualmente.',
  },
  {
    pergunta: 'Preciso parar de trabalhar para me aposentar como PcD?',
    resposta: 'Não. Diferente da aposentadoria por incapacidade, a aposentadoria da pessoa com deficiência não exige que você esteja incapaz de trabalhar.',
  },
  {
    pergunta: 'Fiquei com sequelas de um acidente. Posso me aposentar como PcD?',
    resposta:
      'Sequelas que causam limitações de longo prazo podem ser consideradas. É preciso analisar quando o acidente aconteceu, quais limitações ficaram e o seu tempo de contribuição.',
  },
  {
    pergunta: 'Quanto tempo preciso ter trabalhado?',
    resposta:
      'Depende do grau da deficiência e do caminho escolhido: por tempo de contribuição (de 20 a 33 anos) ou por idade (60 anos para homens e 55 para mulheres, com 15 anos de contribuição). Veja os dois caminhos acima.',
  },
  {
    pergunta: 'Como funciona o atendimento inicial?',
    resposta: ATENDIMENTO_INICIAL,
  },
]

const MENSAGEM = 'Gostaria de saber se posso ter direito à aposentadoria da pessoa com deficiência.'

export function AposentadoriaPcd() {
  useSeo({
    titulo: tituloPagina(areaPorSlug('aposentadoria-pcd')!.tituloSeo),
    descricao: areaPorSlug('aposentadoria-pcd')!.descricaoSeo,
    caminho: CAMINHO,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Aposentadoria da Pessoa com Deficiência',
        serviceType: 'Aposentadoria da pessoa com deficiência (Lei Complementar 142/2013)',
        provider: { '@id': ids.escritorio },
        areaServed: { '@type': 'Country', name: 'Brasil' },
        url: SITE_URL + CAMINHO,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: 'Dr. Silvio Santana explica a aposentadoria da pessoa com deficiência',
        description:
          'Em pouco mais de um minuto, o advogado previdenciário Silvio Santana explica quem pode ter direito à aposentadoria da pessoa com deficiência (PcD) e por que vale a pena analisar cada caso.',
        thumbnailUrl: `${SITE_URL}/videos/apresentacao-capa.jpg`,
        contentUrl: `${SITE_URL}/videos/apresentacao.mp4`,
        uploadDate: '2026-09-29',
        duration: 'PT1M31S',
        inLanguage: 'pt-BR',
        author: { '@id': ids.silvio },
      },
      ldFaq(FAQ_PCD),
      ldTrilha([
        { nome: 'Início', caminho: '/' },
        { nome: 'INSS', caminho: '/#areas' },
        { nome: 'Aposentadoria PcD', caminho: CAMINHO },
      ]),
    ],
  })

  return (
    <>
      <PageHero
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'Áreas · INSS', href: '/#areas' }, { rotulo: 'Aposentadoria PcD' }]}
        eyebrow="Área de destaque · INSS"
        titulo="Aposentadoria da Pessoa com Deficiência"
        texto="Você trabalha ou já trabalhou convivendo com uma limitação física, visual, auditiva ou outra condição de saúde? Isso pode fazer diferença na sua aposentadoria, mesmo que você nunca tenha se considerado uma pessoa com deficiência."
        icone="accessible_forward"
        acoes={
          <>
            <WhatsButton origem="pcd-topo" mensagem={MENSAGEM} size="large">
              Analisar meu caso
            </WhatsButton>
            <Button
              href="#situacoes"
              size="large"
              variant="outlined"
              endIcon={<Icon name="arrow_downward" />}
              sx={{ color: cores.marfim, borderColor: alpha(cores.marfim, 0.35) }}
            >
              Ver situações
            </Button>
          </>
        }
      />
      <Situacoes />
      <PontoImportante />
      <Regras />
      <Secao fundo="branco" py={{ xs: 9, md: 12 }}>
        <Box sx={{ display: 'grid', gap: { xs: 6, md: 10 }, gridTemplateColumns: { md: '1.1fr auto' }, alignItems: 'center' }}>
          <Box>
            <SectionHeading
              eyebrow="Em vídeo"
              title="Dr. Silvio Santana explica a aposentadoria da pessoa com deficiência"
              text="Em pouco mais de um minuto, entenda quem pode ter direito e por que vale a pena analisar o seu caso."
            />
            <Reveal sx={{ mt: 5, p: 3.5, borderRadius: 7, bgcolor: cores.areiaClara }}>
              <Typography variant="h4" component="h3">
                O que você pode contar na conversa
              </Typography>
              <Box sx={{ mt: 2.5 }}>
                <ListaCheck
                  itens={[
                    'Qual é a sua condição e há quanto tempo convive com ela',
                    'Como você trabalha ou trabalhou (carteira, autônomo, servidor)',
                    'Há quanto tempo, mais ou menos, contribui para o INSS',
                    'Se tem exames, laudos ou relatórios médicos',
                  ]}
                />
              </Box>
              <WhatsButton origem="pcd-video" mensagem={MENSAGEM} tom="verde" sx={{ mt: 3 }}>
                Conversar no WhatsApp
              </WhatsButton>
            </Reveal>
          </Box>
          <VideoSilvio />
        </Box>
      </Secao>
      <Secao fundo="marfim">
        <SectionHeading centro eyebrow="Passo a passo" title="Como funciona o atendimento" />
        <Box sx={{ mt: { xs: 6, md: 9 } }}>
          <Passos />
        </Box>
      </Secao>
      <Secao fundo="branco" id="duvidas">
        <SectionHeading centro eyebrow="Dúvidas" title="Perguntas frequentes" />
        <Box sx={{ mt: { xs: 5, md: 7 } }}>
          <Faq itens={FAQ_PCD} colunas={2} />
        </Box>
      </Secao>
      <Secao fundo="marfim">
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 3 }}>
          <SectionHeading eyebrow="Artigos" title="Entenda os seus direitos no INSS" />
          <Button href="/artigos" variant="outlined" color="inherit" endIcon={<Icon name="arrow_forward" />}>
            Todos os artigos
          </Button>
        </Box>
        <Box sx={{ mt: 5, display: 'grid', gap: 2, gridTemplateColumns: { md: 'repeat(3, 1fr)' } }}>
          {artigos
            .filter((a) => a.area === 'aposentadoria-pcd' || a.area === 'beneficio-por-incapacidade')
            .slice(0, 3)
            .map((a, i) => (
              <ArtigoCard key={a.slug} artigo={a} delay={i} />
            ))}
        </Box>
      </Secao>
      <CtaFinal
        origem="pcd-final"
        mensagem={MENSAGEM}
        titulo="Você tem uma limitação. Nós queremos entender a sua história."
        texto="Você pode ter passado anos trabalhando com uma limitação que trouxe dificuldades para a sua vida profissional. Essa história pode ser importante para a sua aposentadoria. Conte o que aconteceu e analisaremos quais possibilidades existem para o seu caso."
      />
    </>
  )
}

// ---------------- Situações: carrossel + painel de detalhes ----------------
function Situacoes() {
  const [aberta, setAberta] = useState<string | null>(null)
  const trilho = useRef<HTMLUListElement>(null)
  const painel = useRef<HTMLDivElement>(null)
  const [limites, setLimites] = useState({ inicio: true, fim: false })
  const atual = SITUACOES.find((s) => s.id === aberta)

  const atualizarSetas = () => {
    const el = trilho.current
    if (!el) return
    setLimites({ inicio: el.scrollLeft <= 4, fim: el.scrollLeft >= el.scrollWidth - el.clientWidth - 4 })
  }
  useEffect(atualizarSetas, [])

  const mover = (dir: number) => {
    const el = trilho.current
    const item = el?.firstElementChild as HTMLElement | null
    if (el && item) el.scrollBy({ left: (item.offsetWidth + 16) * dir, behavior: 'smooth' })
  }

  const escolher = (id: string) => {
    const nova = aberta === id ? null : id
    setAberta(nova)
    if (nova) {
      track('select_content', { content_type: 'condicao', item_id: nova })
      window.setTimeout(() => painel.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 380)
    }
  }

  return (
    <Box component="section" id="situacoes" sx={{ bgcolor: cores.marfim, position: 'relative' }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 4 }, pt: { xs: 7, md: 11 }, pb: { xs: 8, md: 12 } }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 3 }}>
          <SectionHeading eyebrow="Identificação" title="Você se reconhece em alguma dessas situações?" text="Toque na sua situação para entender como ela pode ser avaliada." />
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            {[-1, 1].map((d) => (
              <IconButton
                key={d}
                aria-label={d < 0 ? 'Situação anterior' : 'Próxima situação'}
                disabled={d < 0 ? limites.inicio : limites.fim}
                onClick={() => mover(d)}
                sx={{ width: 48, height: 48, border: `1px solid ${alpha(cores.tinta, 0.15)}`, bgcolor: '#fff' }}
              >
                <Icon name={d < 0 ? 'arrow_back' : 'arrow_forward'} />
              </IconButton>
            ))}
          </Box>
        </Box>

        <Box
          component="ul"
          ref={trilho}
          onScroll={atualizarSetas}
          aria-label="Situações"
          sx={{
            listStyle: 'none',
            m: 0,
            mt: { xs: 4, md: 6 },
            mx: { xs: -2.5, md: -4 },
            px: { xs: 2.5, md: 4 },
            py: 1,
            display: 'flex',
            gap: 2,
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            scrollPaddingInline: { xs: '20px', md: '32px' },
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {SITUACOES.map((s) => {
            const ativa = aberta === s.id
            return (
              <Box component="li" key={s.id} sx={{ flex: { xs: '0 0 72vw', sm: '0 0 300px' }, scrollSnapAlign: 'start' }}>
                <ButtonBase
                  aria-expanded={ativa}
                  aria-controls="painel-situacao"
                  onClick={() => escolher(s.id)}
                  sx={{
                    position: 'relative',
                    isolation: 'isolate',
                    overflow: 'hidden',
                    width: '100%',
                    height: { xs: 300, md: 380 },
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-end',
                    textAlign: 'left',
                    p: { xs: 2.5, md: 3.5 },
                    borderRadius: 7,
                    color: cores.marfim,
                    outline: ativa ? `2px solid ${cores.bronze}` : 'none',
                    outlineOffset: 3,
                  }}
                >
                  <Box
                    component="img"
                    {...fotoCard(s.foto, "(min-width: 600px) 300px, 72vw")}
                    alt=""
                    loading="lazy"
                    sx={{ position: 'absolute', inset: 0, zIndex: -2, width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(.65) sepia(.12)', transform: 'scale(1.02)', transition: `transform 1.2s ${easeOut}` }}
                  />
                  <Box sx={{ position: 'absolute', inset: 0, zIndex: -1, background: `linear-gradient(180deg, ${alpha(cores.tinta, 0.15)} 0%, ${alpha(cores.tinta, 0.7)} 45%, ${alpha(cores.tinta, 0.95)} 100%)` }} />
                  <Box sx={{ mb: 'auto', display: 'grid', placeItems: 'center', width: 48, height: 48, background: cores.dourado, color: cores.sobreDourado }}>
                    <Icon name={s.icone} />
                  </Box>
                  <Typography sx={{ fontFamily: fontes.titulo, fontSize: { xs: '1.45rem', md: '1.7rem' }, lineHeight: 1.15 }}>{s.titulo}</Typography>
                  <Typography sx={{ mt: 1, fontSize: { xs: '0.84rem', md: '0.92rem' }, lineHeight: 1.55, color: alpha(cores.marfim, 0.82) }}>{s.resumo}</Typography>
                  <Box sx={{ mt: 2, display: 'inline-flex', alignItems: 'center', gap: 0.75, fontSize: '0.85rem', fontWeight: 700, color: cores.bronzeClaro }}>
                    {ativa ? 'Fechar detalhes' : 'Ver se posso ter direito'}
                    <Icon name={ativa ? 'keyboard_arrow_down' : 'arrow_forward'} sx={{ fontSize: 18 }} />
                  </Box>
                </ButtonBase>
              </Box>
            )
          })}
        </Box>

        <Collapse in={Boolean(atual)} timeout={500} easing={easeEmphasized} id="painel-situacao" ref={painel}>
          {atual && (
            <Box
              key={atual.id}
              aria-live="polite"
              sx={{
                mt: 3,
                display: 'grid',
                gridTemplateColumns: { md: '2fr 3fr' },
                overflow: 'hidden',
                borderRadius: 7,
                bgcolor: cores.grafite,
                color: cores.marfim,
                animation: `${'fadeUp'} .5s ${easeOut}`,
                '@keyframes fadeUp': { from: { opacity: 0, transform: 'translateY(12px)' } },
              }}
            >
              <Box component="img" {...fotoCard(atual.foto, "(min-width: 900px) 480px, 100vw")} alt="" sx={{ width: '100%', height: { xs: 200, md: '100%' }, objectFit: 'cover', filter: 'saturate(.7) sepia(.1)' }} />
              <Box sx={{ p: { xs: 3, md: 5 } }}>
                <Eyebrow claro>Sobre a sua situação</Eyebrow>
                <Typography variant="h3" component="h3" sx={{ mt: 1.5, color: cores.marfim }}>
                  {atual.titulo}
                </Typography>
                <Typography sx={{ mt: 2, color: alpha(cores.marfim, 0.8) }}>{atual.detalhe}</Typography>
                <Typography variant="eyebrow" component="p" sx={{ mt: 3.5, color: cores.bronzeClaro }}>
                  O que é analisado no seu caso
                </Typography>
                <Box sx={{ mt: 2, display: 'grid', gridTemplateColumns: { sm: '1fr 1fr' }, gap: 1.5 }}>
                  <ListaCheck claro itens={['Há quanto tempo a condição existe', 'Como ela afeta o seu trabalho e o dia a dia']} />
                  <ListaCheck claro itens={['O seu histórico de contribuições ao INSS', 'Exames, laudos e relatórios que você tiver']} />
                </Box>
                <Box sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2 }}>
                  <Button
                    component="a"
                    variant="contained"
                    href={linkWhatsApp(`Convivo com ${atual.condicao} e gostaria de saber se posso ter direito à aposentadoria da pessoa com deficiência.`)}
                    target="_blank"
                    rel="noopener"
                    onClick={() => track('generate_lead', { origem: 'painel-condicao', condicao: atual.id })}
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

// ---------------- Um ponto importante (vídeo de fundo) ----------------
function PontoImportante() {
  const video = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = video.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.pause()
      return
    }
    const obs = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()))
    obs.observe(v)
    return () => obs.disconnect()
  }, [])

  return (
    <Box component="section" sx={{ position: 'relative', isolation: 'isolate', overflow: 'hidden', bgcolor: cores.tinta, color: cores.marfim }}>
      <Box
        component="video"
        ref={video}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/images/fundo-justica-1600.webp"
        aria-hidden
        sx={{ position: 'absolute', inset: 0, zIndex: -2, width: '100%', height: '100%', objectFit: 'cover' }}
      >
        <source src="/videos/entenda.mp4" type="video/mp4" />
      </Box>
      <Box sx={{ position: 'absolute', inset: 0, zIndex: -1, background: `linear-gradient(90deg, ${alpha(cores.tinta, 0.94)} 0%, ${alpha(cores.tinta, 0.8)} 55%, ${alpha(cores.tinta, 0.72)} 100%)` }} />
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 4 }, py: { xs: 9, md: 14 } }}>
        <Box sx={{ display: 'grid', gap: { xs: 4, md: 10 }, gridTemplateColumns: { lg: '1fr 1.2fr' } }}>
          <SectionHeading claro eyebrow="Um ponto importante" title="Nunca se considerou uma pessoa com deficiência? Isso é mais comum do que parece." />
          <Reveal sx={{ display: 'grid', gap: 2.5, pt: { lg: 6 }, color: alpha(cores.marfim, 0.82) }}>
            <Typography>
              Muitas pessoas passam anos trabalhando com uma limitação e nunca pensam em si mesmas como "PcD". Às vezes porque a condição veio aos poucos. Às vezes porque simplesmente se acostumaram a conviver com ela.
            </Typography>
            <Typography>
              Para a Previdência, o que importa não é apenas ter um diagnóstico. O que se avalia é se a sua condição é de longo prazo e se ela cria barreiras no trabalho e no dia a dia, como dificuldade para se locomover, enxergar, ouvir, fazer esforço ou se comunicar.
            </Typography>
            <Typography>Por isso, cada caso precisa ser analisado com cuidado. Uma mesma condição pode ter peso diferente na vida de duas pessoas.</Typography>
          </Reveal>
        </Box>
        <Reveal sx={{ mt: { xs: 7, md: 10 }, mx: 'auto', maxWidth: 860, py: { xs: 5, md: 7 }, borderBlock: `1px solid ${alpha(cores.bronze, 0.4)}`, textAlign: 'center' }}>
          <Box aria-hidden sx={{ fontFamily: fontes.titulo, fontSize: { xs: '4.5rem', md: '5.5rem' }, lineHeight: 1, height: { xs: '2.6rem', md: '3.2rem' }, color: cores.bronzeClaro }}>&ldquo;</Box>
          <Typography component="blockquote" sx={{ m: 0, mt: 1, fontFamily: fontes.titulo, fontStyle: 'italic', fontSize: { xs: '1.5rem', md: '2.1rem' }, lineHeight: 1.3 }}>
            Você não precisa saber se tem direito. Precisa apenas contar a sua história. A análise é com a gente.
          </Typography>
        </Reveal>
      </Box>
    </Box>
  )
}

// ---------------- As regras: dois caminhos ----------------
function Regras() {
  const [ref, ativo] = useNaTela<HTMLDivElement>()
  const aparecer = (atraso: number) => ({
    opacity: ativo ? 1 : 0,
    transform: ativo ? 'none' : 'translateY(18px)',
    transition: `opacity .6s ${easeOut} ${atraso}s, transform .6s ${easeOut} ${atraso}s`,
    'html:not(.js) &': { opacity: 1, transform: 'none' },
  })
  const graus = [
    ['Grave', 25, 20],
    ['Moderada', 29, 24],
    ['Leve', 33, 28],
  ] as const

  return (
    <Secao id="regras" fundo="marfim">
      <SectionHeading
        centro
        eyebrow="As regras"
        title="Como funciona a aposentadoria da pessoa com deficiência"
        text="A Lei Complementar 142/2013 prevê regras diferenciadas, com menos tempo de contribuição ou menos idade. Existem dois caminhos:"
      />
      <Box ref={ref} sx={{ mt: { xs: 6, md: 8 }, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Box sx={{ ...aparecer(0), display: 'inline-flex', alignItems: 'center', gap: 1.25, py: 0.9, pl: 0.9, pr: 2.25, bgcolor: cores.grafite, color: cores.marfim, fontWeight: 600, fontSize: { xs: '0.85rem', md: '0.95rem' } }}>
          <Box sx={{ display: 'grid', placeItems: 'center', width: 36, height: 36, background: cores.dourado, color: cores.sobreDourado }}>
            <Icon name="person" sx={{ fontSize: 20 }} />
          </Box>
          Você trabalhou convivendo com uma deficiência
        </Box>
        <Box component="svg" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden sx={{ display: { xs: 'none', md: 'block' }, width: '100%', height: 56, overflow: 'visible' }}>
          {['M200 0 V24 Q200 30 194 30 H106 Q100 30 100 36 V60', 'M200 0 V24 Q200 30 206 30 H294 Q300 30 300 36 V60'].map((d) => (
            <path
              key={d}
              d={d}
              fill="none"
              stroke={cores.bronze}
              strokeWidth={2}
              vectorEffect="non-scaling-stroke"
              style={{ strokeDasharray: 400, strokeDashoffset: ativo ? 0 : 400, transition: `stroke-dashoffset 1s ${easeOut} .35s` }}
            />
          ))}
        </Box>
        <Box sx={{ mt: { xs: 2, md: 0 }, width: '100%', display: 'grid', gap: 2, gridTemplateColumns: { md: '1fr 1fr' } }}>
          <Box sx={{ ...aparecer(1), p: { xs: 3, md: 4 }, borderRadius: 7, bgcolor: '#fff' }}>
            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
              <IconeTonal name="timeline" tamanho={44} />
              <Box>
                <Typography variant="eyebrow" component="p" sx={{ color: cores.bronzeEscuro }}>
                  Caminho A
                </Typography>
                <Typography variant="h3" component="h3">
                  Por tempo de contribuição
                </Typography>
              </Box>
            </Box>
            <Typography sx={{ mt: 2, fontSize: '0.9rem', color: 'text.secondary' }}>Depende do grau da deficiência, definido em avaliação médica e social do INSS.</Typography>
            <Box sx={{ mt: 2.5, display: 'grid', gap: 1 }}>
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 72px 72px', px: 2, fontSize: '0.72rem', fontWeight: 700, color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                <span>Grau</span>
                <Box component="span" sx={{ textAlign: 'center' }}>Homens</Box>
                <Box component="span" sx={{ textAlign: 'center' }}>Mulheres</Box>
              </Box>
              {graus.map(([g, h, m], i) => (
                <Box key={g} sx={{ ...aparecer(1.3 + i * 0.15), display: 'grid', gridTemplateColumns: '1fr 72px 72px', alignItems: 'center', px: 2, py: 1.25, borderRadius: 4, bgcolor: cores.areiaClara }}>
                  <Typography sx={{ fontWeight: 600 }}>{g}</Typography>
                  <Typography sx={{ textAlign: 'center', fontFamily: fontes.titulo, fontSize: '1.7rem', lineHeight: 1 }}>{h}</Typography>
                  <Typography sx={{ textAlign: 'center', fontFamily: fontes.titulo, fontSize: '1.7rem', lineHeight: 1 }}>{m}</Typography>
                </Box>
              ))}
            </Box>
            <Typography sx={{ mt: 2, fontSize: '0.82rem', color: 'text.secondary' }}>anos de contribuição</Typography>
          </Box>

          <Box sx={{ ...aparecer(1.15), p: { xs: 3, md: 4 }, borderRadius: 7, bgcolor: cores.grafite, color: cores.marfim, display: 'flex', flexDirection: 'column' }}>
            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
              <IconeTonal name="calendar_month" tamanho={44} escuro />
              <Box>
                <Typography variant="eyebrow" component="p" sx={{ color: cores.bronzeClaro }}>
                  Caminho B
                </Typography>
                <Typography variant="h3" component="h3" sx={{ color: cores.marfim }}>
                  Por idade
                </Typography>
              </Box>
            </Box>
            <Typography sx={{ mt: 2, fontSize: '0.9rem', color: alpha(cores.marfim, 0.7) }}>Qualquer que seja o grau da deficiência.</Typography>
            <Box sx={{ mt: 2.5, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
              {[
                ['60', 'anos · homens'],
                ['55', 'anos · mulheres'],
              ].map(([n, t], i) => (
                <Box key={n} sx={{ ...aparecer(1.5 + i * 0.15), p: 2.5, borderRadius: 4, bgcolor: alpha(cores.marfim, 0.06) }}>
                  <Typography sx={{ fontFamily: fontes.titulo, fontSize: { xs: '2.8rem', md: '3.4rem' }, lineHeight: 1, color: cores.bronzeClaro }}>{n}</Typography>
                  <Typography sx={{ mt: 0.75, fontSize: '0.8rem', color: alpha(cores.marfim, 0.7) }}>{t}</Typography>
                </Box>
              ))}
            </Box>
            <Typography sx={{ mt: 'auto', pt: 2.5, fontSize: '0.88rem', color: alpha(cores.marfim, 0.8) }}>
              + pelo menos <b>15 anos</b> de contribuição como pessoa com deficiência
            </Typography>
          </Box>
        </Box>
      </Box>
      <Typography sx={{ mt: 5, mx: 'auto', maxWidth: 760, textAlign: 'center', fontSize: '0.86rem', color: 'text.secondary' }}>
        Regras gerais da Lei Complementar 142/2013. O direito e o valor do benefício dependem do seu histórico de contribuições, do período em que a condição existiu e da avaliação do INSS.
      </Typography>
    </Secao>
  )
}
