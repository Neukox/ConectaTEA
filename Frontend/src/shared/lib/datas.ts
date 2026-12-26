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

/** `2025-05-15` vira `Quinta, 15 de maio`. */
export function diaPorExtenso(iso: string) {
  const data = emData(iso)
  const mes = data.toLocaleDateString('pt-BR', { month: 'long' })
  return `${DIAS[data.getDay()]!}, ${data.getDate()} de ${mes}`
}

/** `2025-05-15` vira `Quinta, 15/05`. */
export const diaCurto = (iso: string) =>
  `${DIAS[emData(iso).getDay()]!}, ${paraBr(iso).slice(0, 5)}`

/** Separa um instante no dia e no horário de quem está olhando a tela. */
export function diaEHora(instante: string) {
  const data = new Date(instante)
  return {
    dia: data.toLocaleDateString('sv-SE'),
    hora: data.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    }),
  }
}

/** Idade completa em `hoje`: os anos e os meses que passaram do último aniversário. */
export function idadeEm(nascimento: string, hoje: string) {
  const [ano = 0, mes = 0, dia = 0] = nascimento.split('-').map(Number)
  const [anoAtual = 0, mesAtual = 0, diaAtual = 0] = hoje.split('-').map(Number)
  const meses =
    (anoAtual - ano) * 12 + mesAtual - mes - (diaAtual < dia ? 1 : 0)
  return { anos: Math.floor(meses / 12), meses: meses % 12 }
}

/** Dias inteiros de uma data até a outra; negativo quando já passou. */
export const diasAte = (iso: string, hoje: string) =>
  Math.round((emData(iso).getTime() - emData(hoje).getTime()) / 86_400_000)

/** `2025-06-30` vira `30 de jun. de 2025`. */
export const diaResumido = (iso: string) =>
  emData(iso).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

/** O mesmo dia, alguns meses antes ou depois; em mês mais curto, o último dia dele. */
export function somarMeses(iso: string, meses: number) {
  const data = emData(iso)
  const dia = data.getDate()
  data.setDate(1)
  data.setMonth(data.getMonth() + meses + 1, 0)
  data.setDate(Math.min(dia, data.getDate()))
  return data.toLocaleDateString('sv-SE')
}

const mesCurto = (data: Date) =>
  data.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')

/** `2025-05-05` vira `05 mai 2025`. */
export function diaMesAno(iso: string) {
  const data = emData(iso)
  return `${iso.slice(8)} ${mesCurto(data)} ${data.getFullYear()}`
}

/** `2025-05-05` vira `5 mai`. */
export const diaEMes = (iso: string) =>
  `${Number(iso.slice(8))} ${mesCurto(emData(iso))}`

/** `2025-05` vira `Mai 2025`. */
export function mesEAno(mes: string) {
  const nome = mesCurto(emData(`${mes}-01`))
  return `${nome.charAt(0).toUpperCase()}${nome.slice(1)} ${mes.slice(0, 4)}`
}

/** `2025-05` vira `Maio de 2025`. */
export function mesDeAno(mes: string) {
  const nome = emData(`${mes}-01`).toLocaleDateString('pt-BR', {
    month: 'long',
  })
  return `${nome.charAt(0).toUpperCase()}${nome.slice(1)} de ${mes.slice(0, 4)}`
}

/** `2025-05-15` vira `15 de maio`. */
export const diaDoMes = (iso: string) => periodoPorExtenso(iso, iso)

/** `5 a 11 de maio` ou `28 de abril a 4 de maio`. */
export function periodoPorExtenso(de: string, ate: string) {
  const mes = (iso: string) =>
    emData(iso).toLocaleDateString('pt-BR', { month: 'long' })
  const dia = (iso: string) => Number(iso.slice(8))
  const fim = `${dia(ate)} de ${mes(ate)}`
  if (de === ate) return fim
  return de.slice(0, 7) === ate.slice(0, 7)
    ? `${dia(de)} a ${fim}`
    : `${dia(de)} de ${mes(de)} a ${fim}`
}

/** `2025-06-14` vira `14 de junho de 2025`. */
export const dataLonga = (iso: string) =>
  emData(iso).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

const curto = (iso: string, parte: Intl.DateTimeFormatOptions) =>
  emData(iso).toLocaleDateString('pt-BR', parte).replace('.', '').toUpperCase()

/** As partes de uma folhinha de calendário: `QUI`, `15` e `MAI`. */
export const folhinha = (iso: string) => ({
  semana: curto(iso, { weekday: 'short' }),
  numero: String(emData(iso).getDate()),
  mes: curto(iso, { month: 'short' }),
})

/** Quando algo aconteceu: `Hoje`, `Ontem`, `15/05` ou, em outro ano, `15/05/2024`. */
export function quandoFoi(instante: string, hoje: string) {
  const { dia, hora } = diaEHora(instante)
  if (dia === hoje) return { dia: 'Hoje', hora }
  if (dia === somarDias(hoje, -1)) return { dia: 'Ontem', hora }
  const br = paraBr(dia)
  return {
    dia: dia.slice(0, 4) === hoje.slice(0, 4) ? br.slice(0, 5) : br,
    hora,
  }
}

/** Para o meio de uma frase: `hoje`, `ontem` ou `em 15/05`. */
export const noDia = (dia: string) =>
  /^\d/.test(dia) ? `em ${dia}` : dia.toLowerCase()

/** O dia e o horário locais como um instante que a API entende. */
export const emInstante = (dia: string, hora: string) =>
  new Date(`${dia}T${hora}`).toISOString()
