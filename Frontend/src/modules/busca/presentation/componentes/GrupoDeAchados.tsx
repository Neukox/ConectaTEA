import {
  CalendarDays,
  ChevronRight,
  SquarePen,
  UserRound,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router'
import { focar } from '~/modules/foco'
import type { Perfil } from '~/shared/domain/perfil'
import { destacar } from '~/shared/lib/destaque'
import { Cartao, Selo, type Icone, type Tom } from '~/shared/ui'
import { TargetIcon } from '~/shared/ui/icones'
import type { Achado, TipoDeAchado } from '../../domain/achado'
import { destinoDe } from './destinoDe'

const grupos: Record<TipoDeAchado, { titulo: string; icone: Icone; tom: Tom }> =
  {
    crianca: { titulo: 'Crianças', icone: UsersRound, tom: 'azul' },
    profissional: { titulo: 'Profissionais', icone: UserRound, tom: 'teal' },
    sessao: { titulo: 'Sessões', icone: CalendarDays, tom: 'roxo' },
    anotacao: { titulo: 'Anotações', icone: SquarePen, tom: 'ambar' },
    meta: { titulo: 'Metas', icone: TargetIcon, tom: 'teal' },
  }

/** Leva a criança do resultado para as outras telas e mostra onde ele está na lista. */
function preparar({ tipo, id, crianca }: Achado) {
  if (crianca) focar(crianca)
  destacar(`${tipo}-${id}`)
}

export function GrupoDeAchados({
  tipo,
  itens,
  perfil,
}: {
  tipo: TipoDeAchado
  itens: Achado[]
  perfil: Perfil
}) {
  const { titulo, icone, tom } = grupos[tipo]
  return (
    <section aria-label={titulo}>
      <h2 className='fs-20 mt-20 mb-10 leading-26 lg:pl-5'>{titulo}</h2>
      <Cartao className='animate-surgir p-8'>
        <ul>
          {itens.map((achado) => (
            <li
              key={achado.id}
              className='border-line not-last:border-b'
            >
              <Link
                to={destinoDe(achado, perfil)}
                onClick={() => preparar(achado)}
                className='rd-14 flex items-center gap-14 p-10 transition-colors hover:bg-[#f2f8ff]'
              >
                <Selo
                  tom={tom}
                  icone={icone}
                  className='size-44 shrink-0'
                  iconeClassName='size-23'
                />
                <span className='min-w-0 flex-1'>
                  <span className='fs-17 text-navy block leading-22 font-semibold break-words'>
                    {achado.titulo}
                  </span>
                  <span className='fs-15 block leading-20'>
                    {achado.detalhe}
                  </span>
                </span>
                <ChevronRight
                  aria-hidden='true'
                  className='text-primary size-20 shrink-0'
                />
              </Link>
            </li>
          ))}
        </ul>
      </Cartao>
    </section>
  )
}
