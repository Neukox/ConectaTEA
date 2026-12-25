import { ChevronRight } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { Cartao, Linhas, Selo, type Icone, type Tom } from '~/shared/ui'
import { DocIcon, GroupIcon, HeartIcon, TargetIcon } from '~/shared/ui/icones'

const beneficios: Array<{
  icone: Icone
  tom: Tom
  titulo: string[]
  texto: string[]
}> = [
  {
    icone: TargetIcon,
    tom: 'teal',
    titulo: ['Acompanhamento', 'com propósito'],
    texto: ['Metas, progresso e', 'registros que mostram', 'a evolução real.'],
  },
  {
    icone: GroupIcon,
    tom: 'roxo',
    titulo: ['Comunicação', 'mais próxima'],
    texto: [
      'Profissionais e famílias',
      'conectados em um só lugar,',
      'com informações seguras.',
    ],
  },
  {
    icone: DocIcon,
    tom: 'azul',
    titulo: ['Rotinas mais organizadas'],
    texto: [
      'Planejamento de sessões,',
      'anotações e orientações',
      'sempre à mão.',
    ],
  },
  {
    icone: HeartIcon,
    tom: 'ambar',
    titulo: ['Mais autonomia', 'para cada criança'],
    texto: [
      'Ferramentas que estimulam',
      'o desenvolvimento e',
      'valorizam cada conquista.',
    ],
  },
]

/** Os quatro benefícios em uma faixa sobre o herói. */
export function Beneficios() {
  return (
    <Cartao
      id='beneficios'
      aria-label='Benefícios'
      className='rd-26 animate-surgir relative mt-18 scroll-mt-90 px-16 py-18 lg:mt-0 lg:h-234 lg:p-0'
    >
      <ul className='grid gap-18 sm:grid-cols-2 lg:grid-cols-[404fr_395fr_396fr_392fr] lg:gap-0'>
        {beneficios.map((b, i) => (
          <li
            key={b.titulo[0]}
            style={{ animationDelay: `${i * 110}ms` }}
            className={cx(
              'group animate-surgir relative flex gap-14 lg:mt-31 lg:h-174 lg:gap-22 lg:pl-26',
              i > 0 && 'lg:border-l lg:border-[#e3ecfa] lg:pl-17',
            )}
          >
            <Selo
              icone={b.icone}
              tom={b.tom}
              className='size-54 transition-transform duration-300 group-hover:scale-106 lg:size-92'
              iconeClassName='size-[58%]'
            />
            <div>
              <h2 className='fs-18 lg:fs-20.5 leading-23 lg:mt-15 lg:min-h-56 lg:leading-28 lg:tracking-[-0.035em]'>
                <Linhas>{b.titulo}</Linhas>
              </h2>
              <p className='fs-16 lg:fs-18.5 mt-3 leading-22 lg:mt-15 lg:leading-26 lg:tracking-[-0.02em]'>
                <Linhas>{b.texto}</Linhas>
              </p>
            </div>
            {i % 2 === 0 && (
              <ChevronRight
                aria-hidden='true'
                strokeWidth={2.6}
                className='text-primary absolute top-94 right-22 hidden size-26 lg:block'
              />
            )}
          </li>
        ))}
      </ul>
    </Cartao>
  )
}
