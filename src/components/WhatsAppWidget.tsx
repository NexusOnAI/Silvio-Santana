// Chat de WhatsApp no canto da tela.
// - Logo oficial do WhatsApp (círculo verde) abre e fecha o chat.
// - Ao carregar a página, o chat abre sozinho e as mensagens chegam uma a uma, com "digitando…" entre elas.
// - As mensagens são sorteadas de acordo com a página (src/content/chat.ts).
// - Atalhos de resposta e o campo "Escreva sua mensagem" abrem o WhatsApp com a mensagem pronta.
// - Se a pessoa fechar o chat, ele não abre sozinho de novo até ela fechar o navegador (sessionStorage).

import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import { alpha, keyframes } from '@mui/material/styles'
import { Icon } from './Icon'
import { roteiroChat, type Roteiro } from '../content/chat'
import { linkWhatsApp, track } from '../lib/analytics'
import { cores, easeEmphasized, easeOut } from '../theme'

const VERDE_WHATSAPP = '#25D366'
const VERDE_ESCURO = '#128C7E'
const FUNDO_CONVERSA = '#efeae2'

// Tempos (ms)
const ABRE_EM = { computador: 2500 }
const PAUSA_ENTRE_MENSAGENS = 650
const CHAVE_FECHADO = 'chat-whats-fechado'

const pulinho = keyframes`0%, 60%, 100% { transform: translateY(0); opacity: .45 } 30% { transform: translateY(-3px); opacity: 1 }`
const chegar = keyframes`from { opacity: 0; transform: translateY(8px) scale(.98) }`

const horaAgora = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
const tempoDigitando = (texto: string) => Math.min(2600, 900 + texto.length * 16)

function lerFechado() {
  try {
    return sessionStorage.getItem(CHAVE_FECHADO) === '1'
  } catch {
    return false
  }
}
function salvarFechado() {
  try {
    sessionStorage.setItem(CHAVE_FECHADO, '1')
  } catch {
    /* navegação privada: ignora */
  }
}

