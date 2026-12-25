import { ArrowLeft, ArrowRight, CirclePlay } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { Botao } from '~/shared/ui'
import type { EstadoDaNarracao } from '~/shared/voz/useNarracao'
import type { IdDaCena } from '../conteudo/falas'
import { ControlesDaFala, Legenda } from '../partes'

export function ControlesDaApresentacao({
  cena,
  palavras,
  ultima,
  aoVisitar,
  aoFechar,
  narracao,
  cenas,
  indice,
  aoMudarCena,
}: {
  cena: { id: IdDaCena; fala: string }
  palavras: number
  ultima: boolean
  aoVisitar: () => void
  aoFechar: () => void
  narracao: {
    estado: EstadoDaNarracao
    palavras: number
    repetir: () => void
    alternarPausa: () => void
  }
  cenas: { id: IdDaCena; fala: string }[]
  indice: number
  aoMudarCena: (valor: number) => void
}) {
  return (
    <div className='baixa:pt-10 baixa:pb-10 sticky bottom-0 shrink-0 bg-[linear-gradient(transparent,#e9f7fa_22%)] px-16 pt-24 pb-18 sm:pb-28'>
      <p
        aria-live='polite'
        className='fs-20 baixa:fs-17.5 sm:fs-27 mx-auto flex min-h-[4.2em] max-w-900 items-center justify-center text-center leading-[1.4] font-semibold text-balance sm:min-h-[2.8em]'
      >
        <span key={cena.id}>
          <Legenda
            texto={cena.fala}
            palavras={palavras}
          />
        </span>
      </p>
      {ultima ? (
        <div className='mx-auto mt-10 grid max-w-640 gap-8 sm:grid-cols-2'>
          <Botao
            className='fs-17.5 rd-16 baixa:h-50 h-56 gap-10 sm:order-2'
            onClick={aoVisitar}
          >
            <CirclePlay
              aria-hidden='true'
              className='size-24'
            />
            Fazer a visita guiada
          </Botao>
          <Botao
            variante='neutro'
            className='fs-16.5 rd-16 baixa:h-46 h-52 sm:h-56'
            onClick={aoFechar}
          >
            Explorar por conta própria
          </Botao>
        </div>
      ) : null}
      <div className='baixa:mt-4 mx-auto mt-10 flex max-w-640 flex-wrap items-center gap-4'>
        <ControlesDaFala
          narracao={narracao}
          curto
        />
        <span
          aria-hidden='true'
          className='order-first flex w-full justify-center gap-7 pb-6 sm:order-none sm:mx-auto sm:w-auto sm:pb-0'
        >
          {cenas.map((c, i) => (
            <span
              key={c.id}
              className={cx(
                'h-8 rounded-full transition-all duration-500',
                i === indice
                  ? 'bg-primary w-28'
                  : i < indice
                    ? 'w-8 bg-[#7fb6ff]'
                    : 'w-8 bg-[#c3d3f0]',
              )}
            />
          ))}
        </span>
        {indice > 0 && (
          <Botao
            variante='neutro'
            aria-label='Cena anterior'
            className='rd-14 ml-auto size-48 sm:ml-0'
            onClick={() => aoMudarCena(indice - 1)}
          >
            <ArrowLeft
              aria-hidden='true'
              className='size-20'
            />
          </Botao>
        )}
        {!ultima && (
          <Botao
            className={cx(
              'fs-16 rd-14 h-48 gap-8 px-14 sm:px-18',
              indice === 0 && 'ml-auto sm:ml-0',
            )}
            onClick={() => aoMudarCena(indice + 1)}
          >
            Continuar
            <ArrowRight
              aria-hidden='true'
              className='size-19'
            />
          </Botao>
        )}
      </div>
    </div>
  )
}
