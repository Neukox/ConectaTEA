import { CalendarDays } from 'lucide-react'
import { metasDe } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Cartao, EstadoVazio, LinkSeta, Selo } from '~/shared/ui'
import { usePrazos } from '../../application/useMetas'
import { temasDeMeta } from './temasDeMeta'

export function ProximosPrazos({
  perfil,
  crianca,
  className,
}: {
  perfil: Perfil
  crianca: string
  className?: string
}) {
  const prazos = usePrazos(crianca)
  return (
    <Cartao
      className={cx(
        'atraso-2 animate-surgir px-13 pt-5 pb-9 lg:h-257',
        className,
      )}
    >
      <TituloCartao
        className='mb-3 h-46 gap-13 pr-7'
        tituloClassName='fs-19'
        selo={
          <Selo
            tom='gelo'
            icone={CalendarDays}
            className='size-44'
          />
        }
        titulo='Próximos prazos'
        acao={
          <LinkSeta
            to={metasDe[perfil]}
            contexto='os prazos'
            className='fs-15.25'
          >
            Ver todos
          </LinkSeta>
        }
      />
      <ul className='grid gap-4'>
        {prazos.map((p) => (
          <li
            key={p.id}
            className='rd-14 border-line flex h-62 items-center border pr-15 pl-9'
          >
            <Selo
              {...temasDeMeta[p.tema]}
              className='size-53'
            />
            <p className='ml-18 min-w-0'>
              <span className='fs-15.75 text-navy block truncate leading-22 font-semibold'>
                {p.titulo}
              </span>
              <span className='fs-14.75 block leading-21'>{p.falta}</span>
            </p>
            <span className='fs-15 ml-auto pl-8'>{p.data}</span>
          </li>
        ))}
      </ul>
      {prazos.length === 0 && (
        <EstadoVazio>Nenhum prazo em aberto.</EstadoVazio>
      )}
    </Cartao>
  )
}
