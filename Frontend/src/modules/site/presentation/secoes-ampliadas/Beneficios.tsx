import { Heart } from 'lucide-react'
import fundo from '~/assets/bg/beneficios.webp'
import { cx } from '~/shared/lib/cx'
import { Linhas, Selo, type Icone, type Tom } from '~/shared/ui'
import { DocIcon, GroupIcon, HeartIcon, TargetIcon } from '~/shared/ui/icones'
import { Tracos } from '../componentes/Tracos'
import { Quadro } from './Quadro'

const itens: Array<{
  icone: Icone
  tom: Tom
  titulo: string[]
  texto: string[]
  cor: string
  tracos: Array<[number, number, number, number]>
}> = [
  {
    icone: TargetIcon,
    tom: 'teal',
    titulo: ['Acompanhamento', 'com propósito'],
    texto: ['Metas, progressos e', 'registros que mostram', 'a evolução real.'],
    cor: 'text-[#5fdccb]',
    tracos: [
      [79, 88, 87, 108],
      [58, 123, 77, 136],
      [289, 49, 280, 65],
    ],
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
    cor: 'text-[#b58cf6]',
    tracos: [
      [76, 136, 86, 153],
      [312, 58, 293, 91],
      [326, 107, 309, 114],
    ],
  },
  {
    icone: DocIcon,
    tom: 'azul',
    titulo: ['Rotinas mais', 'organizadas'],
    texto: [
      'Planejamento de sessões,',
      'anotações e orientações',
      'sempre à mão.',
    ],
    cor: 'text-[#5ca3f8]',
    tracos: [
      [78, 76, 87, 95],
      [58, 111, 76, 124],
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
    cor: 'text-[#ffcf75]',
    tracos: [
      [81, 98, 89, 115],
      [62, 133, 80, 143],
      [297, 42, 282, 69],
      [317, 83, 300, 90],
    ],
  },
]

export function Beneficios() {
  return (
    <Quadro
      id='beneficios'
      fundo={fundo}
      className='text-center lg:pt-95 lg:pr-51 lg:pl-54'
    >
      <p className='fs-18 lg:fs-24 text-primary-strong inline-flex h-44 items-center gap-13 rounded-full border border-[#c5dffb] bg-[#e2f0ff] px-20 font-medium lg:h-56 lg:px-28'>
        <Heart
          aria-hidden='true'
          className='size-29'
          strokeWidth={2.4}
        />
        Benefícios principais
      </p>
      <h2
        id='beneficios-titulo'
        className='fs-34 lg:fs-61.5 mt-18 leading-[1.08] font-extrabold tracking-[-0.022em] lg:mt-24 lg:leading-65'
      >
        <span className='lg:whitespace-nowrap'>
          Mais apoio{' '}
          <span className='texto-degrade bg-[linear-gradient(90deg,#0a78e8,#00a5a5_45%,#0a62ff_72%,#4a5cf5)]'>
            para cada etapa
          </span>
        </span>{' '}
        <span className='lg:block lg:whitespace-nowrap'>
          da{' '}
          <span className='texto-degrade bg-[linear-gradient(90deg,#4a4ff0,#8f3cf5_40%,#6a33ea)]'>
            jornada TEA
          </span>
        </span>
      </h2>
      <p className='fs-18.5 lg:fs-25.75 mt-14 leading-[1.35] lg:mt-5 lg:leading-34'>
        <Linhas>
          {[
            'O ConectaTEA reúne recursos que tornam o dia a dia mais leve,',
            'organizado e colaborativo para famílias e profissionais.',
          ]}
        </Linhas>
      </p>
      <ul
        tabIndex={0}
        aria-label='Benefícios'
        className='faixa-movel mt-24 gap-14 lg:mt-35 lg:grid lg:grid-cols-[379fr_375fr_376fr_378fr] lg:gap-20 max-lg:[&>li]:w-290'
      >
        {itens.map((b, i) => (
          <li
            key={b.titulo[0]}
            className={cx(
              'cartao eleva group rd-34 animate-surgir relative px-14 pt-28 pb-30 lg:h-425 lg:pb-0',
              ['', 'atraso-1', 'atraso-2', 'atraso-3'][i],
            )}
          >
            <Tracos
              viewBox='0 0 378 200'
              tracos={b.tracos}
              espessura={7.5}
              className={cx(
                'absolute inset-x-0 top-0 hidden w-full lg:block',
                b.cor,
              )}
            />
            <Selo
              icone={b.icone}
              tom={b.tom}
              className='size-130 transition-transform duration-300 group-hover:scale-105 lg:h-161 lg:w-170'
              iconeClassName='size-[60%]'
            />
            <h3 className='fs-25 lg:fs-33.25 mt-14 leading-[1.16] font-extrabold lg:mt-3 lg:leading-37.5 lg:tracking-[-0.03em]'>
              <Linhas>{b.titulo}</Linhas>
            </h3>
            <p className='fs-18.5 lg:fs-26 mt-12 leading-[1.36] lg:mt-13 lg:leading-35'>
              <Linhas>{b.texto}</Linhas>
            </p>
          </li>
        ))}
      </ul>
    </Quadro>
  )
}
