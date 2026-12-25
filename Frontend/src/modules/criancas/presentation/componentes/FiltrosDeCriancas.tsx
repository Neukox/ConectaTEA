import { Search } from 'lucide-react'
import { comTransicao } from '~/shared/lib/transicao'
import { CampoBusca, Cartao, Seletor } from '~/shared/ui'
import { FiltrosExtras } from '~/shared/ui/Filtros'
import { STATUS_DA_CRIANCA } from '../../domain/crianca'
import { filtrosIniciais, type Filtros } from './filtros'

export function FiltrosDeCriancas({
  filtros,
  aoMudar,
}: {
  filtros: Filtros
  aoMudar: (filtros: Filtros) => void
}) {
  const mudar = (campo: keyof Filtros) => (valor: string) =>
    comTransicao(() => aoMudar({ ...filtros, [campo]: valor }))
  const seletor = 'fs-16.25 rd-16 pl-20 !pr-40'
  return (
    <Cartao
      aria-label='Filtros'
      className='flex flex-wrap items-center gap-10 p-12 lg:h-93 lg:flex-nowrap lg:items-center lg:gap-17 lg:px-20 lg:py-0'
    >
      <CampoBusca
        rotulo='Buscar por nome da criança'
        placeholder='Buscar por nome da criança...'
        icone={Search}
        valor={filtros.busca}
        aoMudar={mudar('busca')}
        className='h-50 min-w-0 flex-1 lg:h-53 lg:w-429 lg:flex-none'
        inputClassName='fs-16 lg:fs-17 rd-16 pr-8 pl-46 lg:pr-12 lg:pl-67'
        iconeClassName='left-14 size-22 lg:left-21 lg:size-26'
      />
      <FiltrosExtras
        ativos={
          [filtros.idade, filtros.status, filtros.metas].filter(Boolean).length
        }
      >
        <Seletor
          rotulo='Idade'
          className='h-50 w-full sm:flex-1 lg:h-53 lg:w-207 lg:flex-none'
          selectClassName={seletor}
          value={filtros.idade}
          onChange={(e) => mudar('idade')(e.target.value)}
        >
          <option value=''>Todas as idades</option>
          <option value='ate5'>Até 5 anos</option>
          <option value='mais5'>6 anos ou mais</option>
        </Seletor>
        <Seletor
          rotulo='Status'
          className='h-50 w-full sm:flex-1 lg:h-53 lg:w-218 lg:flex-none'
          selectClassName={seletor}
          value={filtros.status}
          onChange={(e) => mudar('status')(e.target.value)}
        >
          <option value=''>Todos os status</option>
          {STATUS_DA_CRIANCA.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </Seletor>
        <Seletor
          rotulo='Metas ativas'
          className='h-50 w-full sm:flex-1 lg:h-53 lg:w-246 lg:flex-none'
          selectClassName={seletor}
          value={filtros.metas}
          onChange={(e) => mudar('metas')(e.target.value)}
        >
          <option value=''>Todas as metas</option>
          <option value='ate3'>Até 3 metas ativas</option>
          <option value='mais3'>4 metas ativas ou mais</option>
        </Seletor>
        <button
          type='button'
          onClick={() => aoMudar(filtrosIniciais)}
          className='fs-16.25 text-primary hover:text-primary-strong min-h-44 rounded-md font-medium underline underline-offset-3 lg:mx-auto'
        >
          Limpar filtros
        </button>
      </FiltrosExtras>
    </Cartao>
  )
}
