// Página inicial do escritório: apresentação, áreas de atuação (INSS e Servidor Público),
// princípios, vídeo, sobre o Silvio, atendimento, artigos, dúvidas e chamada final.
// Linguagem institucional: cantos retos, linhas finas, sem efeitos ao passar o mouse.

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ButtonBase from '@mui/material/ButtonBase'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { alpha, keyframes } from '@mui/material/styles'
import { Icon, type IconName } from '../components/Icon'
import { Eyebrow, fotoCard, IconeTonal, ListaCheck, Reveal, Secao, SectionHeading, WhatsButton } from '../components/ui'
import { AreaCard, ArtigoCard, Citacao, CtaFinal, FaixaFundo, Faq, LinkSeta, Passos } from '../components/blocos'
import { VideoSilvio } from '../components/VideoSilvio'
import { DIREITOS_IR } from './IsencaoIr'
import { areaPorSlug, areasDoGrupo, caminhoArea, GRUPOS } from '../content/areas'
import { artigos } from '../content/artigos'
import { cores, easeOut, fontes } from '../theme'
import { ATENDIMENTO_INICIAL, OAB } from '../config'
import { useSeo, ldEscritorio, ldFaq, tituloPagina } from '../lib/seo'

const FAQ_HOME = [
  {
    pergunta: 'Como funciona o atendimento inicial?',
    resposta: ATENDIMENTO_INICIAL,
  },
  {
    pergunta: 'Vocês atendem fora de São Paulo?',
    resposta:
      'Sim. O atendimento é online para todo o Brasil, com reuniões por vídeo e envio de documentos pelo celular. Para quem está em São Paulo/SP, também há atendimento presencial.',
  },
  {
    pergunta: 'Preciso ter todos os documentos para começar?',
    resposta: 'Não. Comece contando a sua situação. A equipe orienta sobre quais documentos são necessários e como obtê-los, inclusive pelo Meu INSS.',
  },
  {
    pergunta: 'O INSS negou meu pedido. Ainda é possível fazer alguma coisa?',
    resposta:
      'Em muitos casos, sim. É possível apresentar recurso administrativo ou ingressar com ação judicial. O primeiro passo é entender o motivo da negativa e o que faltou comprovar.',
  },
  {
    pergunta: 'Vocês atendem servidores federais, estaduais e municipais?',
    resposta:
      'Sim. Como cada ente tem as suas próprias regras de previdência e o seu próprio estatuto, a análise sempre começa pela legislação que se aplica ao seu cargo.',
  },
  {
    pergunta: 'Como funcionam os honorários?',
    resposta:
      'Os honorários são combinados de forma transparente e formalizados em contrato escrito, depois que você entende o seu caso e decide seguir.',
  },
]

const surgir = keyframes`from { opacity: 0; transform: translateY(16px) }`

