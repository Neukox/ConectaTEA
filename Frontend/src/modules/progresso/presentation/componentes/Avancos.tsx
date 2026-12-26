import { Activity, BookOpen, Check } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { EstadoVazio, Linhas, Selo } from '~/shared/ui'
import {
  ChatsSolidIcon,
  DocIcon,
  GroupIcon,
  HeartIcon,
} from '~/shared/ui/icones'
import { useHistorico } from '../../application/useProgresso'
import { TOTAL_DE_PASSOS } from '../../domain/historico'
import { avancosDaFamilia } from '../../domain/resumo'

const estilo = {
  comunicacao: { icone: ChatsSolidIcon, tom: 'azul', cor: 'bg-[#138f92]' },
  social: { icone: GroupIcon, tom: 'roxo', cor: 'bg-[#8f4cf0]' },
  rotina: { icone: DocIcon, tom: 'teal', cor: 'bg-[#138f92]' },
  atencao: { icone: BookOpen, tom: 'ambar', cor: 'bg-[#c26a00]' },
  regulacao: { icone: HeartIcon, tom: 'ambar', cor: 'bg-[#c26a00]' },
  motora: { icone: Activity, tom: 'teal', cor: 'bg-[#138f92]' },
} as const

/** Cada passo alcançado acende na ordem, mais concreto do que uma porcentagem. */
function Marcos({
  feitos,
  total,
  rotulo,
  cor,
  className,
}: {
  feitos: number
  total: number
  rotulo: string
  cor: string
  className?: string
}) {
  return (
    <span
      role='img'
      aria-label={rotulo}
      className={cx('flex items-center gap-5', className)}
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className='relative grid h-20 flex-1 place-items-center overflow-hidden rounded-full bg-[#e3e9f7] text-white'
        >
          {i < feitos && (
            <span
              className={cx(
                'animate-crescer absolute inset-0 grid origin-left place-items-center rounded-full',
                cor,
              )}
              style={{ animationDelay: `${250 + i * 260}ms` }}
            >
              <Check
                className='size-14'
                strokeWidth={4}
              />
            </span>
          )}
        </span>
      ))}
    </span>
  )
}

/** Um cartão por área com meta em "Progresso compartilhado", usados no painel e no detalhe da criança. */
export function Avancos({
  crianca,
  compacto = false,
}: {
  /** Id da criança. */
  crianca: string
  compacto?: boolean
}) {
  const historico = useHistorico(crianca)
  if (!historico.habilidades.length)
    return (
      <EstadoVazio>
        Os avanços aparecem aqui quando a equipe registrar as primeiras metas.
      </EstadoVazio>
    )
  const avancos = avancosDaFamilia(historico)
  const tres = avancos.length > 2
  return (
    <ul
      className={cx(
        'grid gap-8',
        avancos.length === 2 && 'sm:grid-cols-2',
        tres && 'sm:grid-cols-3',
        compacto ? 'lg:gap-7' : 'lg:gap-11',
        tres &&
          (compacto
            ? 'lg:grid-cols-[238fr_242fr_253fr]'
            : 'lg:grid-cols-[242fr_228fr_228fr]'),
      )}
    >
      {avancos.map((a) => {
        const { icone, tom, cor } = estilo[a.area]
        return (
          <li
            key={a.area}
            className={cx(
              'rd-14 border-line border px-10 pb-9',
              compacto ? 'pt-8 lg:h-118 lg:px-13' : 'pt-9 lg:h-130',
            )}
          >
            <div className='flex'>
              <Selo
                icone={icone}
                tom={tom}
                className={compacto ? 'size-48 lg:-ml-6' : 'size-51'}
              />
              <div className={compacto ? 'ml-17 pt-1' : 'ml-15 pt-3'}>
                <h3
                  className={cx(
                    'leading-19 font-semibold whitespace-nowrap',
                    compacto ? 'fs-14.75' : 'fs-15.25 tracking-[-0.03em]',
                  )}
                >
                  {compacto ? a.titulo.replace(' funcional', '') : a.titulo}
                </h3>
                <p
                  className={cx(
                    'mt-2 leading-18.5',
                    compacto ? 'fs-13.75' : 'fs-14',
                  )}
                >
                  <Linhas>{a.texto}</Linhas>
                </p>
              </div>
            </div>
            <Marcos
              feitos={a.feitos}
              total={TOTAL_DE_PASSOS}
              rotulo={`${a.titulo}: ${a.feitos} de ${TOTAL_DE_PASSOS} passos alcançados`}
              cor={cor}
              className={compacto ? 'mt-6' : 'mt-9'}
            />
            <p
              className={cx(
                'text-ink mt-5 leading-20',
                compacto ? 'fs-13.75' : 'fs-14.5',
              )}
            >
              {a.aCaminho ? (
                'A caminho do primeiro passo'
              ) : (
                <>
                  <strong className='text-navy font-semibold'>
                    {a.feitos} de {TOTAL_DE_PASSOS}
                  </strong>{' '}
                  passos alcançados
                </>
              )}
            </p>
          </li>
        )
      })}
    </ul>
  )
}
