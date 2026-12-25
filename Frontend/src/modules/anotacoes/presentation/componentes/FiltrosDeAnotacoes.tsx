import { Lock, Search, SquarePen, UsersRound } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { comTransicao } from '~/shared/lib/transicao'
import { CampoBusca, Cartao } from '~/shared/ui'
import type { Anotacao, Visibilidade } from '../../domain/anotacao'

export function FiltrosDeAnotacoes({
  busca,
  aoBuscar,
  filtro,
  aoFiltrar,
  lista,
}: {
  busca: string
  aoBuscar: (valor: string) => void
  filtro: Visibilidade | null
  aoFiltrar: (valor: Visibilidade | null) => void
  lista: Anotacao[]
}) {
  const total = (v: Visibilidade) =>
    lista.filter((a) => a.visibilidade === v).length
  const filtros = [
    { rotulo: 'Todas', valor: null, total: lista.length, icone: SquarePen },
    {
      rotulo: 'Privadas',
      valor: 'Privada',
      total: total('Privada'),
      icone: Lock,
    },
    {
      rotulo: 'Compartilhadas',
      valor: 'Compartilhada',
      total: total('Compartilhada'),
      icone: UsersRound,
    },
  ] as const
  return (
    <Cartao
      aria-label='Filtros'
      className='flex flex-wrap items-center gap-10 p-12 lg:h-80 lg:flex-nowrap lg:gap-14 lg:px-16 lg:py-0'
    >
      <CampoBusca
        rotulo='Buscar nas anotações'
        placeholder='Buscar nas anotações...'
        icone={Search}
        valor={busca}
        aoMudar={aoBuscar}
        className='h-48 w-full lg:order-2 lg:ml-auto lg:w-300'
        inputClassName='fs-16 rd-14 pr-10 pl-48'
        iconeClassName='left-15 size-21'
      />
      <div
        role='group'
        aria-label='Filtrar por visibilidade'
        className='flex w-full justify-between gap-6 lg:w-auto lg:gap-10'
      >
        {filtros.map((f) => {
          const ativo = f.valor === filtro
          return (
            <button
              key={f.rotulo}
              type='button'
              aria-pressed={ativo}
              onClick={() => comTransicao(() => aoFiltrar(f.valor))}
              className={cx(
                'fs-14.5 lg:fs-15.5 rd-14 flex h-46 items-center justify-center gap-8 px-10 font-medium whitespace-nowrap transition-colors lg:px-14',
                ativo
                  ? 'bg-primary shadow-lift text-white'
                  : 'text-ink bg-[#eef5ff] hover:bg-[#dfecff]',
              )}
            >
              <f.icone
                aria-hidden='true'
                className='size-18 max-lg:hidden'
                strokeWidth={2.2}
              />
              {f.rotulo} ({f.total})
            </button>
          )
        })}
      </div>
    </Cartao>
  )
}
