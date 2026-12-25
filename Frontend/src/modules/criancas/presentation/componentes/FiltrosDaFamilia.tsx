import { Search } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { CampoBusca, Cartao, Seletor } from '~/shared/ui'
import { FiltrosExtras } from '~/shared/ui/Filtros'
import { BarsSolidIcon, GroupIcon } from '~/shared/ui/icones'
import type { CriancaDaFamilia } from '../../domain/crianca'

export function FiltrosDaFamilia({
  busca,
  aoBuscar,
  idade,
  profissional,
  soAcompanhamento,
  criancas,
  aoMudarIdade,
  aoMudarProfissional,
  aoMudarAcompanhamento,
}: {
  busca: string
  aoBuscar: (valor: string) => void
  idade: string
  profissional: string
  soAcompanhamento: boolean
  criancas: CriancaDaFamilia[]
  aoMudarIdade: (valor: string) => void
  aoMudarProfissional: (valor: string) => void
  aoMudarAcompanhamento: (valor: boolean) => void
}) {
  const emAcompanhamento = criancas.filter(
    (c) => c.status === 'Em acompanhamento',
  )
  const profissionais = [
    ...new Set(criancas.flatMap((c) => c.profissionais.map(([nome]) => nome))),
  ].sort((a, b) => a.localeCompare(b, 'pt-BR'))
  const seletor = 'fs-15.75 rd-18 pl-21'
  const filtro = (ativo: boolean) =>
    cx(
      'fs-15.75 rd-18 inline-flex h-55 items-center justify-center whitespace-nowrap transition-colors',
      ativo
        ? 'text-primary-strong bg-[#d6e6fe] font-semibold'
        : 'border-line text-ink hover:border-line-strong border bg-white',
    )
  return (
    <Cartao
      aria-label='Filtros'
      className='flex flex-wrap items-center gap-10 p-12 lg:h-101 lg:flex-nowrap lg:items-center lg:gap-14 lg:py-0 lg:pr-18 lg:pl-22'
    >
      <CampoBusca
        rotulo='Buscar pelo nome da criança'
        placeholder='Buscar pelo nome da criança...'
        icone={Search}
        valor={busca}
        aoMudar={aoBuscar}
        className='h-50 min-w-0 flex-1 lg:mr-3 lg:h-55 lg:w-543 lg:flex-none'
        inputClassName='fs-16 lg:fs-19 rd-18 pr-8 pl-46 lg:pr-12 lg:pl-70'
        iconeClassName='left-14 size-22 lg:left-20 lg:size-30'
      />
      <FiltrosExtras ativos={[idade, profissional].filter(Boolean).length}>
        <button
          type='button'
          aria-pressed={!soAcompanhamento}
          onClick={() => aoMudarAcompanhamento(false)}
          className={cx(
            filtro(!soAcompanhamento),
            'gap-9 max-lg:hidden lg:w-136',
          )}
        >
          <GroupIcon className='size-26' />
          Todas ({criancas.length})
        </button>
        <button
          type='button'
          aria-pressed={soAcompanhamento}
          onClick={() => aoMudarAcompanhamento(true)}
          className={cx(
            filtro(soAcompanhamento),
            'gap-16 max-lg:hidden lg:w-253',
          )}
        >
          <BarsSolidIcon className='size-21 text-[#5a5fb0]' />
          Em acompanhamento&nbsp; ({emAcompanhamento.length})
        </button>
        <Seletor
          rotulo='Idade'
          className='h-50 min-w-0 flex-1 lg:h-55 lg:w-147 lg:flex-none'
          selectClassName={seletor}
          value={idade}
          onChange={(e) => aoMudarIdade(e.target.value)}
        >
          <option value=''>Idade</option>
          <option value='ate5'>Até 5 anos</option>
          <option value='mais5'>6 anos ou mais</option>
        </Seletor>
        <Seletor
          rotulo='Profissionais'
          className='h-50 min-w-0 flex-1 lg:h-55 lg:w-162 lg:flex-none'
          selectClassName={seletor}
          value={profissional}
          onChange={(e) => aoMudarProfissional(e.target.value)}
        >
          <option value=''>Profissionais</option>
          {profissionais.map((nome) => (
            <option key={nome}>{nome}</option>
          ))}
        </Seletor>
      </FiltrosExtras>
    </Cartao>
  )
}
