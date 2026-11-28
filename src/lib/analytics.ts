// Eventos para o Google Tag Manager (dataLayer), Google Analytics e Meta Pixel, se instalados.
// No GTM, crie um acionador "Evento personalizado" com o nome do evento (ex.: generate_lead) para usar nas tags.

import { GA_MEASUREMENT_ID, WHATSAPP_NUMBER, SAUDACAO, MENSAGEM_PADRAO } from '../config'

type Janela = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  fbq?: (...args: unknown[]) => void
}

export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  const w = window as Janela
  ;(w.dataLayer = w.dataLayer || []).push({ event, ...params })
  w.gtag?.('event', event, params)
  if (event === 'generate_lead') w.fbq?.('track', 'Lead')
}

// Carrega o GA4 só se GA_MEASUREMENT_ID estiver preenchido
export function iniciarAnalytics() {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined') return
  const w = window as Janela
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
  document.head.append(script)
  w.dataLayer = w.dataLayer || []
  w.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments)
  }
  w.gtag('js', new Date())
  w.gtag('config', GA_MEASUREMENT_ID)
}

/** Link wa.me com a mensagem pronta ("Olá, Dr. Silvio! Vim pelo site. " + mensagem) */
export const linkWhatsApp = (mensagem: string = MENSAGEM_PADRAO) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`${SAUDACAO} ${mensagem}`)}`
