import { ChevronRight } from 'lucide-react'
import ana from '~/assets/avatar/mini-ana.webp'
import lucas from '~/assets/avatar/mini-lucas.webp'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { Avatar } from '~/shared/ui'
import { GroupIcon } from '~/shared/ui/icones'
import { CartaoRecurso } from '../componentes/CartaoRecurso'
import { miniatura } from './estilos'

export function MiniaturaCriancas() {
  return (
    <CartaoRecurso
      ordem={0}
      icone={GroupIcon}
      tom='azul'
      titulo='Crianças'
      para={rotas.prof.criancas}
      texto={['Visualize e gerencie', 'as crianças que você', 'acompanha.']}
      estilo='bg-[#f0f8fe]'
    >
      <div className={cx(miniatura, 'px-10 lg:mt-8 lg:h-188')}>
        {(
          [
            [
              lucas,
              'Lucas Silva',
              'Em acompanhamento',
              'bg-[#dff7f1] text-teal-strong',
            ],
            [
              ana,
              'Ana Clara',
              'Em avaliação',
              'bg-[#fff2dc] text-amber-strong',
            ],
          ] as const
        ).map(([foto, nome, situacao, cor], i) => (
          <div
            key={nome}
            className={cx(
              'flex h-94 items-center gap-12',
              i > 0 && 'border-line border-t',
            )}
          >
            <Avatar
              src={foto}
              className='size-65'
            />
            <div>
              <p className='fs-16.25 text-navy font-semibold'>{nome}</p>
              <p
                className={cx(
                  'fs-14 rd-6 mt-3 px-5 leading-20 whitespace-nowrap lg:tracking-[-0.03em]',
                  cor,
                )}
              >
                {situacao}
              </p>
            </div>
            {i === 1 && (
              <ChevronRight className='text-primary ml-auto size-18' />
            )}
          </div>
        ))}
      </div>
    </CartaoRecurso>
  )
}
