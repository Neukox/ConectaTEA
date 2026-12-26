import { Trash2 } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import type { Recado } from '../../domain/missao'

/** Os recados da família em ordem, como em uma conversa. */
export const ListaDeRecados = ({
  recados,
  aoApagar,
  className,
}: {
  recados: Recado[]
  /** Ausente para quem só lê. */
  aoApagar?: (recado: Recado) => void
  className?: string
}) => (
  <ul
    aria-label='Recados da família'
    className={cx('grid gap-10', className)}
  >
    {recados.map((recado) => (
      <li
        key={recado.id}
        className='rd-15 animate-surgir flex items-start gap-8 bg-[#f6f1ff] py-10 pr-8 pl-15'
      >
        <div className='min-w-0 flex-1'>
          <p className='fs-14 leading-19'>
            <strong className='text-navy font-semibold'>
              {recado.quem ?? 'Família'}
            </strong>{' '}
            · {recado.dia}, {recado.hora}
          </p>
          <p className='fs-15.5 text-ink mt-2 leading-21 break-words whitespace-pre-line'>
            {recado.texto}
          </p>
        </div>
        {aoApagar && recado.podeApagar && (
          <button
            type='button'
            aria-label={`Apagar recado: ${recado.texto}`}
            onClick={() => aoApagar(recado)}
            className='grid size-44 shrink-0 place-items-center rounded-full text-[#6a73ae] transition-colors hover:bg-[#ebe0ff]'
          >
            <Trash2
              aria-hidden='true'
              className='size-18'
            />
          </button>
        )}
      </li>
    ))}
  </ul>
)
