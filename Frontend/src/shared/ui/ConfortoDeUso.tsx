import { ALargeSmall, Volume2, Wind } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { mudarPreferencias, usePreferencias } from '~/shared/lib/preferencias'
import { Interruptor } from '~/shared/ui'

/** Ajustes sensoriais e de leitura, à mão em qualquer tela. */
export function ConfortoDeUso({ className }: { className?: string }) {
  const { menosMovimento, letraGrande, vozDoCapi } = usePreferencias()
  const linha = 'flex min-h-52 items-center gap-12 px-14 py-6'
  return (
    <div
      role='group'
      aria-label='Conforto de uso'
      className={cx('rd-16 bg-[#f4f8ff]', className)}
    >
      <div className={linha}>
        <Wind
          aria-hidden='true'
          className='text-primary size-22 shrink-0'
        />
        <p className='fs-15.5 text-ink flex-1 leading-20'>
          <span className='text-navy font-semibold'>Reduzir movimento</span>
          <br />
          Deixa a tela parada, sem animações.
        </p>
        <Interruptor
          rotulo='Reduzir movimento'
          ligado={menosMovimento}
          aoMudar={(v) => mudarPreferencias({ menosMovimento: v })}
          className='h-28 w-51'
        />
      </div>
      <div className={cx(linha, 'border-line border-t lg:hidden')}>
        <ALargeSmall
          aria-hidden='true'
          className='text-primary size-22 shrink-0'
        />
        <p className='fs-15.5 text-ink flex-1 leading-20'>
          <span className='text-navy font-semibold'>Letra maior</span>
          <br />
          Aumenta os textos e os botões.
        </p>
        <Interruptor
          rotulo='Letra maior'
          ligado={letraGrande}
          aoMudar={(v) => mudarPreferencias({ letraGrande: v })}
          className='h-28 w-51'
        />
      </div>
      <div className={cx(linha, 'border-line border-t')}>
        <Volume2
          aria-hidden='true'
          className='text-primary size-22 shrink-0'
        />
        <p className='fs-15.5 text-ink flex-1 leading-20'>
          <span className='text-navy font-semibold'>Voz do Capi</span>
          <br />
          Fala sozinho durante o treinamento.
        </p>
        <Interruptor
          rotulo='Voz do Capi no treinamento'
          ligado={vozDoCapi}
          aoMudar={(v) => mudarPreferencias({ vozDoCapi: v })}
          className='h-28 w-51'
        />
      </div>
    </div>
  )
}
