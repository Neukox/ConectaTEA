import {
  BookOpen,
  ChevronRight,
  CirclePlay,
  FileText,
  Lightbulb,
} from 'lucide-react'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { Linhas, Selo, type Icone, type Tom } from '~/shared/ui'
import { GroupIcon } from '~/shared/ui/icones'
import { Tracos } from '../../componentes/Tracos'
import { painel } from './estilos'
import { CabecalhoMini, Cartao } from './pecas'

const biblioteca: Array<[Icone, Tom, string, string]> = [
  [CirclePlay, 'azul', 'Vídeos e orientações', 'Conteúdos em vídeo'],
  [FileText, 'rosa', 'Materiais para impressão', 'Atividades e fichas'],
  [Lightbulb, 'ambar', 'Estratégias de manejo', 'Dicas práticas'],
  [GroupIcon, 'roxo', 'Recursos para famílias', 'Guias e orientações'],
]

export function RecursoBiblioteca() {
  return (
    <Cartao estilo='bg-[linear-gradient(130deg,#fffae9,#fff8e2_60%,#fff5d8)]'>
      <BookOpen
        aria-hidden='true'
        className='absolute top-190 left-44 hidden size-62 -rotate-12 text-[#ffdf94] lg:block'
        strokeWidth={1.8}
      />
      <Tracos
        viewBox='0 0 54 40'
        tracos={[
          [8, 6, 6, 16],
          [44, 14, 28, 29],
        ]}
        className='absolute top-184 left-110 hidden w-52 text-[#ffcf5e] lg:block'
      />
      <div className='flex items-center gap-10 lg:pt-20 lg:pl-11'>
        <Selo
          icone={BookOpen}
          tom='ambar'
          className='size-66'
          iconeClassName='size-[60%]'
        />
        <h3 className='fs-24 lg:fs-24 font-extrabold tracking-[-0.04em] lg:-mt-20'>
          Recursos
        </h3>
      </div>
      <p className='fs-16 mt-10 leading-20.5 lg:pl-19 lg:tracking-[-0.035em]'>
        <Linhas>
          {[
            'Acesse materiais',
            'exclusivos, estratégias e',
            'conteúdos de apoio.',
          ]}
        </Linhas>
      </p>
      <div
        className={cx(
          painel,
          'mt-14 p-12 lg:absolute lg:top-20 lg:left-183 lg:mt-0 lg:h-241 lg:w-222 lg:px-10 lg:pt-7',
        )}
      >
        <CabecalhoMini
          titulo='Biblioteca de recursos'
          to={`${rotas.homeAmpliada}#recursos`}
          acao='Ver todos'
        />
        <ul className='grid lg:gap-3'>
          {biblioteca.map(([icone, tom, titulo, texto]) => (
            <li
              key={titulo}
              className='flex h-46 items-center gap-9 border-b border-[#f0f4fc] last:border-0 lg:pl-6'
            >
              <Selo
                icone={icone}
                tom={tom}
                quadrado
                className='size-41'
                iconeClassName='size-[54%]'
              />
              <p className='fs-12 leading-17 lg:tracking-[-0.04em] lg:whitespace-nowrap'>
                <span className='fs-12.5 block font-medium text-[#1c2392]'>
                  {titulo}
                </span>
                {texto}
              </p>
              <ChevronRight
                aria-hidden='true'
                className='text-primary ml-auto size-16 shrink-0'
              />
            </li>
          ))}
        </ul>
      </div>
    </Cartao>
  )
}
