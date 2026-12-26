import { Activity, BookOpen, Hand } from 'lucide-react'
import { Link } from 'react-router'
import { metasDe } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import type { Tema } from '~/shared/domain/tema'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import {
  Barra,
  Cartao,
  EstadoVazio,
  Etiqueta,
  LinkSeta,
  Selo,
  SetaCircular,
  type Icone,
  type Tom,
} from '~/shared/ui'
import {
  ChatSolidIcon,
  GroupIcon,
  HeartIcon,
  TargetIcon,
} from '~/shared/ui/icones'
import type { ProgressoDaMeta } from '../../domain/resumo'

const estiloDaArea: Record<Tema, { icone: Icone; tom: Tom; cor: string }> = {
  comunicacao: { icone: ChatSolidIcon, tom: 'azul', cor: 'bg-[#2489fb]' },
  social: { icone: GroupIcon, tom: 'azul', cor: 'bg-[#a366f5]' },
  rotina: { icone: Hand, tom: 'teal', cor: 'bg-[#19ab9d]' },
  regulacao: { icone: HeartIcon, tom: 'ambar', cor: 'bg-[#ffbb12]' },
  atencao: { icone: BookOpen, tom: 'ambar', cor: 'bg-[#ffbb12]' },
  motora: { icone: Activity, tom: 'teal', cor: 'bg-[#19ab9d]' },
}

export function ProgressoPorMeta({
  perfil,
  className,
  metas,
}: {
  perfil: Perfil
  className?: string
  metas: ProgressoDaMeta[]
}) {
  return (
    <Cartao
      className={cx(
        'atraso-3 animate-surgir px-14 pt-9 pb-8 lg:h-288',
        className,
      )}
    >
      <TituloCartao
        className='mb-5 gap-14 pr-14'
        tituloClassName='fs-18.25'
        selo={
          <Selo
            quadrado
            tom='gelo'
            icone={TargetIcon}
            className='size-38'
          />
        }
        titulo='Progresso por meta'
        acao={
          <LinkSeta
            to={metasDe[perfil]}
            contexto='as metas'
            className='fs-14.75'
          >
            Ver todas
          </LinkSeta>
        }
      />
      <ul>
        {metas.map((m) => {
          const { icone, tom, cor } = estiloDaArea[m.tema]
          return (
            <li key={m.id}>
              <Link
                to={metasDe[perfil]}
                className='group rd-12 flex h-57 items-center border-b border-[#eef3fc] pr-5 pl-9 hover:bg-[#f7fbff]'
              >
                <Selo
                  tom={tom}
                  icone={icone}
                  className='size-46'
                />
                <span className='ml-14 min-w-0 flex-1 lg:ml-24 lg:w-292 lg:flex-none'>
                  <span className='fs-14.75 mb-4 block leading-18 text-[#262d88]'>
                    {m.nome}
                  </span>
                  <Barra
                    valor={m.valor}
                    rotulo={m.nome}
                    cor={cor}
                    className='h-10'
                  />
                </span>
                <strong className='fs-17.5 text-navy mx-auto pl-8 font-extrabold'>
                  {m.valor}%
                </strong>
                <Etiqueta
                  tom='teal'
                  className='fs-13.5 h-26 px-10 max-sm:hidden'
                >
                  Em progresso
                </Etiqueta>
                <SetaCircular className='ml-14 size-30' />
              </Link>
            </li>
          )
        })}
      </ul>
      {metas.length === 0 && (
        <EstadoVazio>Nenhuma meta em andamento.</EstadoVazio>
      )}
    </Cartao>
  )
}
