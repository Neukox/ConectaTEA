import { CalendarDays } from 'lucide-react'
import { rotas } from '~/shared/config/rotas'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Avatar, Cartao, EstadoVazio, LinkSeta, Selo } from '~/shared/ui'
import type { FichaDaEquipe } from '../../domain/ficha'

const coresDosHorarios = [
  'bg-[#dff1ff] text-[#0064b8]',
  'bg-[#d9f6ef] text-teal-strong',
  'bg-[#fff2d6] text-amber-strong',
]

export function AgendaDaCrianca({
  className,
  ficha,
}: {
  className?: string
  ficha: FichaDaEquipe
}) {
  return (
    <Cartao
      className={cx(
        'atraso-4 animate-surgir px-14 pt-5 pb-9 lg:min-h-214 lg:pb-7',
        className,
      )}
    >
      <TituloCartao
        className='gap-13 pr-6'
        tituloClassName='fs-17.25'
        selo={
          <Selo
            tom='gelo'
            icone={CalendarDays}
            className='size-38'
          />
        }
        titulo='Próximas sessões'
        acao={
          <LinkSeta
            to={rotas.prof.sessoes}
            contexto='as sessões'
          >
            Ver todas
          </LinkSeta>
        }
      />
      {!ficha.sessoes.length && (
        <EstadoVazio>Nenhuma sessão marcada.</EstadoVazio>
      )}
      <ul className='mt-4 grid gap-4 lg:-mx-2'>
        {ficha.sessoes.map((s, i) => (
          <li
            key={s.hora}
            className='rd-14 border-line relative flex h-50 items-center border px-7'
          >
            <time
              className={cx(
                'fs-15.5 rd-10 grid h-37 w-65 shrink-0 place-items-center font-semibold',
                coresDosHorarios[i % coresDosHorarios.length],
              )}
            >
              {s.hora}
            </time>
            <Avatar
              src={s.foto}
              className='ml-16 size-43'
            />
            <p className='ml-16 min-w-0'>
              <span className='fs-14 text-navy block leading-18 font-semibold'>
                {s.nome}
              </span>
              <span className='fs-13.25 block truncate leading-18'>
                {s.tipo}
              </span>
            </p>
            <span className='fs-13 absolute top-10 right-11'>{s.data}</span>
          </li>
        ))}
      </ul>
    </Cartao>
  )
}
