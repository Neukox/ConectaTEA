import { Plus } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { comTransicao } from '~/shared/lib/transicao'
import { Botao } from '~/shared/ui'
import type { StatusMeta } from '../../domain/meta'
import { filtros } from './filtros'

export function FiltroDeMetas({
  className,
  filtro,
  aoFiltrar,
  contar,
  aoCriar,
}: {
  className?: string
  filtro: number
  aoFiltrar: (posicao: number) => void
  contar: (status?: StatusMeta) => number
  /** Ausente para quem só acompanha as metas. */
  aoCriar?: () => void
}) {
  return (
    <div
      className={cx(
        'flex flex-wrap items-center gap-12 lg:mt-16 lg:pl-5',
        className,
      )}
    >
      <div
        role='group'
        aria-label='Filtrar metas por status'
        className='faixa-movel flex w-[calc(100%+2rem)] gap-8 lg:w-auto lg:gap-12'
      >
        {filtros.map((f, i) => (
          <button
            key={f.rotulo}
            type='button'
            aria-pressed={i === filtro}
            onClick={() => comTransicao(() => aoFiltrar(i))}
            className={cx(
              'fs-15.5 lg:fs-16.5 rd-16 h-44 px-14 whitespace-nowrap transition-colors lg:h-46 lg:px-0',
              f.largura,
              i === filtro
                ? 'bg-[#cfe3fe] font-bold text-[#0a50e0]'
                : 'text-ink shadow-card border border-white bg-white/90 hover:bg-[#eef6ff]',
            )}
          >
            {f.rotulo} ({contar(f.status)})
          </button>
        ))}
      </div>
      {aoCriar && (
        <Botao
          className='fs-16.5 lg:fs-17.5 rd-14 max-lg:shadow-lift h-48 gap-10 px-18 max-lg:fixed max-lg:right-16 max-lg:bottom-78 max-lg:z-15 lg:mr-4 lg:ml-auto lg:h-52 lg:w-174 lg:gap-16'
          onClick={aoCriar}
        >
          <Plus
            aria-hidden='true'
            className='size-22'
          />
          Nova meta
        </Botao>
      )}
    </div>
  )
}
