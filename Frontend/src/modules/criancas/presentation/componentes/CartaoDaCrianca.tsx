import { ChevronRight, Clock } from 'lucide-react'
import { fichaDe } from '~/shared/config/rotas'
import { contar } from '~/shared/lib/texto'
import { cx } from '~/shared/lib/cx'
import { diaCurto, diaPorExtenso } from '~/shared/lib/datas'
import { Avatar, BotaoLink, Cartao, Etiqueta, Selo } from '~/shared/ui'
import { CalendarSolidIcon, PersonIcon, TargetIcon } from '~/shared/ui/icones'
import type { Crianca } from '../../domain/crianca'

const SEM_DATA = 'Sem data marcada'
const divisor = 'lg:border-l lg:border-line'

/** Foto com um anel que mostra quantas metas já foram concluídas. */
function AneldeMetas({ crianca }: { crianca: Crianca }) {
  const parte = crianca.total
    ? (crianca.total - crianca.ativas) / crianca.total
    : 0
  return (
    <span
      className='relative shrink-0'
      title={`${crianca.total - crianca.ativas} de ${crianca.total} metas concluídas`}
    >
      <Avatar
        src={crianca.foto}
        className='size-64 lg:size-108'
      />
      <svg
        viewBox='0 0 100 100'
        aria-hidden='true'
        className='absolute -inset-4 -rotate-90'
      >
        <circle
          cx='50'
          cy='50'
          r='47.5'
          fill='none'
          stroke='#dbe7fb'
          strokeWidth='4'
        />
        {parte > 0 && (
          <circle
            cx='50'
            cy='50'
            r='47.5'
            fill='none'
            stroke='#12a698'
            strokeWidth='4'
            strokeLinecap='round'
            pathLength='1'
            strokeDasharray={`${parte} 2`}
            className='animate-anel'
          />
        )}
      </svg>
    </span>
  )
}

/** Uma criança acompanhada, com metas e próxima sessão. */
export function CartaoDaCrianca({
  crianca,
  nova,
}: {
  crianca: Crianca
  /** Acabou de entrar na lista: chega com um brilho. */
  nova: boolean
}) {
  const { proxima } = crianca
  return (
    <Cartao
      aria-label={crianca.nome}
      className={cx(
        'eleva relative flex items-center gap-8 p-12 lg:grid lg:h-143 lg:grid-cols-[21.5rem_14.75rem_12.75rem_minmax(0,1fr)_auto] lg:gap-0 lg:p-0 lg:pr-18 lg:pl-19',
        nova && 'animate-novo',
      )}
    >
      <div className='flex w-full min-w-0 items-center gap-14 lg:gap-19'>
        <AneldeMetas crianca={crianca} />
        <div className='min-w-0 lg:-mt-1'>
          <h2 className='fs-18.5 lg:fs-23.5 leading-24 lg:leading-28'>
            {crianca.nome}
          </h2>
          <p className='fs-15 lg:fs-18.25 leading-21 lg:leading-26'>
            {crianca.idade}
            <span className='lg:hidden'>
              {' '}
              · {contar(crianca.ativas, 'meta', 'metas')}
            </span>
          </p>
          <p className='fs-15 text-primary-strong flex items-center gap-6 leading-22 font-medium lg:hidden'>
            <Clock
              aria-hidden='true'
              className='size-15 shrink-0'
            />
            <span className='truncate'>
              {proxima ? `${diaCurto(proxima.dia)}, ${proxima.hora}` : SEM_DATA}
            </span>
          </p>
          <Etiqueta
            tom={crianca.tom}
            ponto
            className='fs-16 mt-9 h-35 pr-14 pl-12 max-lg:hidden'
          >
            {crianca.status}
          </Etiqueta>
        </div>
      </div>
      <div
        className={cx('hidden w-full gap-16 lg:flex lg:h-94 lg:pl-20', divisor)}
      >
        <PersonIcon className='text-primary mt-2 size-23 shrink-0' />
        <div>
          <h3 className='fs-15.75 leading-24 font-semibold'>
            Principais áreas
          </h3>
          <ul className='fs-15.5 mt-8 leading-25.5'>
            {crianca.areas.slice(0, 2).map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className={cx('hidden w-full lg:block lg:h-94 lg:pl-22', divisor)}>
        <h3 className='fs-15.75 flex items-center gap-14 font-semibold lg:-mt-6'>
          <Selo
            tom='teal'
            icone={TargetIcon}
            className='size-39'
          />
          Metas ativas
        </h3>
        <p className='fs-15.75 leading-24 lg:pl-5'>
          <strong className='fs-29 text-navy mt-1 block leading-36 font-extrabold'>
            {crianca.ativas}
          </strong>
          de {contar(crianca.total, 'meta', 'metas')} no total
        </p>
      </div>
      <div
        className={cx(
          'hidden w-full lg:block lg:h-94 lg:pr-16 lg:pl-26',
          divisor,
        )}
      >
        <h3 className='fs-15.75 flex items-center gap-15 font-semibold lg:-mt-6'>
          <Selo
            tom='roxo'
            icone={CalendarSolidIcon}
            className='size-39'
          />
          Próxima sessão
        </h3>
        <p className='fs-16 mt-1 flex gap-7 font-medium tracking-[-0.025em] text-[#0a5cf0]'>
          <span className='flex h-39 items-center rounded-full bg-[#e6f2ff] px-12 whitespace-nowrap'>
            {proxima ? diaPorExtenso(proxima.dia) : SEM_DATA}
          </span>
          {proxima && (
            <span className='flex h-39 shrink-0 items-center gap-8 rounded-full bg-[#e6f2ff] px-12'>
              <Clock
                aria-hidden='true'
                className='size-18'
              />
              {proxima.hora}
            </span>
          )}
        </p>
        <p className='fs-15.75 mt-8 leading-24 lg:pl-5'>
          {proxima?.titulo ?? 'Nenhuma sessão agendada'}
        </p>
      </div>
      <BotaoLink
        to={fichaDe('profissional', crianca.id)}
        aria-label={`Ver perfil de ${crianca.nome}`}
        variante='neutro'
        cobreCartao
        className='fs-16.5 rd-16 group text-primary h-44 w-44 shrink-0 gap-18 max-lg:rounded-full lg:ml-auto lg:h-55 lg:w-141'
      >
        <span className='max-lg:hidden'>Ver perfil</span>
        <ChevronRight
          aria-hidden='true'
          strokeWidth={2.5}
          className='size-20 transition-transform group-hover:translate-x-3'
        />
      </BotaoLink>
    </Cartao>
  )
}
