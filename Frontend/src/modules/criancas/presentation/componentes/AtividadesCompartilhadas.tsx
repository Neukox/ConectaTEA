import { Link } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { chamar } from '~/shared/lib/chamar'
import { cx } from '~/shared/lib/cx'
import {
  Cartao,
  EstadoVazio,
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
import type { AtividadeDaFamilia, FichaDaFamilia } from '../../domain/ficha'

const estiloDaAtividade: Record<
  AtividadeDaFamilia['tipo'],
  { icone: Icone; tom: Tom }
> = {
  sessao: { icone: CalendarSolidIcon, tom: 'roxo' },
  anotacao: { icone: DocIcon, tom: 'teal' },
  meta: { icone: TargetIcon, tom: 'teal' },
  familia: { icone: GroupIcon, tom: 'ambar' },
}

export function AtividadesCompartilhadas({
  className,
  ficha,
}: {
  className?: string
  ficha: FichaDaFamilia
}) {
  return (
    <Cartao
      className={cx(
        'atraso-4 animate-surgir px-11 pt-7 pb-6 lg:min-h-222',
        className,
      )}
    >
      <div className='flex items-center'>
        <Selo
          tom='azul'
          icone={DocIcon}
          className='size-44'
        />
        <div className='ml-16 min-w-0'>
          <h2 className='fs-16.5 leading-20 tracking-[-0.025em] lg:whitespace-nowrap'>
            Atividades recentes compartilhadas
          </h2>
          <p className='fs-13.75 leading-19'>
            Atualizações dos profissionais sobre {chamar(ficha).o}.
          </p>
        </div>
        <LinkSeta
          to={rotas.resp.anotacoes}
          contexto='as atividades'
          className='fs-13.25 mr-11 ml-auto'
        >
          Ver todas
        </LinkSeta>
      </div>
      {!ficha.atividades.length && (
        <EstadoVazio>As novidades da equipe aparecem aqui.</EstadoVazio>
      )}
      <ul className='mt-11'>
        {ficha.atividades.map((a, i) => (
          <li
            key={a.id}
            className='relative pl-5'
          >
            {i < ficha.atividades.length - 1 && (
              <span
                aria-hidden='true'
                className='absolute top-25 left-9 h-50 w-2 bg-[#dbe7fc]'
              />
            )}
            <Link
              to={rotas.resp.anotacoes}
              className='group rd-12 relative flex h-50 items-center border-b border-[#eef3fc] pr-2 hover:bg-[#f7fbff]'
            >
              <span
                aria-hidden='true'
                className={cx(
                  'size-9 rounded-full',
                  i ? 'bg-primary' : 'bg-[#7d4bf3]',
                )}
              />
              <Selo
                {...estiloDaAtividade[a.tipo]}
                className='ml-13 size-43'
              />
              <span className='ml-14 min-w-0 flex-1'>
                <span className='fs-14 text-navy line-clamp-1 leading-18 font-semibold'>
                  {a.titulo}
                </span>
                <span className='fs-13.5 line-clamp-1 leading-19'>
                  {a.nota}
                </span>
              </span>
              <span className='fs-12.75 mr-9 hidden whitespace-nowrap sm:block'>
                {a.quando}
              </span>
              <SetaCircular className='size-31' />
            </Link>
          </li>
        ))}
      </ul>
    </Cartao>
  )
}
