import { ChevronDown, ChevronUp } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { useDestaque } from '~/shared/lib/destaque'
import { Cartao, EstadoVazio } from '~/shared/ui'
import type { Sessao } from '../../domain/sessao'
import { grade } from './estilos'
import { LinhaDaSessao } from './LinhaDaSessao'
import { colunas, type Ordem } from './ordem'

/** Lista ordenável; no celular cada sessão vira uma linha compacta. */
export function TabelaDeSessoes({
  sessoes,
  ordem,
  aoOrdenar,
  selecionada,
  aoAbrir,
}: {
  sessoes: Sessao[]
  ordem: Ordem
  aoOrdenar: (ordem: Ordem) => void
  selecionada: number
  aoAbrir: (id: number) => void
}) {
  const destaque = useDestaque()
  return (
    <Cartao
      aria-label='Lista de sessões'
      className='atraso-1 animate-surgir px-5 py-4 lg:pt-1'
    >
      <div
        role='table'
        aria-label='Sessões'
      >
        <div role='rowgroup'>
          <div
            role='row'
            className={cx('hidden h-47', grade)}
          >
            {colunas.map((c) => (
              <span
                key={c.rotulo}
                role='columnheader'
                aria-sort={
                  c.id && ordem.coluna === c.id
                    ? ordem.crescente
                      ? 'ascending'
                      : 'descending'
                    : undefined
                }
                className='fs-16 text-[#292993]'
              >
                {c.id ? (
                  <button
                    type='button'
                    onClick={() =>
                      aoOrdenar({
                        coluna: c.id!,
                        crescente: ordem.coluna !== c.id || !ordem.crescente,
                      })
                    }
                    className='hover:text-primary inline-flex items-center gap-9 rounded-md'
                  >
                    {c.rotulo}
                    <span
                      aria-hidden='true'
                      className={cx(
                        'grid',
                        ordem.coluna === c.id
                          ? 'text-primary'
                          : 'text-[#8f98c6]',
                      )}
                    >
                      <ChevronUp
                        className='-mb-3 size-13'
                        strokeWidth={3}
                      />
                      <ChevronDown
                        className='-mt-3 size-13'
                        strokeWidth={3}
                      />
                    </span>
                  </button>
                ) : (
                  c.rotulo
                )}
              </span>
            ))}
            <span
              role='columnheader'
              className='sr-only'
            >
              Abrir
            </span>
          </div>
        </div>
        <div role='rowgroup'>
          {sessoes.map((s, i) => (
            <LinhaDaSessao
              key={s.id}
              sessao={s}
              primeira={i === 0}
              ativa={s.id === selecionada}
              nova={destaque === `sessao-${s.id}`}
              aoAbrir={() => aoAbrir(s.id)}
            />
          ))}
        </div>
      </div>
      {sessoes.length === 0 && (
        <EstadoVazio>As sessões concluídas aparecerão aqui.</EstadoVazio>
      )}
    </Cartao>
  )
}
