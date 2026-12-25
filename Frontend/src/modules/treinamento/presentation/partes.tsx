import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { mudarPreferencias, usePreferencias } from '~/shared/lib/preferencias'
import type { EstadoDaNarracao, useNarracao } from '~/shared/voz/useNarracao'

/** Texto que se acende no ritmo da voz. Leitores de tela recebem a fala inteira. */
export function Legenda({
  texto,
  palavras,
  inicio = 0,
  clara = false,
}: {
  texto: string
  /** Total de palavras já ditas na narração. */
  palavras: number
  /** Posição da primeira palavra deste texto dentro da narração. */
  inicio?: number
  clara?: boolean
}) {
  return (
    <>
      <span className='sr-only'>{texto}</span>
      <span aria-hidden='true'>
        {texto.split(' ').map((p, i) => (
          <span
            key={i}
            className={cx(
              'transition-colors duration-200',
              inicio + i < palavras
                ? clara
                  ? 'text-white'
                  : 'text-navy'
                : clara
                  ? 'text-[#a9b6e6]'
                  : 'text-[#6670a5]',
            )}
          >
            {p}{' '}
          </span>
        ))}
      </span>
    </>
  )
}

const comPausa: EstadoDaNarracao[] = [
  'falando',
  'pausada',
  'fim',
  'segura',
  'esperando',
]

/** Repetir e pausar a fala. */
export function ControlesDaFala({
  narracao,
  clara = false,
  curto = false,
}: {
  narracao: ReturnType<typeof useNarracao>
  clara?: boolean
  curto?: boolean
}) {
  const { estado, repetir, alternarPausa } = narracao
  const parada = estado === 'pausada' || estado === 'segura'
  const botao = cx(
    'rd-13 fs-15 inline-flex h-46 min-w-46 shrink-0 items-center justify-center gap-8 px-8 font-semibold transition-colors sm:px-11',
    clara
      ? 'text-white hover:bg-white/15'
      : 'text-primary-strong hover:bg-[#eef4ff]',
  )
  if (estado === 'muda') return null
  return (
    <>
      <button
        type='button'
        onClick={repetir}
        className={botao}
      >
        {estado === 'bloqueada' ? (
          <Volume2
            aria-hidden='true'
            className='size-20'
          />
        ) : (
          <RotateCcw
            aria-hidden='true'
            className='size-19'
          />
        )}
        {estado === 'bloqueada' ? 'Ouvir' : 'Repetir'}
      </button>
      {comPausa.includes(estado) && (
        <button
          type='button'
          onClick={alternarPausa}
          aria-label={parada ? 'Continuar' : 'Pausar'}
          className={botao}
        >
          {parada ? (
            <Play
              aria-hidden='true'
              className='size-19 fill-current'
            />
          ) : (
            <Pause
              aria-hidden='true'
              className='size-19 fill-current'
            />
          )}
          {!curto && (parada ? 'Continuar' : 'Pausar')}
        </button>
      )}
    </>
  )
}

/** Liga e desliga a voz. O ícone e o nome mostram como ela está agora. */
export function BotaoVoz({
  clara = false,
  curto = false,
}: {
  clara?: boolean
  curto?: boolean
}) {
  const { vozDoCapi } = usePreferencias()
  const Icone = vozDoCapi ? Volume2 : VolumeX
  return (
    <button
      type='button'
      aria-pressed={vozDoCapi}
      aria-label='Voz do Capi'
      title={vozDoCapi ? 'Voz ligada' : 'Voz desligada'}
      onClick={() => mudarPreferencias({ vozDoCapi: !vozDoCapi })}
      className={cx(
        'fs-15 inline-flex h-44 min-w-44 shrink-0 items-center justify-center gap-8 rounded-full px-10 font-semibold transition-colors',
        clara ? 'text-white hover:bg-white/15' : 'text-ink hover:bg-[#eef4ff]',
      )}
    >
      <Icone
        aria-hidden='true'
        className='size-20'
      />
      {!curto && (vozDoCapi ? 'Voz ligada' : 'Voz desligada')}
    </button>
  )
}
