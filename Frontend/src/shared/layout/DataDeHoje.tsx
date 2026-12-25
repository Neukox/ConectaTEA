import { portaDoRelogio, usePorta } from '~/shared/application/portas'
import { dataPorExtenso } from '~/shared/lib/datas'
import { PilulaData } from './PilulaData'

/** Pílula com o dia de hoje por extenso. */
export function DataDeHoje({ className }: { className?: string }) {
  const relogio = usePorta(portaDoRelogio)
  return (
    <PilulaData className={className}>
      {dataPorExtenso(relogio.hoje())}
    </PilulaData>
  )
}
