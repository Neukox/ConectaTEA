import { useCallback, useEffect, useRef, useState } from 'react'
import { tocarGravadas, type Toque } from './audio'
import { emFrases } from './frases'

/**
 * - `esperando`: a cena está chegando, a fala vem em seguida
 * - `segura`: a fala acabou e a pessoa pediu para não seguir sozinho
 * - `muda`: sem voz, por escolha da pessoa
 * - `bloqueada`: o navegador só libera o som depois de um toque
 */
export type EstadoDaNarracao =
  'esperando' | 'falando' | 'pausada' | 'fim' | 'segura' | 'muda' | 'bloqueada'

const PAUSA_ENTRE_FRASES = 0.22

/** Quantas palavras já foram ditas em um instante da fala. */
function palavrasAte(tempo: number, { trechos }: Toque) {
  let ditas = 0
  let inicio = 0
  for (const { frase, duracao } of trechos) {
    const palavras = frase.split(' ')
    const passado = tempo - inicio
    if (passado <= 0) break
    const total = palavras.reduce((s, p) => s + p.length + 2, 0)
    const alvo = (passado / Math.max(0.2, duracao - PAUSA_ENTRE_FRASES)) * total
    let soma = 0
    for (const p of palavras) {
      if (soma > alvo) break
      ditas++
      soma += p.length + 2
    }
    inicio += duracao
  }
  return ditas
}

/** Fala um texto assim que ele aparece e acompanha palavra por palavra. */
export function useNarracao(
  texto: string,
  { ligada = true, espera = 450 } = {},
) {
  const [estado, setEstado] = useState<EstadoDaNarracao>(
    ligada ? 'esperando' : 'muda',
  )
  const [palavras, setPalavras] = useState(ligada ? 0 : Infinity)
  const [rodada, setRodada] = useState({ n: 0, texto })
  const toque = useRef<Toque | null>(null)
  const repetindo = rodada.n > 0 && rodada.texto === texto

  // Outra fala, outra rodada ou a voz ligada de novo: tudo recomeça antes de aparecer na tela.
  const atual = `${ligada}|${rodada.n}|${texto}`
  const [anterior, setAnterior] = useState(atual)
  if (atual !== anterior) {
    setAnterior(atual)
    setEstado(ligada ? 'esperando' : 'muda')
    setPalavras(ligada ? 0 : Infinity)
  }

  useEffect(() => {
    if (!ligada) return
    let vivo = true
    let relogio = 0
    const semSom = () => {
      if (!vivo) return
      setEstado('bloqueada')
      setPalavras(Infinity)
    }
    const inicio = window.setTimeout(
      () => {
        const t = tocarGravadas(emFrases(texto), () => {
          window.clearInterval(relogio)
          if (!vivo) return
          setEstado('fim')
          setPalavras(Infinity)
        })
        if (!t) return semSom()
        toque.current = t
        t.comecou.then(() => {
          if (!vivo) return
          setEstado('falando')
          relogio = window.setInterval(
            () => setPalavras(palavrasAte(t.tempo(), t)),
            60,
          )
        }, semSom)
      },
      repetindo ? 60 : espera,
    )
    return () => {
      vivo = false
      window.clearTimeout(inicio)
      window.clearInterval(relogio)
      toque.current?.parar()
      toque.current = null
    }
    // `repetindo` só escolhe a espera; a rodada já refaz a fala.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [texto, ligada, espera, rodada])

  const repetir = useCallback(
    () => setRodada((r) => ({ n: r.n + 1, texto })),
    [texto],
  )

  // O primeiro toque em qualquer lugar libera o som. Botões já cuidam da própria ação.
  useEffect(() => {
    if (estado !== 'bloqueada') return
    const tocou = (e: MouseEvent) => {
      if (!(e.target as Element).closest('button, a')) repetir()
    }
    document.addEventListener('click', tocou)
    return () => document.removeEventListener('click', tocou)
  }, [estado, repetir])

  const alternarPausa = useCallback(() => {
    if (estado === 'falando') {
      toque.current?.pausar()
      setEstado('pausada')
    } else if (estado === 'pausada') {
      toque.current?.retomar()
      setEstado('falando')
    } else if (estado === 'fim') setEstado('segura')
    else if (estado === 'segura') setEstado('fim')
  }, [estado])

  return { estado, palavras, repetir, alternarPausa }
}
