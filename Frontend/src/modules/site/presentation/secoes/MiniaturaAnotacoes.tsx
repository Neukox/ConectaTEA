import { ChevronRight } from 'lucide-react'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { Selo } from '~/shared/ui'
import { CalendarSolidIcon, DocIcon, PuzzleIcon } from '~/shared/ui/icones'
import { CartaoRecurso } from '../componentes/CartaoRecurso'
import { miniatura } from './estilos'

export function MiniaturaAnotacoes() {
  return (
    <CartaoRecurso
      ordem={3}
      icone={DocIcon}
      tom='azul'
      titulo='Anotações'
      para={rotas.prof.anotacoes}
      texto={[
        'Crie e compartilhe',
        'observações com a',
        'equipe multidisciplinar.',
      ]}
      estilo='bg-[#f0f8fe]'
    >
      {(
        [
          [
            CalendarSolidIcon,
            'roxo',
            ['Nova anotação'],
            'Hoje • 10:24',
            'h-95',
          ],
          [
            PuzzleIcon,
            'azul',
            ['Evolução na', 'comunicação'],
            '12/05 • 16:40',
            'h-101',
          ],
        ] as const
      ).map(([icone, tom, linhas, quando, h]) => (
        <div
          key={quando}
          className={cx(
            miniatura,
            'mb-8 flex items-center gap-15 pr-10 pl-14',
            h,
          )}
        >
          <Selo
            icone={icone}
            tom={tom}
            className='size-54'
          />
          <p className='fs-15 leading-21'>
            {linhas.map((l) => (
              <span
                key={l}
                className='text-ink block font-medium whitespace-nowrap'
              >
                {l}
              </span>
            ))}
            <span className='mt-4 block'>{quando}</span>
          </p>
          <ChevronRight className='text-primary ml-auto size-19' />
        </div>
      ))}
    </CartaoRecurso>
  )
}
