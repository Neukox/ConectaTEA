import {
  Activity,
  BookOpen,
  Check,
  ChevronRight,
  Star,
  Utensils,
} from 'lucide-react'
import { anotacoesDe } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import type { Tema } from '~/shared/domain/tema'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import {
  Cartao,
  Linhas,
  LinkSeta,
  Selo,
  type Icone,
  type Tom,
} from '~/shared/ui'
import { GroupIcon, HeartIcon } from '~/shared/ui/icones'
import type { Marco } from '../../domain/resumo'

const estiloDoMarco: Record<Tema, { icone: Icone; tom: Tom; cor?: string }> = {
  comunicacao: { icone: Check, tom: 'teal' },
  social: { icone: GroupIcon, tom: 'roxo' },
  rotina: { icone: Utensils, tom: 'azul', cor: 'text-primary' },
  regulacao: { icone: HeartIcon, tom: 'ambar' },
  atencao: { icone: BookOpen, tom: 'ambar' },
  motora: { icone: Activity, tom: 'teal' },
}

export function MarcosObservados({
  perfil,
  className,
  marcos,
}: {
  perfil: Perfil
  className?: string
  marcos: Marco[]
}) {
  return (
    <Cartao
      className={cx(
        'atraso-4 animate-surgir px-14 pt-3 pb-6 lg:h-113',
        className,
      )}
    >
      <TituloCartao
        className='gap-14 pr-10'
        tituloClassName='fs-16.5'
        selo={
          <Selo
            tom='roxo'
            icone={Star}
            className='size-37 [&_svg]:fill-current'
          />
        }
        titulo='Últimos marcos observados'
        acao={
          <LinkSeta
            to={anotacoesDe[perfil]}
            contexto='os marcos'
          >
            Ver todos
          </LinkSeta>
        }
      />
      <ul className='mt-1 grid gap-8 sm:grid-cols-2 lg:-mr-2 lg:grid-cols-[repeat(4,minmax(0,1fr))]'>
        {marcos.map((m) => {
          const { icone, tom, cor } = estiloDoMarco[m.tema]
          return (
            <li
              key={m.id}
              className='rd-12 border-line relative flex min-h-64 items-center border pr-2 pl-5'
            >
              <Selo
                tom={tom}
                icone={icone}
                className='size-41'
              />
              <p className='fs-14.5 lg:fs-11.5 ml-10 min-w-0 flex-1 leading-19 lg:ml-7 lg:leading-14.5 lg:tracking-[-0.035em]'>
                <strong
                  className={cx(
                    'fs-14.5 lg:fs-12.5 block leading-20 font-semibold lg:leading-18',
                    cor ?? 'text-navy',
                  )}
                >
                  {m.data}
                </strong>
                <span className='line-clamp-3'>
                  <Linhas>{m.texto}</Linhas>
                </span>
              </p>
              <ChevronRight
                aria-hidden='true'
                strokeWidth={2.5}
                className='text-primary absolute top-18 right-5 size-15'
              />
            </li>
          )
        })}
      </ul>
      {marcos.length === 0 && (
        <p className='fs-14.5 py-14 text-center'>
          Os avanços nas metas aparecem aqui.
        </p>
      )}
    </Cartao>
  )
}
