import { cx } from '~/shared/lib/cx'
import { useTelaPequena } from '~/shared/lib/useTelaPequena'
import { Avatar, Selo, SetaCircular } from '~/shared/ui'
import type { Sessao } from '../../domain/sessao'
import { grade, tipos } from './estilos'
import { Situacao } from './Situacao'

export function LinhaDaSessao({
  sessao,
  primeira,
  ativa,
  nova,
  aoAbrir,
}: {
  sessao: Sessao
  primeira: boolean
  ativa: boolean
  /** Acabou de ser criada: chega com um brilho. */
  nova: boolean
  aoAbrir: () => void
}) {
  const pequena = useTelaPequena()
  const tipo = tipos[sessao.tipo]
  return (
    <div
      role='row'
      data-treino={primeira ? 'sessao' : undefined}
      style={{ viewTransitionName: `sessao-${sessao.id}` }}
      aria-selected={ativa}
      className={cx(
        'group rd-14 relative grid min-h-74 grid-cols-[3.25rem_minmax(0,1fr)_auto_auto] items-center gap-x-7 border px-5 py-8 transition-colors sm:grid-cols-[4.25rem_minmax(0,1fr)_minmax(0,1fr)_auto_auto] sm:gap-x-10 sm:px-8 lg:h-73.5 lg:gap-0 lg:py-0',
        nova && 'animate-novo',
        grade,
        ativa
          ? 'border-transparent border-b-[#e9effa] lg:border-[#9fcbf7] lg:bg-[linear-gradient(90deg,#e9f5ff,#cfe7fd)]'
          : 'border-transparent border-b-[#e9effa] hover:bg-[#f5faff]',
      )}
    >
      <div
        role='cell'
        className='flex items-center max-lg:order-2'
      >
        <Avatar
          src={sessao.foto}
          className='size-44 lg:size-48'
        />
        <div className='ml-10 min-w-0 whitespace-nowrap lg:ml-14'>
          <p className='fs-15.5 text-navy truncate leading-21 font-semibold tracking-[-0.025em]'>
            {sessao.crianca}
          </p>
          <p className='fs-14.25 truncate leading-22'>
            <span className='max-lg:hidden'>{sessao.anos} anos</span>
            <span className='truncate lg:hidden'>{tipo.linhas.join(' ')}</span>
          </p>
        </div>
      </div>
      <div
        role='cell'
        className='fs-14.75 leading-21.5 max-lg:hidden'
      >
        <p>{sessao.data}</p>
        <p>{sessao.dia}</p>
      </div>
      <p
        role='cell'
        className='fs-16.25 font-medium text-[#10127a] max-lg:order-1 max-lg:text-center max-lg:font-bold'
      >
        {sessao.hora}
        <span className='fs-13.5 text-body block leading-18 font-medium lg:hidden'>
          {sessao.dia}
        </span>
      </p>
      <div
        role='cell'
        className='flex items-center max-lg:order-2 max-sm:hidden'
      >
        <Avatar
          src={sessao.prof.foto}
          className='size-48'
        />
        <div className='ml-10 whitespace-nowrap'>
          <p className='fs-14.25 leading-21 font-medium tracking-[-0.025em] text-[#1c237f]'>
            {sessao.prof.nome}
          </p>
          <p
            className={cx(
              'leading-21',
              sessao.prof.area.length > 15
                ? 'fs-13 tracking-[-0.03em]'
                : 'fs-14.25',
            )}
          >
            {sessao.prof.area}
          </p>
        </div>
      </div>
      <div
        role='cell'
        className='flex items-center max-lg:hidden'
      >
        <Selo
          tom={tipo.tom}
          icone={tipo.icone}
          className={cx('size-47', tipo.tom === 'roxo' && 'bg-[#f3eaff]')}
        />
        <p className='fs-14 ml-10 leading-20.5 whitespace-nowrap'>
          {tipo.linhas[0]}
          <br />
          {tipo.linhas[1]}
        </p>
      </div>
      <div
        role='cell'
        className='max-lg:order-3'
      >
        <Situacao
          sessao={sessao}
          curta={pequena}
          className={cx(
            'fs-14 h-32 px-11 lg:h-34 lg:px-13',
            sessao.status === 'Agendada' && 'max-sm:hidden',
          )}
        />
      </div>
      <div
        role='cell'
        className='ml-auto max-lg:order-4'
      >
        <button
          type='button'
          aria-label={`Ver sessão de ${sessao.crianca}, ${sessao.dia} às ${sessao.hora}`}
          onClick={aoAbrir}
          className='grid place-items-center rounded-full after:absolute after:inset-0'
        >
          <SetaCircular className='size-37' />
        </button>
      </div>
    </div>
  )
}