export function WhatsAppWidget() {
  const { pathname } = useLocation()
  const [roteiro, setRoteiro] = useState<Roteiro | null>(null)
  const [aberto, setAberto] = useState(false)
  const [mostradas, setMostradas] = useState<{ texto: string; hora: string }[]>([])
  const [digitando, setDigitando] = useState(false)
  const corpo = useRef<HTMLDivElement>(null)

  // Novo roteiro a cada página (sorteado só no navegador, para não divergir da pré-renderização)
  useEffect(() => {
    setRoteiro(roteiroChat(pathname))
    setMostradas([])
  }, [pathname])

  // Abre sozinho na primeira visita da sessão
  useEffect(() => {
    if (lerFechado()) return
    // No celular não abre sozinho: a janela cobriria metade da tela e travaria carrosséis e links.
    // Lá o botão mostra só o selo com o número de mensagens.
    if (window.matchMedia('(max-width: 600px)').matches) return
    const t = window.setTimeout(() => setAberto(true), ABRE_EM.computador)
    return () => window.clearTimeout(t)
  }, [])

  // Entrega as mensagens uma a uma enquanto o chat está aberto
  useEffect(() => {
    if (!aberto || !roteiro || mostradas.length >= roteiro.mensagens.length) {
      setDigitando(false)
      return
    }
    const proxima = roteiro.mensagens[mostradas.length]
    let t2 = 0
    const t1 = window.setTimeout(() => {
      setDigitando(true)
      t2 = window.setTimeout(() => {
        setDigitando(false)
        setMostradas((m) => [...m, { texto: proxima, hora: horaAgora() }])
      }, tempoDigitando(proxima))
    }, mostradas.length ? PAUSA_ENTRE_MENSAGENS : 300)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [aberto, roteiro, mostradas.length])

  // Mantém a última mensagem à vista
  useEffect(() => {
    corpo.current?.scrollTo({ top: corpo.current.scrollHeight, behavior: 'smooth' })
  }, [mostradas.length, digitando])

  const fechar = () => {
    setAberto(false)
    salvarFechado()
  }
  const alternar = () => {
    if (aberto) fechar()
    else {
      setAberto(true)
      track('chat_open', { pagina: pathname })
    }
  }

  const terminou = roteiro !== null && mostradas.length >= roteiro.mensagens.length
  // Mensagens ainda não vistas (o selo aparece só com o chat fechado)
  const naoLidas = !aberto && roteiro ? roteiro.mensagens.length - mostradas.length : 0

  return (
    <Box
      sx={{
        position: 'fixed',
        right: 'max(1rem, env(safe-area-inset-right))',
        bottom: 'max(1rem, env(safe-area-inset-bottom))',
        zIndex: 1100,
        // O contêiner não recebe toques: com o chat fechado, a janela invisível ainda ocupa espaço
        // e bloquearia os links da página atrás dela. Só a janela aberta e o botão recebem toques.
        pointerEvents: 'none',
        '& > *': { pointerEvents: 'auto' },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 1.5,
      }}
    >
      {/* Janela do chat */}
      <Box
        role="dialog"
        aria-label="Conversa com a equipe no WhatsApp"
        inert={!aberto}
        sx={{
          width: 'min(22rem, calc(100vw - 2rem))',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          borderRadius: '16px',
          bgcolor: '#fff',
          boxShadow: `0 30px 70px -20px ${alpha('#000', 0.5)}, 0 0 0 1px ${alpha('#000', 0.06)}`,
          transformOrigin: 'bottom right',
          opacity: aberto ? 1 : 0,
          transform: aberto ? 'none' : 'scale(.92) translateY(12px)',
          visibility: aberto ? 'visible' : 'hidden',
          pointerEvents: aberto ? 'auto' : 'none !important',
          transition: `opacity .35s ${easeOut}, transform .5s ${easeEmphasized}, visibility .35s`,
        }}
      >
        {/* Cabeçalho */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 2, py: 1.5, bgcolor: cores.grafite, color: cores.marfim }}>
          <Box sx={{ position: 'relative', flexShrink: 0 }}>
            <Box
              component="img"
              src="/images/silvio-sobre.webp"
              alt=""
              width={42}
              height={42}
              loading="lazy"
              sx={{ display: 'block', width: 42, height: 42, borderRadius: '50%', objectFit: 'cover', objectPosition: '50% 12%' }}
            />
            <Box sx={{ position: 'absolute', right: -1, bottom: -1, width: 12, height: 12, borderRadius: '50%', bgcolor: VERDE_WHATSAPP, border: `2px solid ${cores.grafite}` }} />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0, lineHeight: 1.25 }}>
            <Typography sx={{ fontWeight: 700, fontSize: '0.92rem' }}>Silvio Santana · Advocacia</Typography>
            <Typography sx={{ fontSize: '0.72rem', color: digitando ? VERDE_WHATSAPP : alpha(cores.marfim, 0.6) }}>
              {digitando ? 'digitando…' : 'Online · costuma responder em minutos'}
            </Typography>
          </Box>
          <IconButton aria-label="Fechar conversa" size="small" onClick={fechar} sx={{ color: alpha(cores.marfim, 0.75) }}>
            <Icon name="close" sx={{ fontSize: 20 }} />
          </IconButton>
        </Box>

        {/* Conversa */}
        <Box
          ref={corpo}
          aria-live="polite"
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 0.75,
            px: 1.75,
            py: 2,
            minHeight: 150,
            maxHeight: 'min(46vh, 380px)',
            overflowY: 'auto',
            bgcolor: FUNDO_CONVERSA,
            backgroundImage: `radial-gradient(${alpha('#000', 0.035)} 1px, transparent 1px)`,
            backgroundSize: '14px 14px',
          }}
        >
          <Box sx={{ alignSelf: 'center', mb: 1, px: 1.25, py: 0.4, borderRadius: '8px', bgcolor: alpha('#fff', 0.85), fontSize: '0.68rem', fontWeight: 600, color: cores.pedra, letterSpacing: '0.04em' }}>
            HOJE
          </Box>
          <Box sx={{ alignSelf: 'center', mb: 1.25, px: 1.5, py: 0.75, maxWidth: '92%', borderRadius: '8px', bgcolor: '#fdf4c5', fontSize: '0.7rem', lineHeight: 1.45, color: '#54656f', textAlign: 'center', display: 'flex', gap: 0.75, alignItems: 'flex-start' }}>
            <Icon name="lock" sx={{ fontSize: 13, mt: '2px' }} />
            Conversa protegida pelo sigilo profissional.
          </Box>

          {mostradas.map((m, i) => (
            <Box
              key={i}
              sx={{
                position: 'relative',
                alignSelf: 'flex-start',
                maxWidth: '88%',
                pl: 1.5,
                pr: 1.25,
                pt: 1,
                pb: 0.75,
                borderRadius: i === 0 ? '0 10px 10px 10px' : '10px',
                bgcolor: '#fff',
                boxShadow: `0 1px 0.5px ${alpha('#000', 0.13)}`,
                animation: `${chegar} .35s ${easeOut}`,
              }}
            >
              <Typography sx={{ fontSize: '0.87rem', lineHeight: 1.45, color: '#111b21' }}>{m.texto}</Typography>
              <Typography component="span" sx={{ display: 'block', textAlign: 'right', mt: 0.25, fontSize: '0.64rem', color: '#667781' }}>
                {m.hora}
              </Typography>
            </Box>
          ))}

          {digitando && (
            <Box aria-label="Digitando" sx={{ alignSelf: 'flex-start', display: 'flex', gap: 0.5, px: 1.75, py: 1.4, borderRadius: '10px', bgcolor: '#fff', boxShadow: `0 1px 0.5px ${alpha('#000', 0.13)}` }}>
              {[0, 1, 2].map((i) => (
                <Box key={i} sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: '#8696a0', animation: `${pulinho} 1.2s ease-in-out ${i * 0.15}s infinite` }} />
              ))}
            </Box>
          )}

          {/* Atalhos de resposta */}
          {terminou && roteiro && (
            <Box sx={{ mt: 1.25, display: 'flex', flexWrap: 'wrap', gap: 0.75, justifyContent: 'flex-end', animation: `${chegar} .4s ${easeOut}` }}>
              {roteiro.atalhos.map((a) => (
                <ButtonBase
                  key={a.rotulo}
                  href={linkWhatsApp(a.mensagem)}
                  target="_blank"
                  rel="noopener"
                  onClick={() => track('generate_lead', { origem: 'chat-atalho', atalho: a.rotulo })}
                  sx={{
                    px: 1.5,
                    py: 0.85,
                    borderRadius: '18px',
                    bgcolor: '#fff',
                    border: `1px solid ${alpha(VERDE_ESCURO, 0.35)}`,
                    color: VERDE_ESCURO,
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    lineHeight: 1.3,
                    textAlign: 'right',
                  }}
                >
                  {a.rotulo}
                </ButtonBase>
              ))}
            </Box>
          )}
        </Box>

        {/* Campo de mensagem (abre o WhatsApp) */}
        <ButtonBase
          href={linkWhatsApp(roteiro?.atalhos[0]?.mensagem)}
          target="_blank"
          rel="noopener"
          onClick={() => track('generate_lead', { origem: 'chat-campo' })}
          sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 1.25, py: 1.1, bgcolor: '#f0f2f5', textAlign: 'left' }}
        >
          <Box sx={{ flex: 1, px: 1.75, py: 1.1, borderRadius: '20px', bgcolor: '#fff', fontSize: '0.86rem', color: '#8696a0' }}>Escreva sua mensagem…</Box>
          <Box sx={{ display: 'grid', placeItems: 'center', width: 42, height: 42, borderRadius: '50%', bgcolor: VERDE_ESCURO, color: '#fff' }}>
            <Icon name="send" sx={{ fontSize: 20 }} />
          </Box>
        </ButtonBase>
      </Box>

      {/* Logo oficial do WhatsApp: abre e fecha o chat */}
      <ButtonBase
        aria-label={aberto ? 'Fechar conversa no WhatsApp' : 'Abrir conversa no WhatsApp'}
        aria-expanded={aberto}
        onClick={alternar}
        sx={{ position: 'relative', width: 60, height: 60, borderRadius: '50%' }}
      >
        <Box component="svg" viewBox="-1.5 -1.5 27 27" aria-hidden sx={{ width: '100%', height: '100%', filter: 'drop-shadow(0 6px 14px rgb(0 0 0 / .28))' }}>
          <circle cx="12" cy="12" r="13" fill={VERDE_WHATSAPP} />
          <path
            fill="#fff"
            transform="translate(12 12) scale(.66) translate(-12 -12)"
            d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41"
          />
        </Box>
        {/* Selo com o número de mensagens novas (aparece com o chat fechado) */}
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            top: -2,
            right: -2,
            display: 'grid',
            placeItems: 'center',
            minWidth: 21,
            height: 21,
            px: 0.5,
            borderRadius: '11px',
            border: '2px solid #fff',
            bgcolor: '#e5484d',
            color: '#fff',
            fontSize: '0.68rem',
            fontWeight: 800,
            transform: naoLidas ? 'scale(1)' : 'scale(0)',
            transition: `transform .4s ${easeOut}`,
          }}
        >
          {naoLidas || ''}
        </Box>
      </ButtonBase>
    </Box>
  )
}
