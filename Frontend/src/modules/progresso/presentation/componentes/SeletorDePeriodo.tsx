import type { ComponentProps } from 'react'
import { Seletor } from '~/shared/ui'
import { PERIODOS, type Periodo } from '../../domain/historico'

export interface EscolhaDePeriodo {
  periodo: Periodo
  aoEscolher: (periodo: Periodo) => void
}

const nomeDoPeriodo = (periodo: Periodo) =>
  periodo === 'mes' ? 'Mês atual' : `Últimos ${periodo} meses`

/** O mês atual ou os últimos meses. */
export function SeletorDePeriodo({
  periodo,
  aoEscolher,
  detalhe,
  ...props
}: EscolhaDePeriodo & {
  /** Complemento de cada opção, como as datas. */
  detalhe?: (periodo: Periodo) => string
} & Pick<
    ComponentProps<typeof Seletor>,
    'rotulo' | 'className' | 'selectClassName'
  >) {
  return (
    <Seletor
      value={periodo}
      onChange={(e) =>
        aoEscolher(PERIODOS.find((p) => String(p) === e.target.value)!)
      }
      {...props}
    >
      {PERIODOS.map((p) => (
        <option
          key={p}
          value={p}
        >
          {nomeDoPeriodo(p)}
          {detalhe && ` (${detalhe(p)})`}
        </option>
      ))}
    </Seletor>
  )
}
