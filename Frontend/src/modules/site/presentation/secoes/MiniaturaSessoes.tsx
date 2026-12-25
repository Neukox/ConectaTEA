import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { CalendarSolidIcon } from '~/shared/ui/icones'
import { CartaoRecurso } from '../componentes/CartaoRecurso'
import { miniatura } from './estilos'

export function MiniaturaSessoes() {
  return (
    <CartaoRecurso
      ordem={2}
      icone={CalendarSolidIcon}
      tom='roxo'
      titulo='Sessões'
      para={rotas.prof.sessoes}
      texto={['Planeje os atendimentos', 'e registre os principais', 'pontos.']}
      estilo='bg-[#f4f2fe]'
    >
      {[
        {
          dia: 15,
          titulo: 'Sessão com',
          pessoa: 'Dra. Camila Rocha',
          area: 'Psicologia',
        },
        {
          dia: 16,
          titulo: 'Treino de habilidades',
          pessoa: 'Juliana Mendes',
          area: 'Fonoaudiologia',
        },
      ].map(({ dia, titulo, pessoa, area }) => (
        <div
          key={dia}
          className={cx(miniatura, 'mb-5 flex h-99 items-center gap-16 pl-12')}
        >
          <span className='rd-10 text-primary-strong grid h-70 w-57 content-center bg-[#eaf3ff] text-center'>
            <span className='fs-24 leading-25 font-bold'>{dia}</span>
            <span className='fs-15 leading-20 font-semibold'>MAI</span>
          </span>
          <p className='fs-15 leading-22 whitespace-nowrap lg:tracking-[-0.03em]'>
            <span className='text-navy block font-medium'>{titulo}</span>
            <span className='text-ink block'>{pessoa}</span>
            {area}
          </p>
        </div>
      ))}
    </CartaoRecurso>
  )
}
