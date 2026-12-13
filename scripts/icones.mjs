// Gera src/components/icon-paths.ts com os ícones Material Symbols (Rounded) usados no site.
// Só os ícones desta lista vão para o site, o que mantém o JavaScript leve.
// Para usar um ícone novo: procure o nome em https://fonts.google.com/icons (estilo Rounded),
// inclua na lista abaixo e rode npm run icones.

import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const ICONES = `
  account_balance accessible_forward accessibility_new add add_chart arrow_back arrow_downward arrow_forward
  arrow_outward article assignment badge balance calculate calendar_month call chat check check_circle
  chevron_right close description diversity_3 east equal event_available event_repeat fact_check
  family_restroom folder_open format_quote forum gavel groups handshake healing hearing history home
  hourglass_top info keyboard_arrow_down lightbulb link location_on lock mail manage_search medical_services
  menu menu_book north_east pause payments percent person personal_injury play_arrow policy pregnant_woman
  psychology public published_with_changes record_voice_over rule savings schedule school shield_person
  stairs star stethoscope support_agent swap_horiz sync_alt task_alt timeline travel_explore trending_up
  verified verified_user visibility volunteer_activism work work_history workspace_premium elderly send done_all
  radio tv podcasts newspaper mic play_circle directions_car construction sports_soccer back_hand front_hand do_not_disturb_on
  receipt_long money_off currency_exchange oncology cardiology visibility_off neurology nephrology request_quote
`.trim().split(/\s+/)

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const pasta = join(raiz, 'node_modules', '@material-symbols', 'svg-400', 'rounded')

const caminho = (arquivo) => {
  const svg = readFileSync(join(pasta, arquivo), 'utf8')
  return [...svg.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]).join(' ')
}

const linhas = [...new Set(ICONES)].sort().map((nome) => {
  const contorno = caminho(`${nome}.svg`)
  const preenchido = caminho(`${nome}-fill.svg`)
  return `  ${nome}: [${JSON.stringify(contorno)}, ${JSON.stringify(preenchido)}],`
})

writeFileSync(
  join(raiz, 'src', 'components', 'icon-paths.ts'),
  `// GERADO por scripts/icones.mjs (npm run icones). Não editar à mão.
// Material Symbols Rounded, peso 400 (Apache 2.0, Google). viewBox "0 -960 960 960".
// Cada ícone: [contorno, preenchido].

export const ICON_PATHS = {
${linhas.join('\n')}
} as const
`
)
console.log(`${linhas.length} ícones gerados em src/components/icon-paths.ts`)
