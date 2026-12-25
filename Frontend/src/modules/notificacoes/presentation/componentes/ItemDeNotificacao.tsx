import { cx } from '~/shared/lib/cx'
import { Avatar, Selo, SetaCircular } from '~/shared/ui'
import { Realce } from '~/shared/ui/Realce'
import type { NotificacaoDaEquipe } from '../../domain/notificacao'
import { estiloDaNotificacao } from './estilos'

const alturas = [
  'lg:min-h-120',
  'lg:min-h-108',
  'lg:min-h-123',
  'lg:min-h-106',
  'lg:min-h-96',
  'lg:min-h-97',
]

export function ItemDeNotificacao({
  notificacao,
  posicao,
  ultima,
  aoAbrir,
}: {
  notificacao: NotificacaoDaEquipe
  /** Lugar na lista. */
  posicao: number
  ultima: boolean
  aoAbrir: () => void
}) {
  const primeira = posicao === 0
  return (
    <li
      style={{ viewTransitionName: `aviso-${notificacao.id}` }}
      className={cx(
        'group linha-interativa border-line relative flex items-start gap-10 border px-10 py-12 lg:gap-0 lg:py-0 lg:pl-0',
        primeira && 'rounded-t-2xl',
        ultima && 'rounded-b-2xl',
        !primeira && 'border-t-0',
        alturas[posicao % alturas.length],
      )}
    >
      <span
        className={cx(
          'mt-14 size-11 shrink-0 self-start rounded-full transition duration-500 lg:mt-0 lg:ml-13 lg:size-16 lg:self-center',
          notificacao.lida ? 'scale-75 bg-[#cfd8f3]' : 'bg-primary',
        )}
      >
        <span className='sr-only'>
          {notificacao.lida ? 'Lida' : 'Não lida'}
        </span>
      </span>
      <Selo
        {...estiloDaNotificacao[notificacao.tipo]}
        className='size-42 lg:ml-17 lg:size-70 lg:self-center'
      />
      <Avatar
        src={notificacao.foto}
        className='hidden size-55 lg:mt-18 lg:ml-21 lg:block'
      />
      <div className='min-w-0 flex-1 lg:mt-17 lg:ml-21'>
        <h2 className='fs-15.5 lg:fs-17 leading-21 font-normal text-[#12147c]'>
          <button
            type='button'
            onClick={aoAbrir}
            className='text-left after:absolute after:inset-0'
          >
            {notificacao.titulo.map((t) => (
              <span
                key={t}
                className='lg:block'
              >
                <Realce texto={t} />{' '}
              </span>
            ))}
          </button>
        </h2>
        <p className='fs-15 mt-4 leading-19 max-lg:hidden'>
          {notificacao.texto.map((t) => (
            <span
              key={t}
              className='lg:block'
            >
              {t}{' '}
            </span>
          ))}
        </p>
        <p className='fs-14.25 mt-3 lg:absolute lg:top-17 lg:right-73 lg:mt-0'>
          {notificacao.dia}
          <span
            aria-hidden='true'
            className='mx-9'
          >
            •
          </span>
          {notificacao.hora}
        </p>
      </div>
      <SetaCircular className='size-39 self-center max-lg:hidden' />
    </li>
  )
}
