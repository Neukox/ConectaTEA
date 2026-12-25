const DIAS = [
  'Domingo',
  'Segunda',
  'Terça',
  'Quarta',
  'Quinta',
  'Sexta',
  'Sábado',
]

/** Meio-dia evita que o fuso horário mude a data. */
export const emData = (iso: string) => new Date(`${iso}T12:00`)

/** `2025-05-15` vira `Quinta-feira, 15 de maio de 2025`. */
export function dataPorExtenso(iso: string) {
  const texto = emData(iso).toLocaleDateString('pt-BR', { dateStyle: 'full' })
  return texto.charAt(0).toUpperCase() + texto.slice(1)
}

/** `2025-05-15` vira `15/05/2025`. */
export const paraBr = (iso: string) => iso.split('-').reverse().join('/')
/** `15/05/2025` vira `2025-05-15`. */
export const paraIso = (br: string) => br.split('/').reverse().join('-')

export function somarDias(iso: string, dias: number) {
  const data = emData(iso)
  data.setDate(data.getDate() + dias)
  const dois = (n: number) => String(n).padStart(2, '0')
  return `${data.getFullYear()}-${dois(data.getMonth() + 1)}-${dois(data.getDate())}`
}

export function rotuloDoDia(iso: string, hoje: string) {
  if (iso === hoje) return 'Hoje'
  if (iso === somarDias(hoje, 1)) return 'Amanhã'
  return DIAS[emData(iso).getDay()]!
}

export function somarMinutos(hora: string, minutos: number) {
  const [h = 0, m = 0] = hora.split(':').map(Number)
  const total = h * 60 + m + minutos
  return `${String(Math.floor(total / 60) % 24).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}