export function Home() {
  useSeo({
    titulo: tituloPagina('Advogado Previdenciário e do Servidor em SP'),
    descricao:
      'Advogado previdenciário em São Paulo e online: aposentadorias, aposentadoria PcD, auxílio-doença, auxílio-acidente, BPC/LOAS, servidor público e isenção de IR por doença grave.',
    caminho: '/',
    jsonLd: [ldEscritorio(), ldFaq(FAQ_HOME)],
  })

  return (
    <>
      <Hero />
      <Areas />
      <Servidor />
      <IsencaoIrHome />
      <Principios />
      <PontoImportante />
      <Sobre />
      <Destaque />
      <Secao id="como-funciona" fundo="branco">
        <Box sx={{ display: 'grid', gap: { xs: 3, md: 8 }, gridTemplateColumns: { md: '1fr 1fr' }, alignItems: 'end', mb: { xs: 6, md: 9 } }}>
          <SectionHeading eyebrow="Atendimento" title="Um processo claro, do primeiro contato à decisão" />
          <Reveal>
            <Typography sx={{ color: 'text.secondary', maxWidth: 480 }}>
              Não é preciso ter todos os documentos para começar. A equipe orienta o que for necessário em cada etapa.
            </Typography>
          </Reveal>
        </Box>
        <Passos />
      </Secao>
      <Secao id="blog" fundo="marfim">
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 3, mb: { xs: 5, md: 7 } }}>
          <SectionHeading eyebrow="Blog" title="Publicações" />
          <Button href="/artigos" variant="tonal" endIcon={<Icon name="east" />}>
            Ver o blog
          </Button>
        </Box>
        <Box sx={{ display: 'grid', columnGap: 5, gridTemplateColumns: { md: 'repeat(3, 1fr)' } }}>
          {artigos.slice(0, 3).map((a, i) => (
            <ArtigoCard key={a.slug} artigo={a} delay={i} />
          ))}
        </Box>
      </Secao>
      <Secao fundo="branco" id="duvidas">
        <Box sx={{ display: 'grid', gap: { xs: 5, md: 10 }, gridTemplateColumns: { md: '0.8fr 1.2fr' } }}>
          <Box>
            <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" text="Não encontrou a sua dúvida? Pergunte diretamente à equipe." />
            <Reveal sx={{ mt: 4 }}>
              <WhatsButton origem="faq-home" variant="tonal" color="inherit">
                Perguntar no WhatsApp
              </WhatsButton>
            </Reveal>
          </Box>
          <Faq itens={FAQ_HOME} />
        </Box>
      </Secao>
      <CtaFinal id="contato" origem="cta-final-home" />
    </>
  )
}

