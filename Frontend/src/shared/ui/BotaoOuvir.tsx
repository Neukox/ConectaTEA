import { RotateCcw, Volume2 } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { carregar, type useVoz } from '~/shared/voz'

/**
 * Lê um texto em voz alta. O alto-falante convida a ouvir; enquanto o som toca, ondas mostram que há
 * uma fala em andamento e o botão passa a parar.
 */
export function BotaoOuvir({
  voz,
  texto,
  className,
  'data-treino': treino,
}: {
  voz: ReturnType<typeof useVoz>
  texto: string
  className?: string
  'data-treino'?: string
}) {
  const lendo = voz.falando === texto
  const ouvido = voz.ouvido === texto
  return (
    <button
      type='button'
      data-treino={treino}
      onPointerEnter={() => void carregar().catch(() => {})}
      onClick={() => (lendo ? voz.parar() : voz.falar(texto))}
      className={cx(
        'fs-15 inline-flex shrink-0 items-center gap-9 font-semibold transition-colors',
        className,
      )}
    >
      {lendo ? (
        <span
          aria-hidden='true'
          className='flex h-18 w-20 items-center justify-center gap-3'
        >
          {[0, 1, 2, 3].map((n) => (
            <span
              key={n}
              className='animate-onda h-full w-3 rounded-full bg-[#0b8a7f]'
              style={{ animationDelay: `${n * 150}ms` }}
            />
          ))}
        </span>
      ) : ouvido ? (
        <RotateCcw
          aria-hidden='true'
          className='size-19'
        />
      ) : (
        <Volume2
          aria-hidden='true'
          className='size-20'
        />
      )}
      {lendo ? 'Parar' : ouvido ? 'Repetir' : 'Ouvir'}
    </button>
  )
}
