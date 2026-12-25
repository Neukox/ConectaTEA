import { CalendarCheck2, UserRound } from 'lucide-react'
import { Link } from 'react-router'
import { fichaDe } from '~/shared/config/rotas'
import { folhinha } from '~/shared/lib/datas'
import { Cartao, EstadoVazio, SetaCircular } from '~/shared/ui'
import type { ProximaSessao } from '../../domain/painel'
import { Titulo } from './Titulo'

export function SessaoSeguinte({
  crianca,
  sessao,
}: {
  /** Id da criança. */
  crianca: string
  sessao: ProximaSessao | null
}) {
  return (
    <Cartao
      data-treino='proxima-sessao'
      className='atraso-1 animate-surgir px-12 pt-10 pb-12 lg:h-201 lg:px-16 lg:pb-14'
    >
      <Titulo
        icone={CalendarCheck2}
        tom='teal'
        titulo='Próxima sessão'
        texto='Sessão informada pelo profissional.'
      />
      {sessao ? (
        <Dia
          crianca={crianca}
          sessao={sessao}
        />
      ) : (
        <EstadoVazio>Nenhuma sessão marcada.</EstadoVazio>
      )}
    </Cartao>
  )
}

function Dia({ crianca, sessao }: { crianca: string; sessao: ProximaSessao }) {
  const { semana, numero, mes } = folhinha(sessao.data)
  return (
    <Link
      to={fichaDe('responsavel', crianca)}
      className='group eleva rd-16 mt-8 flex items-center bg-[linear-gradient(100deg,#edfaf9,#effdfb)] py-9 pr-15 pl-12 lg:mt-11 lg:h-110'
    >
      <time
        dateTime={sessao.data}
        className='rd-13 text-navy grid h-86 w-72 shrink-0 content-center bg-[#e6f0fd] text-center lg:h-92 lg:w-85'
      >
        <span className='fs-15.75 leading-24'>{semana}</span>
        <span className='fs-29.5 leading-32 font-extrabold'>{numero}</span>
        <span className='fs-15.75 text-ink leading-22'>{mes}</span>
      </time>
      <span className='ml-14 min-w-0 lg:ml-21'>
        <span className='fs-17 text-navy block leading-24 font-semibold'>
          {sessao.titulo}
        </span>
        <span className='fs-16.25 block leading-24'>{sessao.horario}</span>
        <span className='flex items-center gap-12'>
          <UserRound
            aria-hidden='true'
            className='size-25 text-[#5059ac]'
          />
          <span>
            <span className='fs-15.75 block leading-20'>
              {sessao.profissional}
            </span>
            <span className='fs-14 block leading-17'>{sessao.area}</span>
          </span>
        </span>
      </span>
      <SetaCircular className='ml-auto size-36 border-none !bg-[#e3effe] lg:size-43' />
    </Link>
  )
}
