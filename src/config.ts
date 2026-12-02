// Configurações do site. Para trocar número, e-mail ou Analytics, edite só este arquivo.

// Número do WhatsApp que recebe todos os contatos do site (só dígitos: 55 + DDD + número)
export const WHATSAPP_NUMBER = '5511927222548'
export const TELEFONE_TEXTO = '(11) 92722-2548'
export const EMAIL = 'silvio.santana@adv.oabsp.org.br'
export const INSTAGRAM = { usuario: '@silviosantana.adv', url: 'https://www.instagram.com/silviosantana.adv/' }
export const OAB = 'OAB/SP 493.305'
export const NOME = 'Silvio Santana'

// ID do Google Analytics 4 (ex.: 'G-XXXXXXXXXX'). Vazio = Analytics desligado.
// O site já tem o Google Tag Manager (GTM-WZ27HQH2, no index.html): configure o GA4 dentro do GTM
// e deixe este campo vazio, senão as visitas são contadas duas vezes.
export const GA_MEASUREMENT_ID = ''

// Domínio do site, vindo do .env (VITE_SITE_URL). Usado em URLs canônicas, dados estruturados e sitemap.
export const SITE_URL: string = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, '')

// Saudação que abre todas as mensagens prontas do WhatsApp
export const SAUDACAO = 'Olá, Dr. Silvio! Vim pelo site.'
export const MENSAGEM_PADRAO = 'Gostaria de uma análise do meu caso.'

// Texto padrão sobre o atendimento inicial (OAB: não mencionar gratuidade nem prometer resultado)
export const ATENDIMENTO_INICIAL =
  'O atendimento inicial tem como objetivo conhecer sua situação e identificar a documentação necessária para uma avaliação previdenciária individualizada.'
