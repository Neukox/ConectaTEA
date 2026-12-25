import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { Linhas, Selo, type Tom } from '~/shared/ui'
import { DocIcon } from '~/shared/ui/icones'
import { Tracos } from '../../componentes/Tracos'
import { painel } from './estilos'
import { Cabecalho, CabecalhoMini, Cartao } from './pecas'

const anotacoes: Array<[Tom, string, string, string[]]> = [
  [
    'azul',
    '14 Mai 2024',
    'Boa interação em grupo',
    [
      'Lucas participou ativamente',
      'da atividade e demonstrou',
      'mais iniciativa.',
    ],
  ],
  [
    'roxo',
    '10 Mai 2024',
    'Avanços na comunicação',
    ['Utilizou novas palavras', 'durante o jogo simbólico.'],
  ],
]

export function RecursoAnotacoes() {
  return (
    <Cartao estilo='bg-[linear-gradient(130deg,#ebf7fe,#eef8ff_50%,#dceffe)]'>
      <Tracos
        viewBox='0 0 50 50'
        tracos={[
          [8, 20, 22, 42],
          [35, 8, 38, 24],
        ]}
        className='absolute top-186 left-188 hidden w-48 text-[#8fbcfb] lg:block'
      />
      <Cabecalho
        icone={DocIcon}
        tom='azul'
        titulo='Anotações'
        texto={[
          'Crie e compartilhe',
          'observações sobre',
          'desenvolvimento,',
          'comportamentos',
          'e conquistas.',
        ]}
        className='!gap-16 lg:pt-15 lg:pl-20'
        tituloClassName='lg:!fs-28'
        textoClassName='fs-16.25 leading-20.25'
      />
      <div
        className={cx(
          painel,
          'mt-14 p-12 lg:absolute lg:top-23 lg:left-271 lg:mt-0 lg:h-237 lg:w-238 lg:px-10 lg:pt-8',
        )}
      >
        <CabecalhoMini
          titulo='Últimas anotações'
          to={rotas.prof.anotacoes}
          acao='Ver todas'
        />
        <ul>
          {anotacoes.map(([tom, data, titulo, texto], i) => (
            <li
              key={data}
              className={cx(
                'group relative flex gap-9 pt-8',
                i > 0 && 'border-line border-t lg:mt-12',
              )}
            >
              <Selo
                icone={DocIcon}
                tom={tom}
                quadrado
                className='mt-4 size-44'
              />
              <p className='fs-12.75 leading-15.75 lg:mt-5 lg:tracking-[-0.04em]'>
                <span className='block'>{data}</span>
                <Link
                  to={rotas.prof.anotacoes}
                  className='fs-13.25 text-navy block leading-18 font-medium whitespace-nowrap after:absolute after:inset-0 lg:mt-2 lg:mb-2'
                >
                  {titulo}
                </Link>
                <Linhas>{texto}</Linhas>
              </p>
              <ChevronRight
                aria-hidden='true'
                className='text-primary ml-auto size-17 shrink-0 self-center lg:absolute lg:-right-4'
              />
            </li>
          ))}
        </ul>
      </div>
    </Cartao>
  )
}
