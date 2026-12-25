import { BookOpen, ChevronRight } from 'lucide-react'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { Linhas, Selo } from '~/shared/ui'
import { DocIcon, GroupIcon } from '~/shared/ui/icones'
import { CartaoRecurso } from '../componentes/CartaoRecurso'
import { miniatura } from './estilos'

export function MiniaturaRecursos() {
  return (
    <CartaoRecurso
      ordem={5}
      icone={BookOpen}
      tom='ambar'
      titulo='Recursos'
      para={`${rotas.homeAmpliada}#recursos`}
      texto={['Acesse materiais', 'e orientações', 'especializadas.']}
      estilo='bg-[#fffaef]'
    >
      <div className='grid gap-1 lg:mt-7'>
        {(
          [
            [DocIcon, 'teal', ['Estratégias de', 'comunicação'], 'h-68'],
            [BookOpen, 'ambar', ['Rotina e autonomia'], 'h-61'],
            [GroupIcon, 'roxo', ['Habilidades sociais'], 'h-62'],
          ] as const
        ).map(([icone, tom, linhas, h]) => (
          <div
            key={linhas[0]}
            className={cx(miniatura, 'flex items-center gap-11 pr-7 pl-12', h)}
          >
            <Selo
              icone={icone}
              tom={tom}
              className='size-43'
            />
            <p className='fs-15 text-ink leading-20 whitespace-nowrap lg:tracking-[-0.03em]'>
              <Linhas>{[...linhas]}</Linhas>
            </p>
            <ChevronRight className='text-primary ml-auto size-18 shrink-0' />
          </div>
        ))}
      </div>
    </CartaoRecurso>
  )
}
