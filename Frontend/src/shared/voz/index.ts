import { useCallback, useEffect, useRef, useState } from 'react'
import { assumir, tocarGravadas } from './audio'
import { emFrases } from './frases'

export { carregar } from './audio'

/**
 * Voz do Capi. As falas conhecidas foram gravadas com uma voz natural (veja `ferramentas/voz.py`);
 * textos escritos pelas pessoas usam a melhor voz em português do aparelho.
 */
const temVozDoAparelho =
  typeof window !== 'undefined' && 'speechSynthesis' in window

/** As vozes mais naturais de cada sistema trazem uma destas palavras no nome. */
const preferidas = [
  /natural|neural/i,
  /premium|enhanced|aprimorada/i,
  /google/i,
  /luciana|francisca/i,
]
function melhorVoz() {
  const vozes = window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.replace('_', '-').toLowerCase() === 'pt-br')
  for (const nome of preferidas) {
    const achada = vozes.find((v) => nome.test(v.name))
    if (achada) return achada
  }
  return vozes[0] ?? null
}

function falarComAparelho(texto: string, aoTerminar: () => void) {
  if (!temVozDoAparelho) {
    aoTerminar()
    return () => {}
  }
  let ativa = true
  const parar = () => {
    if (!ativa) return
    ativa = false
    sair()
    window.speechSynthesis.cancel()
  }
  const fim = () => {
    if (!ativa) return
    parar()
    aoTerminar()
  }
  // Sem acesso ao som do aparelho, a boca segue um ritmo de fala aproximado.
  const nivel = () => {
    const t = performance.now() / 1000
    return Math.max(0, 0.45 + 0.35 * Math.sin(t * 17) + 0.2 * Math.sin(t * 7.3))
  }
  const sair = assumir(fim, nivel)
  const fala = new SpeechSynthesisUtterance(texto)
  fala.lang = 'pt-BR'
  fala.rate = 0.95
  fala.pitch = 1.1
  fala.voice = melhorVoz()
  fala.onend = fim
  fala.onerror = fim
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(fala)
  return parar
}

function tocar(texto: string, aoTerminar: () => void) {
  const gravada = tocarGravadas(emFrases(texto), aoTerminar)
  if (!gravada) return falarComAparelho(texto, aoTerminar)
  let parar = gravada.parar
  let cancelada = false
  gravada.comecou.catch(() => {
    if (cancelada) return
    gravada.parar()
    parar = falarComAparelho(texto, aoTerminar)
  })
  return () => {
    cancelada = true
    parar()
  }
}

/** Leitura em voz alta. `falando` guarda o texto que está sendo lido. */
export function useVoz() {
  const [falando, setFalando] = useState<string | null>(null)
  const [ouvido, setOuvido] = useState<string | null>(null)
  const minha = useRef<(() => void) | null>(null)

  const parar = useCallback(() => {
    minha.current?.()
    minha.current = null
    setFalando(null)
  }, [])

  const falar = useCallback((texto: string) => {
    setFalando(texto)
    setOuvido(texto)
    minha.current = tocar(texto, () =>
      setFalando((atual) => (atual === texto ? null : atual)),
    )
  }, [])

  useEffect(() => parar, [parar])

  return { falando, ouvido, falar, parar }
}
