import arquivo from '~/assets/falas/capi.mp3?url'
import indice from '~/assets/falas/indice.json'

/** Cada fala gravada: onde começa no arquivo, quantos bytes tem e a intensidade da voz no tempo. */
type Gravacao = [inicio: number, tamanho: number, intensidade: string]
const gravadas = indice as unknown as Record<string, Gravacao>

/** O áudio tem taxa fixa de 40 kbps, então o tamanho diz a duração. */
const BYTES_POR_SEGUNDO = 5000
/** Medições de intensidade por segundo, de 0 a 9. */
const MEDIDAS = 20

let bytes: Promise<Uint8Array<ArrayBuffer>> | null = null
/** Baixa as falas uma única vez, de preferência quando a pessoa se aproxima do botão. */
export function carregar() {
  bytes ??= (async () => {
    // No arquivo único da prévia o áudio vem embutido, e lá o fetch pode estar bloqueado.
    if (arquivo.startsWith('data:'))
      return Uint8Array.from(
        atob(arquivo.slice(arquivo.indexOf(',') + 1)),
        (c) => c.charCodeAt(0),
      )
    const resposta = await fetch(arquivo)
    if (!resposta.ok) throw new Error(`Falas indisponíveis: ${resposta.status}`)
    return new Uint8Array(await resposta.arrayBuffer())
  })()
  // Uma falha de rede não impede a próxima tentativa.
  bytes.catch(() => (bytes = null))
  return bytes
}

/**
 * Um único tocador para o site inteiro. O Safari só libera som em um elemento que já tocou durante
 * um toque da pessoa, então o primeiro toque na página o destrava com um instante de silêncio.
 */
let tocador: HTMLAudioElement | null = null
const obterTocador = () => (tocador ??= new Audio())
const SILENCIO =
  'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='
if (typeof document !== 'undefined' && !import.meta.env.TEST)
  document.addEventListener(
    'pointerdown',
    () => {
      const t = obterTocador()
      if (t.src) return
      t.src = SILENCIO
      t.play().catch(() => {})
    },
    { once: true, capture: true },
  )

/** Fala em andamento, para uma nova encerrar a anterior e o Capi mexer a boca. */
let atual: { encerrar: () => void; nivel: () => number } | null = null
export const nivelDaVoz = () => atual?.nivel() ?? 0

/** Passa a vez para uma nova fala. Devolve como sair dela. */
export function assumir(encerrar: () => void, nivel: () => number) {
  atual?.encerrar()
  const minha = { encerrar, nivel }
  atual = minha
  return () => {
    if (atual === minha) atual = null
  }
}

export interface Trecho {
  frase: string
  duracao: number
}

export interface Toque {
  trechos: Trecho[]
  /** Resolve quando o som começa; rejeita se o navegador não deixar. */
  comecou: Promise<void>
  tempo: () => number
  pausar: () => void
  retomar: () => void
  parar: () => void
}

/** Toca frases gravadas em sequência. Devolve nulo se alguma não tiver gravação. */
export function tocarGravadas(
  frases: string[],
  aoTerminar: () => void,
): Toque | null {
  const partes = frases.map((f) => gravadas[f])
  if (!partes.length || !partes.every((p) => p !== undefined)) return null
  const trechos = partes.map((p, i) => ({
    frase: frases[i]!,
    duracao: p[1] / BYTES_POR_SEGUNDO,
  }))
  const intensidade = partes.map((p) => p[2]).join('')
  const audio = obterTocador()
  let ativo = true
  let endereco = ''

  const parar = () => {
    if (!ativo) return
    ativo = false
    sair()
    audio.onended = null
    audio.pause()
    if (endereco) URL.revokeObjectURL(endereco)
  }
  const tempo = () => (ativo && endereco ? audio.currentTime : 0)
  const sair = assumir(
    () => {
      parar()
      aoTerminar()
    },
    () =>
      audio.paused
        ? 0
        : Number(intensidade[Math.floor(tempo() * MEDIDAS)] ?? 0) / 9,
  )

  const comecou = carregar().then(async (tudo) => {
    if (!ativo) return
    const som = partes.map(([inicio, tamanho]) =>
      tudo.slice(inicio, inicio + tamanho),
    )
    endereco = URL.createObjectURL(new Blob(som, { type: 'audio/mpeg' }))
    audio.src = endereco
    audio.onended = () => {
      parar()
      aoTerminar()
    }
    await audio.play()
  })

  return {
    trechos,
    comecou,
    tempo,
    parar,
    pausar: () => ativo && audio.pause(),
    retomar: () => {
      if (ativo) audio.play().catch(() => {})
    },
  }
}
