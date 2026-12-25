import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { Cartao, Linhas, Selo } from '~/shared/ui'
import {
  BarsIcon,
  CalendarSolidIcon,
  DocIcon,
  GroupIcon,
  QrIcon,
  TargetIcon,
} from '~/shared/ui/icones'

const atalhos = [
  {
    titulo: 'Crianças',
    texto: ['Visualize e gerencie', 'as crianças que você', 'acompanha.'],
    icone: GroupIcon,
    tom: 'azul',
    para: rotas.prof.criancas,
  },
  {
    titulo: 'Metas',
    texto: ['Registre e acompanhe', 'a evolução das metas', 'de cada criança.'],
    icone: TargetIcon,
    tom: 'teal',
    para: rotas.prof.metas,
  },
  {
    titulo: 'Sessões',
    texto: ['Veja suas sessões', 'agendadas e registre', 'os atendimentos.'],
    icone: CalendarSolidIcon,
    tom: 'roxo',
    para: rotas.prof.sessoes,
  },
  {
    titulo: 'Anotações',
    texto: [
      'Crie e compartilhe',
      'observações com a',
      'equipe multidisciplinar.',
    ],
    icone: DocIcon,
    tom: 'azul',
    para: rotas.prof.anotacoes,
  },
  {
    titulo: 'Relatórios',
    texto: [
      'Acompanhe o progresso',
      'e gere relatórios do',
      'desenvolvimento.',
    ],
    icone: BarsIcon,
    tom: 'roxo',
    para: rotas.prof.progresso,
  },
] as const

export function AcessoRapido() {
  return (
    <Cartao className='atraso-4 animate-surgir mt-15 px-16 pt-7 pb-14 max-lg:hidden lg:h-165'>
      <div className='flex flex-wrap items-center gap-14'>
        <Selo
          quadrado
          tom='azul'
          icone={QrIcon}
          className='size-40'
        />
        <h2 className='fs-18.75'>Acesso rápido</h2>
        <p className='fs-14.25 lg:ml-17'>
          Acesse os principais módulos do ConectaTEA.
        </p>
      </div>
      <ul className='mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-5'>
        {atalhos.map((a) => (
          <li key={a.titulo}>
            <Link
              to={a.para}
              className='group linha-interativa rd-16 border-line flex h-full min-h-98 items-center border pr-12 pl-14'
            >
              <Selo
                icone={a.icone}
                tom={a.tom}
                className='size-62'
              />
              <span className='ml-16 min-w-0 flex-1'>
                <span className='fs-14.75 text-navy block leading-20 font-semibold'>
                  {a.titulo}
                </span>
                <span className='fs-12.75 block leading-17'>
                  <Linhas>{[...a.texto]}</Linhas>
                </span>
              </span>
              <ChevronRight
                aria-hidden='true'
                strokeWidth={2.6}
                className='text-primary -mt-8 size-19 transition-transform group-hover:translate-x-3'
              />
            </Link>
          </li>
        ))}
      </ul>
    </Cartao>
  )
}
