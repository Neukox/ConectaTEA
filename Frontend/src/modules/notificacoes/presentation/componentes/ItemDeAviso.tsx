import { cx } from '~/shared/lib/cx'
import { Selo, SetaCircular } from '~/shared/ui'
import { Realce } from '~/shared/ui/Realce'
import type { AvisoDaFamilia } from '../../domain/notificacao'
import { estiloDoAviso } from './estilos'

const alturas = [
  'lg:min-h-118',
  'lg:min-h-119',
  'lg:min-h-121',
  'lg:min-h-131',
  'lg:min-h-109',
]

export function ItemDeAviso({
  aviso,
  posicao,
  aoAbrir,
}: {
  aviso: AvisoDaFamilia
  /** Lugar na lista. */
  posicao: number
  aoAbrir: () => void
}) {
  return (
    <li
      data-treino={posicao === 0 ? 'aviso' : undefined}
      style={{ viewTransitionName: `aviso-${aviso.id}` }}
      className={cx(
        'group linha-interativa rd-18 border-line relative flex items-start gap-10 border p-12 lg:gap-0 lg:py-0 lg:pr-24 lg:pl-9',
        alturas[posicao % alturas.length],
      )}
    >
      <span
        className={cx(
          'mt-15 size-13 shrink-0 rounded-full transition duration-500 lg:mt-54',
          aviso.lida ? 'scale-0' : 'bg-primary',
        )}
      />
      <span className='sr-only'>{aviso.lida ? 'Lida' : 'Não lida'}</span>
      <Selo
        {...estiloDoAviso[aviso.tipo]}
        className='size-44 lg:mt-20 lg:ml-14 lg:size-71'
      />
      <div className='min-w-0 flex-1 lg:mt-20 lg:ml-27'>
        <h2 className='fs-16.5 lg:fs-19.25 leading-21 lg:leading-27'>
          <button
            type='button'
            onClick={aoAbrir}
            className='text-left after:absolute after:inset-0'
          >
            {aviso.titulo}
          </button>
        </h2>
        <p className='fs-15 lg:fs-16.75 [&_strong]:text-ink mt-3 leading-20 max-lg:line-clamp-2 lg:leading-22 [&_strong]:font-medium'>
          {aviso.texto.map((t) => (
            <span
              key={t}
              className='lg:block'
            >
              <Realce texto={t} />{' '}
            </span>
          ))}
        </p>
        {aviso.nota && (
          <p className='fs-15.25 leading-21 max-lg:hidden'>{aviso.nota}</p>
        )}
        <p className='fs-14.5 lg:fs-15.5 mt-3 lg:absolute lg:top-20 lg:right-29 lg:mt-0'>
          {aviso.dia}
          <span
            aria-hidden='true'
            className='mx-12'
          >
            •
          </span>
          {aviso.hora}
        </p>
      </div>
      <SetaCircular className='size-42 self-center border-none !bg-[#e6f1fe] max-lg:hidden lg:mt-55 lg:self-start' />
    </li>
  )
}
