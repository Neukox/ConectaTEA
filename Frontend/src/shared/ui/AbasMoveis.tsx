import { cx } from '~/shared/lib/cx'
import type { Icone } from '~/shared/ui'

export function AbasMoveis<T extends string>({
  rotulo,
  itens,
  abas,
  className,
}: {
  rotulo: string
  itens: ReadonlyArray<{ id: T; rotulo: string; icone: Icone }>
  abas: { ativa: T; setAtiva: (id: T) => void }
  className?: string
}) {
  const posicao = itens.findIndex((i) => i.id === abas.ativa)
  return (
    <div
      role='group'
      aria-label={rotulo}
      data-treino='abas'
      className={cx(
        'cartao rd-18 shadow-card sticky top-64 z-10 mb-12 grid bg-white p-4 lg:hidden',
        className,
      )}
      style={{ gridTemplateColumns: `repeat(${itens.length}, minmax(0, 1fr))` }}
    >
      <span
        aria-hidden='true'
        className='rd-14 bg-primary shadow-lift absolute inset-y-4 left-4 transition-transform duration-300 ease-out'
        style={{
          width: `calc((100% - 0.5rem) / ${itens.length})`,
          transform: `translateX(${posicao * 100}%)`,
        }}
      />
      {itens.map((i) => (
        <button
          key={i.id}
          type='button'
          aria-pressed={i.id === abas.ativa}
          onClick={() => abas.setAtiva(i.id)}
          className={cx(
            'fs-13.5 rd-14 sm:fs-16 relative flex min-h-52 flex-col items-center justify-center gap-2 px-2 font-semibold transition-colors duration-200 sm:flex-row sm:gap-8',
            i.id === abas.ativa ? 'text-white' : 'text-ink',
          )}
        >
          <i.icone
            className='size-21 shrink-0'
            strokeWidth={2.2}
          />
          {i.rotulo}
        </button>
      ))}
    </div>
  )
}
