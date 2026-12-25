import { ArrowLeft, ArrowRight, GraduationCap, Hand, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocation, useNavigate } from 'react-router'
import { Capi } from '~/shared/capi/Capi'
import { usePreferencias } from '~/shared/lib/preferencias'
import { Botao } from '~/shared/ui'
import { useNarracao } from '~/shared/voz/useNarracao'
import { textoDoPasso } from '../../conteudo/falas'
import type { Licao } from '../../conteudo/roteiros'
import { fecharPaineis } from '../../fecharPaineis'
import { BotaoVoz, ControlesDaFala, Legenda } from '../../partes'
import { SeloDeSimulacao } from '../SeloDeSimulacao'
import { encontrar } from './encontrar'
import { useLuz } from './useLuz'

/** Tempo para olhar o item destacado antes de o Capi ir para o próximo. */
const ESPERA_PARA_SEGUIR = 1400
const TOCAVEL = 'button, a, input, [role="radio"]'

/** Luz sobre a tela real, com o Capi explicando cada passo. */
export function Guia({
  licao,
  aoTerminar,
  aoSair,
}: {
  licao: Licao
  aoTerminar: () => void
  aoSair: () => void
}) {
  const navegar = useNavigate()
  const { pathname } = useLocation()
  const [indice, setIndice] = useState(0)
  const passo = licao.passos[indice]!
  const ultimo = indice === licao.passos.length - 1
  const titulo = useRef<HTMLHeadingElement>(null)
  const { vozDoCapi } = usePreferencias()
  const leitura = textoDoPasso(passo)
  const narracao = useNarracao(leitura, { ligada: vozDoCapi, espera: 700 })
  const { estado, palavras } = narracao

  const avancar = useCallback(() => {
    if (ultimo) aoTerminar()
    else setIndice((i) => i + 1)
  }, [ultimo, aoTerminar])

  const { luz, bloqueio, balao, olhar, achou } = useLuz(passo, avancar)
  const pedir = passo.faca && achou

  /** Toca no item destacado pela pessoa, para quem prefere ver antes de fazer. */
  const fazer = () => {
    const alvo = passo.alvo ? encontrar(passo.alvo) : null
    const tocavel = alvo?.matches('button, a')
      ? alvo
      : alvo?.querySelector<HTMLElement>(TOCAVEL)
    if (tocavel) tocavel.click()
    else avancar()
  }

  const voltar = () => {
    // Com uma janela aberta, o passo anterior já não está na tela: recomeça a lição.
    const janela = document.querySelector('[role="dialog"][aria-modal="true"]')
    fecharPaineis()
    setIndice((i) => (janela ? 0 : i - 1))
  }

  useEffect(() => {
    if (pathname !== passo.rota) navegar(passo.rota)
    // Só a troca de passo muda de tela: a pessoa pode ter ido a outro lugar de propósito.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [passo, navegar])

  useEffect(() => {
    titulo.current?.focus({ preventScroll: true })
  }, [passo])

  // Terminada a fala, a visita segue sozinha; quando é a vez da pessoa, o Capi espera.
  useEffect(() => {
    if (estado !== 'fim' || pedir) return
    const seguir = window.setTimeout(avancar, ESPERA_PARA_SEGUIR)
    return () => window.clearTimeout(seguir)
  }, [estado, pedir, avancar])

  useEffect(() => {
    const teclas = (e: KeyboardEvent) => e.key === 'Escape' && aoSair()
    document.addEventListener('keydown', teclas)
    return () => document.removeEventListener('keydown', teclas)
  }, [aoSair])

  return createPortal(
    <div
      data-treino-ativo=''
      className='pointer-events-none fixed inset-0 z-50'
    >
      <div
        ref={bloqueio}
        aria-hidden='true'
        className='pointer-events-auto absolute inset-0'
      />
      <div
        ref={luz}
        aria-hidden='true'
        className='rd-20 pointer-events-none absolute top-0 left-0 shadow-[0_0_0_200vmax_rgb(6_5_60/0.6)]'
      >
        <span className='rd-20 absolute inset-0 border-3 border-[#5fe3d3]' />
        {pedir && (
          <span className='rd-20 animate-aro absolute inset-0 border-3 border-[#5fe3d3]' />
        )}
      </div>
      <div
        ref={balao}
        role='dialog'
        aria-labelledby='treino-titulo'
        aria-describedby='treino-texto'
        className='rd-22 shadow-lift pointer-events-auto absolute top-0 left-0 w-[min(28rem,calc(100vw-1.5rem))] bg-white p-16 opacity-0 transition-[transform,opacity] duration-300 ease-out'
      >
        <div className='flex items-center gap-8'>
          <GraduationCap
            aria-hidden='true'
            className='text-teal-strong size-20 shrink-0'
          />
          <p className='fs-14 text-teal-strong min-w-0 flex-1 truncate font-semibold'>
            {licao.titulo}
          </p>
          <span className='fs-14 font-medium'>
            <span className='sr-only'>Passo </span>
            {indice + 1} de {licao.passos.length}
          </span>
          <span className='-my-10 -mr-8'>
            <BotaoVoz curto />
          </span>
          <button
            type='button'
            onClick={aoSair}
            aria-label='Sair do treinamento'
            className='text-ink -my-10 -mr-10 grid size-44 place-items-center rounded-full hover:bg-[#eef4ff]'
          >
            <X
              aria-hidden='true'
              className='size-20'
            />
          </button>
        </div>
        <span
          aria-hidden='true'
          className='mt-8 block h-6 overflow-hidden rounded-full bg-[#e3e9f7]'
        >
          <span
            className='block h-full rounded-full bg-[#12a698] transition-[width] duration-500 ease-out'
            style={{ width: `${((indice + 1) / licao.passos.length) * 100}%` }}
          />
        </span>
        <SeloDeSimulacao className='mt-10' />
        <div className='mt-10 flex items-start gap-12'>
          <Capi
            fala
            olhar={olhar}
            gesto={
              pedir ? 'apontar' : estado === 'falando' ? 'explicar' : 'calmo'
            }
            className='w-96 shrink-0 sm:w-116'
          />
          <div
            key={indice}
            className='animate-surgir min-w-0'
          >
            <h2
              ref={titulo}
              id='treino-titulo'
              tabIndex={-1}
              className='fs-18.5 leading-24 outline-none'
            >
              {passo.titulo}
            </h2>
            <p
              id='treino-texto'
              className='fs-15.5 text-ink mt-3 leading-21.5'
            >
              <Legenda
                texto={passo.texto}
                palavras={palavras}
              />
            </p>
          </div>
        </div>
        {pedir && (
          <p className='rd-13 fs-15.5 mt-10 flex items-center gap-10 bg-[#e0f7f3] px-13 py-9 font-semibold text-[#00635d]'>
            <Hand
              aria-hidden='true'
              className='animate-flutuar size-21 shrink-0'
            />
            <Legenda
              texto={passo.faca!}
              palavras={palavras}
              inicio={passo.texto.split(' ').length}
            />
          </p>
        )}
        <div className='mt-12 flex items-center gap-2 sm:gap-8'>
          <ControlesDaFala
            narracao={narracao}
            curto
          />
          <span className='flex-1' />
          {indice > 0 && (
            <Botao
              variante='neutro'
              aria-label='Passo anterior'
              className='rd-13 mr-4 size-46 shrink-0 sm:mr-0'
              onClick={voltar}
            >
              <ArrowLeft
                aria-hidden='true'
                className='size-20'
              />
            </Botao>
          )}
          <Botao
            variante={pedir ? 'neutro' : 'primario'}
            className='fs-15.5 rd-13 h-46 shrink-0 gap-8 px-14 sm:px-18'
            onClick={pedir ? fazer : avancar}
          >
            {pedir ? 'Faça por mim' : ultimo ? 'Concluir' : 'Próximo'}
            {!ultimo && !pedir && (
              <ArrowRight
                aria-hidden='true'
                className='size-18'
              />
            )}
          </Botao>
        </div>
      </div>
    </div>,
    document.body,
  )
}
