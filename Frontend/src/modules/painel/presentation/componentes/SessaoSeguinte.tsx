import { CalendarCheck2, UserRound } from 'lucide-react'
import { Link } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { emData } from '~/shared/lib/datas'
import { Cartao, SetaCircular } from '~/shared/ui'
import type { ProximaSessao } from '../../domain/painel'
import { Titulo } from './Titulo'

/** Partes curtas da data, em maiúsculas: `QUI`, `MAI`. */
const curta = (iso: string, parte: Intl.DateTimeFormatOptions) =>
  emData(iso).toLocaleDateString('pt-BR', parte).replace('.', '').toUpperCase()

export function SessaoSeguinte({ sessao }: { sessao: ProximaSessao }) {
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
      <Link
        to={rotas.resp.crianca}
        className='group eleva rd-16 mt-8 flex items-center bg-[linear-gradient(100deg,#edfaf9,#effdfb)] py-9 pr-15 pl-12 lg:mt-11 lg:h-110'
      >
        <time
          dateTime={sessao.data}
          className='rd-13 text-navy grid h-86 w-72 shrink-0 content-center bg-[#e6f0fd] text-center lg:h-92 lg:w-85'
        >
          <span className='fs-15.75 leading-24'>
            {curta(sessao.data, { weekday: 'short' })}
          </span>
          <span className='fs-29.5 leading-32 font-extrabold'>
            {emData(sessao.data).getDate()}
          </span>
          <span className='fs-15.75 text-ink leading-22'>
            {curta(sessao.data, { month: 'short' })}
          </span>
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
    </Cartao>
  )
}
