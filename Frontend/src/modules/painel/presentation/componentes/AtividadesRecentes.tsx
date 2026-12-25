import { CalendarDays, Clock } from 'lucide-react'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { Cartao, EstadoVazio, Selo, type Icone, type Tom } from '~/shared/ui'
import { DocIcon, GroupIcon, TargetIcon } from '~/shared/ui/icones'
import type { AtividadeRecente } from '../../domain/painel'
import { Titulo } from './Titulo'
import { VerTodas } from './VerTodas'

const estiloDaAtividade: Record<
  AtividadeRecente['tipo'],
  { icone: Icone; tom: Tom }
> = {
  anotacao: { icone: DocIcon, tom: 'roxo' },
  sessao: { icone: CalendarDays, tom: 'azul' },
  meta: { icone: TargetIcon, tom: 'teal' },
  progresso: { icone: GroupIcon, tom: 'roxo' },
}
const alturas = ['lg:h-62', 'lg:h-60', 'lg:h-57', 'lg:h-46']

export function AtividadesRecentes({
  className,
  atividades,
}: {
  className?: string
  atividades: AtividadeRecente[]
}) {
  return (
    <Cartao
      className={cx(
        'atraso-2 animate-surgir px-16 pt-9 pb-6 lg:h-306',
        className,
      )}
    >
      <Titulo
        icone={Clock}
        tom='azul'
        titulo='Atividade recente'
        texto='Atualizações compartilhadas pelos profissionais.'
        selo='size-51'
        acao={
          <VerTodas
            para={rotas.resp.notificacoes}
            contexto='as atividades'
          />
        }
      />
      {!atividades.length && (
        <EstadoVazio>As novidades da equipe aparecem aqui.</EstadoVazio>
      )}
      <ul className='mt-6'>
        {atividades.map((a, i) => (
          <li
            key={a.id}
            className={cx(
              'relative flex items-start gap-13 pb-12 pl-6 lg:pb-0',
              alturas[i],
            )}
          >
            <span
              aria-hidden='true'
              className={cx(
                'mt-19 size-10 shrink-0 rounded-full',
                i ? 'bg-primary' : 'bg-[#5b4ff0]',
              )}
            />
            {i < atividades.length - 1 && (
              <span
                aria-hidden='true'
                className='absolute top-29 -bottom-19 left-10 w-2 bg-[#dbe7fc]'
              />
            )}
            <Selo
              {...estiloDaAtividade[a.tipo]}
              className='size-45'
            />
            <div className='ml-3 min-w-0 flex-1 pt-8'>
              <p className='fs-14.5 text-ink line-clamp-1 leading-19'>
                {a.titulo}
              </p>
              <p className='fs-13.75 line-clamp-1 leading-19'>{a.nota}</p>
            </div>
            <p className='fs-14 pt-9 pr-6 whitespace-nowrap'>
              {a.dia}
              <span
                aria-hidden='true'
                className='mx-8'
              >
                •
              </span>
              {a.hora}
            </p>
          </li>
        ))}
      </ul>
    </Cartao>
  )
}
