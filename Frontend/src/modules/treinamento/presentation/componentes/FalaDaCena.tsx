import {
  ChartNoAxesColumn,
  ChartSpline,
  ClipboardCheck,
  Eraser,
  Headphones,
  HousePlus,
  Target,
  TrendingUp,
  UsersRound,
} from 'lucide-react'
import type { Perfil } from '~/shared/domain/perfil'
import { cx } from '~/shared/lib/cx'
import type { Icone } from '~/shared/ui'
import type { IdDaCena } from '../conteudo/falas'
import { useLicoes } from '../licoes'
import { Conexao } from './Conexao'

const paraVoce: Record<
  Perfil,
  Array<{ icone: Icone; nome: string; cor: string }>
> = {
  profissional: [
    {
      icone: ClipboardCheck,
      nome: 'Registrar sessões',
      cor: 'bg-[#e1efff] text-primary-strong',
    },
    {
      icone: Target,
      nome: 'Acompanhar metas',
      cor: 'bg-[#ddf6f1] text-teal-strong',
    },
    {
      icone: ChartSpline,
      nome: 'Mostrar avanços',
      cor: 'bg-[#f0e8ff] text-purple-strong',
    },
  ],
  responsavel: [
    {
      icone: TrendingUp,
      nome: 'Ver os avanços',
      cor: 'bg-[#e1efff] text-primary-strong',
    },
    {
      icone: Headphones,
      nome: 'Entender a equipe',
      cor: 'bg-[#f0e8ff] text-purple-strong',
    },
    {
      icone: HousePlus,
      nome: 'Participar de casa',
      cor: 'bg-[#ddf6f1] text-teal-strong',
    },
  ],
}

const naSimulacao: typeof paraVoce.profissional = [
  {
    icone: UsersRound,
    nome: 'Pessoas fictícias',
    cor: 'bg-[#e1efff] text-primary-strong',
  },
  {
    icone: ChartNoAxesColumn,
    nome: 'Números fictícios',
    cor: 'bg-[#f0e8ff] text-purple-strong',
  },
  {
    icone: Eraser,
    nome: 'Nada fica guardado',
    cor: 'bg-[#ddf6f1] text-teal-strong',
  },
]

/** O nome do Capi saindo de dentro da palavra. */
function Nome() {
  return (
    <p className='fs-56 sm:fs-92 text-navy leading-[1.1] font-extrabold tracking-[-0.04em]'>
      {'capivara'.split('').map((letra, i) => (
        <span
          key={i}
          className={cx(
            'animate-surgir inline-block transition-colors',
            i < 4 ? 'text-[#0b8a7f]' : 'text-[#7d8fc6]',
          )}
          style={{ animationDelay: `${i * 70}ms` }}
        >
          {letra}
        </span>
      ))}
    </p>
  )
}

export function FalaDaCena({
  cena,
  perfil,
}: {
  cena: { id: IdDaCena; fala: string }
  perfil: Perfil
}) {
  const licoes = useLicoes()
  return (
    <div className='animate-surgir w-full min-w-0 text-center lg:max-w-600'>
      {cena.id === 'nome' && <Nome />}
      {cena.id === 'conexao' && <Conexao />}
      {(cena.id === 'perfil' || cena.id === 'simulacao') && (
        <ul className='grid grid-cols-3 gap-10 sm:gap-16'>
          {(cena.id === 'perfil' ? paraVoce[perfil] : naSimulacao).map(
            (p, i) => (
              <li
                key={p.nome}
                className='rd-22 animate-confirmar shadow-card grid content-start justify-items-center gap-12 bg-white px-8 py-18 sm:py-28'
                style={{ animationDelay: `${500 + i * 1100}ms` }}
              >
                <span
                  className={cx(
                    'baixa:size-48 grid size-60 place-items-center rounded-full sm:size-84',
                    p.cor,
                  )}
                >
                  <p.icone
                    aria-hidden='true'
                    className='size-31 sm:size-42'
                  />
                </span>
                <span className='fs-15.5 sm:fs-18.5 text-navy leading-[1.25] font-semibold'>
                  {p.nome}
                </span>
              </li>
            ),
          )}
        </ul>
      )}
      {cena.id === 'escolha' && (
        <ol className='grid grid-cols-2 gap-8 text-left sm:gap-12'>
          {licoes[perfil].map((l, i) => (
            <li
              key={l.id}
              className='rd-16 fs-15 sm:fs-16.5 animate-surgir baixa:py-7 text-navy shadow-card flex items-center gap-10 bg-white px-12 py-11 leading-[1.25] font-semibold'
              style={{ animationDelay: `${150 + i * 110}ms` }}
            >
              <span
                aria-hidden='true'
                className='fs-14.5 text-teal-strong grid size-28 shrink-0 place-items-center rounded-full bg-[#ddf6f1]'
              >
                {i + 1}
              </span>
              {l.titulo}
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
