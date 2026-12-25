import { Clock } from 'lucide-react'
import { Link } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import {
  Cartao,
  EstadoVazio,
  Linhas,
  LinkSeta,
  Selo,
  SetaCircular,
  type Icone,
  type Tom,
} from '~/shared/ui'
import {
  CalendarSolidIcon,
  DocIcon,
  GroupIcon,
  TargetIcon,
} from '~/shared/ui/icones'
import type { AtividadeDaEquipe, FichaDaEquipe } from '../../domain/ficha'

const estiloDaAtividade: Record<
  AtividadeDaEquipe['tipo'],
  { icone: Icone; tom: Tom; para: string }
> = {
  sessao: { icone: CalendarSolidIcon, tom: 'roxo', para: rotas.prof.sessoes },
  anotacao: { icone: DocIcon, tom: 'teal', para: rotas.prof.anotacoes },
  meta: { icone: TargetIcon, tom: 'teal', para: rotas.prof.metas },
  familia: { icone: GroupIcon, tom: 'azul', para: rotas.prof.anotacoes },
}
const alturasDasAtividades = [
  'lg:min-h-53',
  'lg:min-h-56',
  'lg:min-h-62',
  'lg:min-h-66',
]

export function UltimaAtividade({
  className,
  ficha,
}: {
  className?: string
  ficha: FichaDaEquipe
}) {
  return (
    <Cartao
      className={cx(
        'atraso-3 animate-surgir px-13 pt-8 pb-11 lg:min-h-319',
        className,
      )}
    >
      <TituloCartao
        className='gap-12 pr-8'
        tituloClassName='fs-17.25'
        selo={
          <Selo
            tom='gelo'
            icone={Clock}
            className='size-38'
          />
        }
        titulo='Última atividade'
        acao={
          <LinkSeta
            to={rotas.prof.notificacoes}
            contexto='as atividades'
          >
            Ver todas
          </LinkSeta>
        }
      />
      {!ficha.atividades.length && (
        <EstadoVazio>Nenhuma atividade registrada ainda.</EstadoVazio>
      )}
      <ul className='mt-4 grid gap-5 lg:-mx-1'>
        {ficha.atividades.map((a, i) => {
          const { icone, tom, para } = estiloDaAtividade[a.tipo]
          return (
            <li key={a.id}>
              <Link
                to={para}
                className={cx(
                  'group linha-interativa rd-14 border-line relative flex min-h-53 items-center border pr-5 pl-10',
                  alturasDasAtividades[i],
                )}
              >
                <Selo
                  tom={tom}
                  icone={icone}
                  className='size-45'
                />
                <span className='ml-20 min-w-0 flex-1'>
                  <span className='fs-14 text-navy block leading-18 font-semibold lg:before:float-right lg:before:h-18 lg:before:w-98'>
                    <Linhas>{a.titulo}</Linhas>
                  </span>
                  <span className='fs-13.75 block leading-19'>{a.nota}</span>
                </span>
                <span className='fs-13 mr-8 whitespace-pre max-lg:ml-auto max-lg:w-56 max-lg:shrink-0 max-lg:pl-6 max-lg:text-right max-lg:whitespace-normal lg:absolute lg:top-11 lg:right-51 lg:mr-0'>
                  {a.quando}
                </span>
                <SetaCircular className='size-29' />
              </Link>
            </li>
          )
        })}
      </ul>
    </Cartao>
  )
}