// ---------------- Topo ----------------
function Hero() {
  const credenciais: { icone: IconName; forte: string; texto: string }[] = [
    { icone: 'verified', forte: OAB, texto: 'Inscrição na Ordem dos Advogados' },
    { icone: 'workspace_premium', forte: '6 anos', texto: 'de atuação em Direito Previdenciário' },
    { icone: 'public', forte: 'Online', texto: 'atendimento em todo o Brasil' },
    { icone: 'location_on', forte: 'São Paulo/SP', texto: 'atendimento presencial' },
  ]
  return (
    <Box component="section" id="inicio" sx={{ position: 'relative', overflow: 'hidden', bgcolor: cores.grafite, color: cores.marfim }}>
      <Container maxWidth="lg" sx={{ position: 'relative', px: { xs: 2.5, md: 4 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { lg: '1.25fr 1fr' },
            alignItems: 'center',
            gap: { xs: 2, lg: 4 },
            minHeight: { lg: 'min(78svh, 680px)' },
            pt: { xs: 9, md: 12, lg: 14 },
          }}
        >
          <Box sx={{ position: 'relative', zIndex: 1, pb: { xs: 6, lg: 8 }, textAlign: { xs: 'center', sm: 'left' }, '& > *': { animation: `${surgir} 1.1s ${easeOut} both` } }}>
            <Box sx={{ animationDelay: '.1s !important' }}>
              {/* No celular, rótulo curto para caber numa linha */}
              <Eyebrow claro centro="celular">
                Advocacia Previdenciária<Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}> · INSS e Servidor Público</Box>
              </Eyebrow>
            </Box>
            <Typography variant="display" component="h1" sx={{ mt: { xs: 2.5, md: 3 }, color: cores.marfim, maxWidth: 700, fontSize: { xs: '2.55rem', sm: 'clamp(2.3rem, 4.8vw, 4.2rem)' }, lineHeight: { xs: 1.06 }, animationDelay: '.2s !important' }}>
              Seus direitos previdenciários, conduzidos com{' '}
              <Box component="em" sx={{ fontStyle: 'italic', color: cores.bronzeClaro }}>
                estratégia
              </Box>{' '}
              e cuidado.
            </Typography>
            <Typography sx={{ mt: 3, maxWidth: 540, mx: { xs: 'auto', sm: 0 }, fontSize: { xs: '1rem', md: '1.06rem' }, color: alpha(cores.marfim, 0.7), animationDelay: '.32s !important' }}>
              Aposentadorias, benefícios do INSS e defesa do servidor público, com análise individual do seu histórico e orientação clara em cada etapa.
            </Typography>
            <Box sx={{ mt: { xs: 4, md: 5 }, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, flexWrap: 'wrap', gap: { xs: 1.25, sm: 1.5 }, animationDelay: '.44s !important', '& > a': { width: { xs: '100%', sm: 'auto' } } }}>
              <WhatsButton origem="hero" size="large">
                Analisar meu caso
              </WhatsButton>
              <Button href="#areas" size="large" variant="outlined" endIcon={<Icon name="arrow_downward" />} sx={{ color: cores.marfim, borderColor: alpha(cores.marfim, 0.35) }}>
                Áreas de atuação
              </Button>
            </Box>
          </Box>

          {/* Foto com halo suave */}
          <Box sx={{ position: 'relative', order: { xs: -1, lg: 0 }, alignSelf: 'end', justifySelf: 'center', width: '100%', maxWidth: { xs: 300, sm: 340, lg: 400 }, mb: { xs: -20, sm: -22, lg: 0 } }}>
            <Box
              aria-hidden
              sx={{
                position: 'absolute',
                inset: '-6% -28% 8%',
                background: `radial-gradient(ellipse 50% 46% at 50% 40%, ${alpha('#4a5250', 0.55)}, transparent 72%)`,
                filter: 'blur(8px)',
              }}
            />
            <Box
              component="img"
              src="/images/silvio-hero-800.webp"
              srcSet="/images/silvio-hero-800.webp 800w, /images/silvio-hero-1200.webp 1200w"
              sizes="(min-width: 1200px) 400px, 300px"
              alt="Silvio Santana, advogado"
              width={1066}
              height={1600}
              fetchPriority="high"
              sx={{
                position: 'relative',
                display: 'block',
                width: '100%',
                height: 'auto',
                maskImage:
                  'radial-gradient(ellipse 54% 60% at 50% 40%, #000 44%, rgb(0 0 0 / .55) 66%, transparent 88%), linear-gradient(to bottom, transparent 0%, rgb(0 0 0 / .6) 8%, #000 18%, #000 58%, rgb(0 0 0 / .5) 80%, transparent 100%)',
                maskComposite: 'intersect',
                WebkitMaskComposite: 'source-in',
                animation: `${keyframes`from { opacity: 0 }`} 1.6s ${easeOut} .2s both`,
              }}
            />
          </Box>
        </Box>
      </Container>

      {/* Credenciais */}
      <Box sx={{ borderTop: `1px solid ${cores.linhaClara}` }}>
        <Container maxWidth="lg" sx={{ px: { xs: 2.5, md: 4 } }}>
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' } }}>
            {credenciais.map((c, i) => (
              <Box
                component="li"
                key={c.forte}
                sx={{
                  display: 'flex',
                  gap: 1.5,
                  alignItems: 'flex-start',
                  py: { xs: 2.5, md: 3.5 },
                  pl: { xs: i % 2 ? 2 : 0, md: i ? 3 : 0 },
                  borderLeft: { xs: i % 2 ? `1px solid ${cores.linhaClara}` : 0, md: i ? `1px solid ${cores.linhaClara}` : 0 },
                  borderTop: { xs: i > 1 ? `1px solid ${cores.linhaClara}` : 0, md: 0 },
                }}
              >
                <Icon name={c.icone} sx={{ fontSize: 20, mt: '2px', color: cores.bronzeClaro }} />
                <Box sx={{ lineHeight: 1.3 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: '0.86rem', color: cores.marfim }}>{c.forte}</Typography>
                  <Typography sx={{ fontSize: '0.76rem', color: alpha(cores.marfim, 0.55) }}>{c.texto}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  )
}

// ---------------- Áreas de atuação: INSS ----------------
function Areas() {
  const destaques = [
    {
      area: areaPorSlug('aposentadoria-pcd')!,
      foto: 'mobilidade',
      invertido: false,
      texto:
        'Coluna, visão monocular, perda auditiva, sequelas de acidente e outras condições de longo prazo podem reduzir o tempo ou a idade para se aposentar, mesmo para quem nunca se considerou uma pessoa com deficiência.',
    },
    {
      area: areaPorSlug('auxilio-acidente')!,
      foto: 'acidente',
      invertido: true,
      texto:
        'Ficou com uma sequela depois de um acidente de qualquer natureza, no trabalho, no trânsito ou em casa? Você pode ter direito a uma indenização mensal do INSS e continuar trabalhando e recebendo o salário normalmente.',
    },
  ]
  const inss = areasDoGrupo('inss').filter((a) => !destaques.some((d) => d.area.slug === a.slug))
  return (
    <Secao id="areas" fundo="marfim">
      <Box sx={{ display: 'grid', gap: { xs: 3, md: 8 }, gridTemplateColumns: { md: '1fr 1fr' }, alignItems: 'end' }}>
        <SectionHeading eyebrow="Áreas de atuação" title="Do planejamento ao recurso, em cada etapa da vida previdenciária" />
        <Reveal>
          <Typography sx={{ color: 'text.secondary', maxWidth: 480 }}>
            Atuação dedicada ao Direito Previdenciário, para segurados do INSS e servidores públicos federais, estaduais e municipais.
          </Typography>
        </Reveal>
      </Box>

      <Reveal sx={{ mt: { xs: 7, md: 10 }, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 2, pb: 2, borderBottom: `1px solid ${cores.tinta}` }}>
        <Typography variant="h3" component="h3">
          {GRUPOS.inss.titulo}
        </Typography>
        <Typography variant="eyebrow" component="p" sx={{ color: 'text.secondary' }}>
          {GRUPOS.inss.subtitulo}
        </Typography>
      </Reveal>

      {/* Destaques: Aposentadoria PcD e Auxílio-acidente */}
      {destaques.map((d, i) => (
        <Reveal key={d.area.slug} sx={{ mt: i === 0 ? 5 : { xs: 3, md: 4 } }}>
          <ButtonBase
            href={caminhoArea(d.area)}
            sx={{ width: '100%', display: 'grid', gridTemplateColumns: { md: '1fr 1fr' }, textAlign: 'left', bgcolor: cores.grafite, color: cores.marfim, alignItems: 'stretch' }}
          >
            <Box
              component="img"
              {...fotoCard(d.foto, "(min-width: 900px) 50vw, 100vw")}
              alt=""
              loading="lazy"
              sx={{ width: '100%', height: { xs: 240, md: '100%' }, minHeight: { md: 420 }, objectFit: 'cover', filter: 'saturate(.55) sepia(.1)', order: { md: d.invertido ? 2 : 0 } }}
            />
            <Box sx={{ p: { xs: 4, md: 6 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Eyebrow claro>Área de destaque</Eyebrow>
              <Typography variant="h2" component="h3" sx={{ mt: 2.5, color: cores.marfim }}>
                {d.area.titulo}
              </Typography>
              <Typography sx={{ mt: 2.5, mb: 4, color: alpha(cores.marfim, 0.72) }}>{d.texto}</Typography>
              <LinkSeta claro>Conhecer a área</LinkSeta>
            </Box>
          </ButtonBase>
        </Reveal>
      ))}

      <Box sx={{ mt: { xs: 4, md: 6 }, display: 'grid', columnGap: 5, gridTemplateColumns: { sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' } }}>
        {inss.map((a, i) => (
          <AreaCard key={a.slug} area={a} delay={i % 3} numero={i + destaques.length + 1} />
        ))}
        {/* Fecha a grade com um convite ao contato */}
        <Reveal delay={2} sx={{ height: '100%' }}>
          <Box sx={{ height: '100%', pt: 3.5, pb: 4, borderTop: `1px solid ${cores.linha}`, display: 'flex', flexDirection: 'column' }}>
            <IconeTonal name="support_agent" tamanho={46} />
            <Typography variant="h3" component="h3" sx={{ mt: 3 }}>
              Outra situação?
            </Typography>
            <Typography sx={{ mt: 1.25, mb: 3, fontSize: '0.93rem', color: 'text.secondary' }}>Conte o seu caso e a equipe indica o caminho adequado.</Typography>
            <WhatsButton origem="areas-outro" size="small" tom="escuro" sx={{ mt: 'auto', alignSelf: 'flex-start' }}>
              Falar com a equipe
            </WhatsButton>
          </Box>
        </Reveal>
      </Box>
    </Secao>
  )
}

// ---------------- Áreas de atuação: Servidor Público ----------------
function Servidor() {
  return (
    <Secao id="servidor" fundo="escuro">
      <Box sx={{ display: 'grid', gap: { xs: 3, md: 8 }, gridTemplateColumns: { md: '1fr 1fr' }, alignItems: 'end' }}>
        <SectionHeading claro eyebrow="Áreas de atuação" title={GRUPOS.servidor.titulo} />
        <Reveal>
          <Typography sx={{ color: alpha(cores.marfim, 0.68), maxWidth: 480 }}>
            Defesa e orientação para servidores públicos, considerando o estatuto e o regime próprio de previdência de cada ente.
          </Typography>
        </Reveal>
      </Box>
      <Box sx={{ mt: { xs: 6, md: 9 }, display: 'grid', columnGap: 5, gridTemplateColumns: { md: 'repeat(3, 1fr)' } }}>
        {areasDoGrupo('servidor').map((a, i) => (
          <AreaCard key={a.slug} area={a} escuro delay={i} numero={i + 1} />
        ))}
      </Box>
    </Secao>
  )
}

// ---------------- Áreas de atuação: Isenção de IR (vale para INSS e servidor) ----------------
function IsencaoIrHome() {
  const area = areaPorSlug('isencao-ir-doenca-grave')!
  return (
    <Secao id="isencao-ir" fundo="marfim">
      <Box sx={{ display: 'grid', gap: { xs: 3, md: 8 }, gridTemplateColumns: { md: '1fr 1fr' }, alignItems: 'end' }}>
        <SectionHeading eyebrow="Áreas de atuação" title={GRUPOS.ir.titulo} />
        <Reveal>
          <Typography sx={{ color: 'text.secondary', maxWidth: 480 }}>
            Um direito que vale tanto para aposentados e pensionistas do INSS quanto para servidores públicos aposentados.
          </Typography>
        </Reveal>
      </Box>
      <Reveal sx={{ mt: { xs: 6, md: 9 } }}>
        <ButtonBase
          href={caminhoArea(area)}
          sx={{ width: '100%', display: 'grid', gridTemplateColumns: { md: '1fr 1fr' }, textAlign: 'left', bgcolor: cores.grafite, color: cores.marfim, alignItems: 'stretch' }}
        >
          <Box
            component="img"
            {...fotoCard('ir-casal', '(min-width: 900px) 50vw, 100vw')}
            alt=""
            loading="lazy"
            sx={{ width: '100%', height: { xs: 240, md: '100%' }, minHeight: { md: 460 }, objectFit: 'cover', filter: 'saturate(.55) sepia(.1)' }}
          />
          <Box sx={{ p: { xs: 4, md: 6 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Eyebrow claro>Área de destaque</Eyebrow>
            <Typography variant="h2" component="h3" sx={{ mt: 2.5, color: cores.marfim }}>
              {area.titulo}
            </Typography>
            <Typography sx={{ mt: 2, fontFamily: fontes.titulo, fontStyle: 'italic', fontSize: { xs: '1.15rem', md: '1.3rem' }, color: cores.bronzeClaro }}>{area.chamada}</Typography>
            <Typography sx={{ mt: 2, color: alpha(cores.marfim, 0.72) }}>{area.resumo}</Typography>
          <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, my: 3 }}>
            {DIREITOS_IR.map((d) => (
              <Box component="li" key={d.titulo} sx={{ display: 'flex', alignItems: 'center', gap: 2, py: 1.5, borderBottom: `1px solid ${alpha(cores.marfim, 0.1)}`, '&:last-of-type': { borderBottom: 0 } }}>
                <Box sx={{ flexShrink: 0, display: 'grid', placeItems: 'center', width: 40, height: 40, bgcolor: cores.dourado, color: cores.sobreDourado }}>
                  <Icon name={d.icone} sx={{ fontSize: 20 }} />
                </Box>
                <Box>
                  <Typography sx={{ fontFamily: fontes.titulo, fontSize: '1.2rem', lineHeight: 1.2 }}>{d.titulo}</Typography>
                  <Typography sx={{ fontSize: '0.9rem', color: alpha(cores.marfim, 0.7) }}>{d.texto}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
            <LinkSeta claro>Conheça seus direitos</LinkSeta>
          </Box>
        </ButtonBase>
      </Reveal>
    </Secao>
  )
}

// ---------------- Princípios ----------------
function Principios() {
  const itens: { icone: IconName; titulo: string; texto: string }[] = [
    { icone: 'person', titulo: 'Análise individual', texto: 'Cada caso é estudado a partir do histórico real da pessoa, e não de modelos prontos.' },
    { icone: 'calculate', titulo: 'Rigor técnico', texto: 'Cálculos, regras de transição e documentos conferidos item por item antes de qualquer pedido.' },
    { icone: 'visibility', titulo: 'Transparência', texto: 'Você entende as possibilidades e também os riscos. Sem promessas e sem letras miúdas.' },
    { icone: 'forum', titulo: 'Proximidade', texto: 'Atendimento direto pelo WhatsApp, por vídeo ou presencialmente em São Paulo.' },
  ]
  return (
    <Secao fundo="branco">
      <SectionHeading eyebrow="Princípios" title="Clareza para decidir. Técnica para defender o seu direito." maxWidth={760} />
      <Box sx={{ mt: { xs: 6, md: 9 }, display: 'grid', columnGap: 5, gridTemplateColumns: { sm: '1fr 1fr', lg: 'repeat(4, 1fr)' } }}>
        {itens.map((it, i) => (
          <Reveal key={it.titulo} delay={i}>
            <Box sx={{ pt: 3.5, pb: 4, borderTop: `1px solid ${cores.linha}` }}>
              <IconeTonal name={it.icone} tamanho={46} />
              <Typography variant="h4" component="h3" sx={{ mt: 2.5 }}>
                {it.titulo}
              </Typography>
              <Typography sx={{ mt: 1, fontSize: '0.93rem', color: 'text.secondary' }}>{it.texto}</Typography>
            </Box>
          </Reveal>
        ))}
      </Box>
    </Secao>
  )
}

// ---------------- Faixa com imagem de fundo ----------------
function PontoImportante() {
  return (
    <FaixaFundo>
      <Box sx={{ display: 'grid', gap: { xs: 4, md: 10 }, gridTemplateColumns: { lg: '1fr 1.2fr' } }}>
        <SectionHeading claro eyebrow="Um ponto importante" title="Muitas pessoas não sabem quais direitos previdenciários podem ter." />
        <Reveal sx={{ display: 'grid', gap: 2.5, pt: { lg: 6 }, color: alpha(cores.marfim, 0.82) }}>
          <Typography>
            Um período de trabalho esquecido, uma limitação de saúde que nunca foi considerada ou uma regra de transição pouco conhecida podem mudar a forma como o seu caso é analisado.
          </Typography>
          <Typography>Por isso, cada situação precisa ser estudada individualmente, a partir do seu histórico e dos seus documentos.</Typography>
        </Reveal>
      </Box>
      <Box sx={{ mt: { xs: 7, md: 10 } }}>
        <Citacao autor="Silvio Santana">Você não precisa saber se tem direito. Precisa apenas contar a sua história. A análise é com a gente.</Citacao>
      </Box>
    </FaixaFundo>
  )
}

// ---------------- Destaque PcD com vídeo ----------------
function Destaque() {
  return (
    <Secao fundo="escuro" py={{ xs: 10, md: 13 }}>
      <Box sx={{ display: 'grid', gap: { xs: 6, md: 10 }, gridTemplateColumns: { md: '1.1fr auto' }, alignItems: 'center' }}>
        <Box>
          <SectionHeading
            claro
            eyebrow="Em vídeo"
            title="Dr. Silvio Santana explica a aposentadoria da pessoa com deficiência"
            text="Em pouco mais de um minuto, entenda quem pode ter direito e por que vale a pena analisar o seu caso, mesmo que você nunca tenha se considerado PcD."
          />
          <Reveal sx={{ mt: 5 }}>
            <Button href="/areas/aposentadoria-pcd" size="large" variant="outlined" sx={{ color: cores.marfim, borderColor: alpha(cores.marfim, 0.35) }} endIcon={<Icon name="east" />}>
              Conhecer a Aposentadoria PcD
            </Button>
          </Reveal>
        </Box>
        <VideoSilvio />
      </Box>
    </Secao>
  )
}

// ---------------- Sobre ----------------
function Sobre() {
  return (
    <Secao id="sobre" fundo="marfim">
      <Box sx={{ display: 'grid', gap: { xs: 7, md: 10 }, gridTemplateColumns: { lg: '1fr 1.2fr' }, alignItems: 'start' }}>
        <Reveal sx={{ position: 'relative', maxWidth: 460, mx: 'auto', width: '100%', pr: { xs: 2, md: 3 }, pb: { xs: 2, md: 3 } }}>
          {/* Moldura bronze deslocada atrás da foto, como na landing page */}
          <Box aria-hidden sx={{ position: 'absolute', top: { xs: 16, md: 24 }, left: { xs: 16, md: 24 }, right: 0, bottom: 0, border: `1px solid ${cores.bronze}` }} />
          <Box
            component="img"
            src="/images/silvio-sobre.webp"
            alt="Silvio Santana segurando um Manual de Direito Previdenciário"
            width={1080}
            height={1350}
            loading="lazy"
            sx={{ position: 'relative', display: 'block', width: '100%', height: 'auto', aspectRatio: '4 / 5', objectFit: 'cover' }}
          />
        </Reveal>
        <Box>
          <Reveal>
            <Eyebrow>O escritório</Eyebrow>
            <Typography variant="h2" sx={{ mt: 2 }}>
              Silvio Santana
            </Typography>
            <Typography sx={{ mt: 4 }}>
              Advogado com atuação em Direito Previdenciário há 6 anos. Ao longo desse tempo, atendeu trabalhadores, aposentados e servidores públicos que, muitas vezes, não conheciam as regras que se aplicavam à sua situação.
            </Typography>
            <Typography sx={{ mt: 2 }}>
              O trabalho é voltado para uma análise individualizada de cada caso, considerando a história profissional, as condições de saúde e toda a documentação, para orientar com clareza e segurança.
            </Typography>
            <Typography sx={{ mt: 4, fontFamily: fontes.titulo, fontStyle: 'italic', fontSize: '1.5rem', lineHeight: 1.35 }}>
              Cada pessoa é única, e cada caso merece uma análise cuidadosa e honesta.
            </Typography>
          </Reveal>
          <Reveal sx={{ mt: 5 }}>
            <Typography variant="eyebrow" component="p" sx={{ color: cores.bronzeEscuro, mb: 1.5 }}>
              Formação
            </Typography>
            <ListaCheck
              itens={[
                'Graduado em Direito pela Universidade São Judas Tadeu',
                'Pós-graduado em Gestão Pública com ênfase em Seguridade Social, Direito Previdenciário, Processo Administrativo do INSS e Regime Próprio de Previdência Social',
                'Aperfeiçoamento em Aposentadoria da Pessoa com Deficiência, Aposentadoria Especial e Aposentadoria do Servidor Público',
                'Atendimento online em todo o Brasil e presencial em São Paulo/SP',
              ]}
            />
          </Reveal>
        </Box>
      </Box>
    </Secao>
  )
}
