import { Check } from 'lucide-react'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { Barra } from '~/shared/ui'
import { TargetIcon } from '~/shared/ui/icones'
import { CartaoRecurso } from '../componentes/CartaoRecurso'
import { miniatura } from './estilos'

export function MiniaturaMetas() {
  return (
    <CartaoRecurso
      ordem={1}
      icone={TargetIcon}
      tom='teal'
      titulo='Metas'
      para={rotas.prof.metas}
      texto={[
        'Registre e acompanhe',
        'a evolução das metas',
        'de cada criança.',
      ]}
      estilo='bg-[#ebfcf9]'
    >
      <div
        className={cx(
          miniatura,
          'grid content-center gap-26 px-12 py-14 lg:h-203',
        )}
      >
        {(
          [
            ['Comunicação', 80, 'bg-[#1a8fd8]', 'bg-[#13b09f]'],
            ['Habilidades sociais', 60, 'bg-[#b558ea]', 'bg-[#cf4fe0]'],
            ['Rotina e autonomia', 40, 'bg-[#ffb01f]', 'bg-[#ffa10a]'],
          ] as const
        ).map(([nome, valor, cor, selo]) => (
          <div
            key={nome}
            className='flex items-center gap-13'
          >
            <span
              className={cx(
                'grid size-31 shrink-0 place-items-center rounded-full text-white',
                selo,
              )}
            >
              <Check
                className='size-17'
                strokeWidth={3}
              />
            </span>
            <span className='min-w-0 flex-1'>
              <span className='fs-13.5 text-navy mb-5 block leading-17 font-medium whitespace-nowrap'>
                {nome}
              </span>
              <Barra
                valor={valor}
                rotulo={nome}
                cor={cor}
                className='h-8'
              />
            </span>
            <span className='fs-15 text-navy self-end font-semibold'>
              {valor}%
            </span>
          </div>
        ))}
      </div>
    </CartaoRecurso>
  )
}
