import { useState } from 'react'
import type { Foco } from '~/modules/interpretador'
import { cx } from '~/shared/lib/cx'
import type { ContagemDeMetas } from '../../domain/meta'

const situacoes = [
  { status: 'Em andamento', rotulo: 'Em andamento', cor: '#27b3b5' },
  { status: 'Concluída', rotulo: 'Concluídas', cor: '#9d5cf6' },
  { status: 'Pausada', rotulo: 'Pausadas', cor: '#b9b6ef' },
] as const

/** Rosca de metas: tocar em uma fatia ou na legenda mostra aquela parte no centro. */
export function RoscaDeMetas({
  contagem,
  foco: pedido,
}: {
  contagem: ContagemDeMetas
  foco?: Foco
}) {
  const [tocada, setFoco] = useState<string | null>(null)
  const foco = tocada ?? pedido?.serie ?? null
  const partes = situacoes.map((s, i) => ({
    ...s,
    quantidade: contagem[s.status],
    /** Onde a fatia começa: a soma das anteriores. */
    inicio: situacoes.slice(0, i).reduce((t, a) => t + contagem[a.status], 0),
  }))
  const total = partes.reduce((t, p) => t + p.quantidade, 0)
  const ativa = partes.find((p) => p.status === foco)
  return (
    <>
      <svg
        viewBox='0 0 160 160'
        role='img'
        aria-label={`${total} metas: ${partes
          .map((p) => `${p.quantidade} ${p.rotulo.toLowerCase()}`)
          .join(', ')}`}
        className='size-150 shrink-0 lg:size-160'
      >
        <g
          transform='rotate(-90 80 80)'
          fill='none'
        >
          {partes.map((p, i) => {
            if (!p.quantidade) return null
            return (
              <circle
                key={p.status}
                cx='80'
                cy='80'
                r='65.5'
                stroke={p.cor}
                strokeWidth={foco === p.status ? 29 : 24}
                pathLength={total}
                strokeDasharray={`${p.quantidade - 0.05} ${total}`}
                strokeDashoffset={-p.inicio}
                className='animate-fatia cursor-pointer transition-[stroke-width,opacity] duration-300'
                style={{
                  opacity: foco && foco !== p.status ? 0.35 : 1,
                  animationDelay: `${i * 220}ms`,
                }}
                onPointerEnter={() => setFoco(p.status)}
                onPointerLeave={(e) =>
                  e.pointerType === 'mouse' && setFoco(null)
                }
              />
            )
          })}
        </g>
        <text
          x='80'
          y='81'
          textAnchor='middle'
          fontSize='32'
          fontWeight='800'
          fill='#050455'
        >
          {ativa?.quantidade ?? total}
        </text>
        <text
          x='80'
          y='102'
          textAnchor='middle'
          fontSize='14'
          fill='#4d579b'
        >
          {ativa ? ativa.rotulo.toLowerCase() : 'metas'}
        </text>
      </svg>
      <ul className='grid gap-4 lg:gap-8'>
        {partes.map((p) => (
          <li key={p.status}>
            <button
              type='button'
              aria-pressed={foco === p.status}
              onClick={() => setFoco((f) => (f === p.status ? null : p.status))}
              className={cx(
                'fs-15.75 rd-10 text-ink flex min-h-44 items-center pr-10 pl-8 transition-colors hover:bg-[#eef5ff] lg:min-h-36',
                foco === p.status && 'bg-[#e6f1ff]',
              )}
            >
              <span
                aria-hidden='true'
                className='mr-10 size-17 rounded-full'
                style={{ background: p.cor }}
              />
              <span className='fs-18.5 text-navy w-24 text-left font-bold'>
                {p.quantidade}
              </span>
              {p.rotulo}
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}
