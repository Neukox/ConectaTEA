import { Check, Plus } from 'lucide-react'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { Barra, Linhas, Selo, type Icone, type Tom } from '~/shared/ui'
import { PuzzleIcon, TargetIcon } from '~/shared/ui/icones'
import { linha } from '../Recursos'
import { painel } from './estilos'
import { Cabecalho, Cartao, Coracao, LinkMini, Seta } from './pecas'

const metas: Array<[Icone, Tom, string[], number, string]> = [
  [Check, 'teal', ['Ampliar repertório', 'comunicativo'], 80, 'bg-[#10b8a0]'],
  [
    PuzzleIcon,
    'roxo',
    ['Melhorar autonomia', 'em atividades diárias'],
    50,
    'bg-[#a884f3]',
  ],
  [
    TargetIcon,
    'ambar',
    ['Reduzir episódios', 'de ansiedade'],
    30,
    'bg-[#ffb71c]',
  ],
]

export function RecursoMetas() {
  return (
    <Cartao estilo='bg-[linear-gradient(130deg,#effefb,#e8fcf8_60%,#d0f7ef)]'>
      <Coracao className='top-120 right-96 w-44 text-[#a5ecdd]' />
      <Cabecalho
        icone={TargetIcon}
        tom='teal'
        titulo='Metas'
        texto={[
          'Registre e acompanhe',
          'os objetivos de cada',
          'criança de forma',
          'organizada.',
        ]}
        className='lg:pt-17 lg:pl-19'
        textoClassName='fs-19.5 leading-23.5 lg:mt-1'
      />
      <div
        className={cx(
          painel,
          'mt-16 p-12 lg:absolute lg:top-174 lg:left-24 lg:mt-0 lg:h-243 lg:w-458 lg:px-14 lg:pt-10',
        )}
      >
        <div className='mb-9 flex items-center justify-between px-8'>
          <h4 className='fs-17 text-navy font-semibold lg:mt-4'>
            Metas da Ana Clara
          </h4>
          <LinkMini to={rotas.prof.metas}>
            <Plus
              aria-hidden='true'
              className='size-19'
            />{' '}
            Nova meta
          </LinkMini>
        </div>
        <ul className='grid gap-1'>
          {metas.map(([icone, tom, texto, valor, cor]) => (
            <li
              key={texto[0]}
              className={cx(
                linha,
                'min-h-60 gap-12 py-6 pr-8 pl-8 lg:h-60 lg:py-0',
              )}
            >
              <Selo
                icone={icone}
                tom={tom}
                className='size-44 lg:size-54'
                iconeClassName='size-[48%]'
              />
              <p className='fs-15 min-w-0 flex-1 leading-20 tracking-[-0.02em] text-[#1c2392]'>
                <Linhas>{texto}</Linhas>
              </p>
              <Barra
                valor={valor}
                rotulo={texto.join(' ')}
                cor={cor}
                className='h-9 !w-56 shrink-0 lg:!w-120'
              />
              <span className='fs-15.5 text-ink w-34 text-right'>{valor}%</span>
              <Seta className='!ml-0' />
            </li>
          ))}
        </ul>
      </div>
    </Cartao>
  )
}
