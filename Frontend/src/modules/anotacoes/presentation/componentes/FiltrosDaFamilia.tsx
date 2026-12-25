import {
  CalendarDays,
  ChevronDown,
  Search,
  Tag,
  UsersRound,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { cx } from '~/shared/lib/cx'
import { mesDeAno } from '~/shared/lib/datas'
import { CampoBusca, Cartao, type Icone } from '~/shared/ui'
import { FiltrosExtras } from '~/shared/ui/Filtros'
import type { AnotacaoCompartilhada } from '../../domain/anotacao'

function Filtro({
  rotulo,
  icone: Icon,
  valor,
  aoMudar,
  className,
  children,
}: {
  rotulo: string
  icone: Icone
  valor: string
  aoMudar: (v: string) => void
  className?: string
  children: ReactNode
}) {
  return (
    <label
      className={cx(
        'rd-13 border-line hover:border-line-strong has-focus-visible:outline-primary relative block h-51 w-full border bg-white transition-colors has-focus-visible:outline-3 sm:flex-1 lg:flex-none',
        className,
      )}
    >
      <Icon
        className='pointer-events-none absolute top-11 left-15 size-28 text-[#1c1fa3]'
        strokeWidth={2}
      />
      <span className='fs-14 pointer-events-none absolute top-6 left-60 leading-20'>
        {rotulo}
      </span>
      <select
        value={valor}
        onChange={(e) => aoMudar(e.target.value)}
        className='fs-15.25 rd-13 text-ink size-full appearance-none bg-transparent pt-19 pr-34 pl-60 outline-none'
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden='true'
        strokeWidth={2.6}
        className='text-primary pointer-events-none absolute top-17 right-15 size-18'
      />
    </label>
  )
}

export function FiltrosDaFamilia({
  busca,
  aoBuscar,
  periodo,
  autor,
  tema,
  aoMudarPeriodo,
  aoMudarAutor,
  aoMudarTema,
  anotacoes,
}: {
  busca: string
  aoBuscar: (valor: string) => void
  periodo: string
  autor: string
  tema: string
  aoMudarPeriodo: (valor: string) => void
  aoMudarAutor: (valor: string) => void
  aoMudarTema: (valor: string) => void
  anotacoes: AnotacaoCompartilhada[]
}) {
  const meses = [...new Set(anotacoes.map((a) => a.mes))]
  const autores = [...new Set(anotacoes.map((a) => a.autor))]
  const temas = [
    ...new Set(anotacoes.flatMap((a) => a.temas.map((t) => t.nome))),
  ]
  return (
    <Cartao
      aria-label='Filtros'
      className='atraso-1 animate-surgir flex flex-wrap items-center gap-10 p-12 lg:mt-18 lg:h-82 lg:flex-nowrap lg:items-center lg:gap-16 lg:py-0 lg:pr-18 lg:pl-18'
    >
      <CampoBusca
        rotulo='Buscar nas anotações compartilhadas'
        placeholder='Buscar anotações...'
        icone={Search}
        valor={busca}
        aoMudar={aoBuscar}
        className='h-50 min-w-0 flex-1 lg:h-51 lg:w-476 lg:flex-none'
        inputClassName='fs-15.75 rd-13 pr-10 pl-52'
        iconeClassName='left-14 size-25'
      />
      <FiltrosExtras ativos={[periodo, autor, tema].filter(Boolean).length}>
        <Filtro
          rotulo='Período'
          icone={CalendarDays}
          valor={periodo}
          aoMudar={aoMudarPeriodo}
          className='lg:w-249'
        >
          <option value=''>Todos os períodos</option>
          {meses.map((mes) => (
            <option
              key={mes}
              value={mes}
            >
              {mesDeAno(mes)}
            </option>
          ))}
        </Filtro>
        <Filtro
          rotulo='Profissional'
          icone={UsersRound}
          valor={autor}
          aoMudar={aoMudarAutor}
          className='lg:w-256'
        >
          <option value=''>Todos os profissionais</option>
          {autores.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </Filtro>
        <Filtro
          rotulo='Tema'
          icone={Tag}
          valor={tema}
          aoMudar={aoMudarTema}
          className='lg:w-275'
        >
          <option value=''>Todos os temas</option>
          {temas.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </Filtro>
      </FiltrosExtras>
    </Cartao>
  )
}
