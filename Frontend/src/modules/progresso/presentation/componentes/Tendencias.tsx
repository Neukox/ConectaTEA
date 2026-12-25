import { ArrowUpRight, ChevronUp } from 'lucide-react'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Cartao, Linhas, Selo } from '~/shared/ui'
import { BarsIcon } from '~/shared/ui/icones'
import type { Historico } from '../../domain/historico'
import { avancoDe, recortar } from '../../domain/historico'

/** Uma por habilidade, na mesma ordem do histórico. */
const tendencias = [
  {
    texto: ['Grande evolução', 'neste período'],
    icone: ArrowUpRight,
    cor: 'text-[#8a22e8]',
    selo: 'bg-[#e2cdfd]',
    fundo: 'from-[#f1eefe] to-[#f7f3fe]',
  },
  {
    texto: ['Evolução', 'consistente'],
    icone: ChevronUp,
    cor: 'text-teal-strong',
    selo: 'bg-[#c3efe4]',
    fundo: 'from-[#e6f8f4] to-[#f1fbf9]',
  },
  {
    texto: ['Progresso', 'contínuo'],
    icone: ChevronUp,
    cor: 'text-primary-strong',
    selo: 'bg-[#c9e0ff]',
    fundo: 'from-[#e8f3fe] to-[#f1f8ff]',
  },
  {
    texto: ['Avanços', 'significativos'],
    icone: ArrowUpRight,
    cor: 'text-[#c25a00]',
    selo: 'bg-[#ffe0aa]',
    fundo: 'from-[#fff7e4] to-[#fffbf1]',
  },
]

/** Comparação dos últimos três meses. */
export function Tendencias({
  className,
  historicoCompleto,
}: {
  className?: string
  historicoCompleto: Historico
}) {
  const ultimosTresMeses = recortar(historicoCompleto, 3)
  return (
    <Cartao
      className={cx(
        'atraso-3 animate-surgir px-16 pt-8 pb-10 lg:h-181',
        className,
      )}
    >
      <TituloCartao
        className='gap-16'
        tituloClassName='fs-18.25'
        selo={
          <Selo
            quadrado
            tom='gelo'
            icone={BarsIcon}
            className='size-37'
          />
        }
        titulo='Tendência dos últimos 3 meses'
      />
      <ul className='mt-10 grid grid-cols-2 gap-12 lg:-mr-5 lg:grid-cols-4'>
        {tendencias.map((t, i) => {
          const habilidade = ultimosTresMeses.habilidades[i]
          if (!habilidade) return null
          return (
            <li
              key={habilidade.nome}
              className={cx(
                'rd-14 min-h-116 bg-gradient-to-br px-18 pt-12',
                t.fundo,
              )}
            >
              <p
                className={cx('fs-20 flex items-center gap-9 font-bold', t.cor)}
              >
                <span
                  aria-hidden='true'
                  className={cx(
                    'grid size-24 place-items-center rounded-full lg:-ml-1',
                    t.selo,
                  )}
                >
                  <t.icone
                    className='size-17'
                    strokeWidth={3}
                  />
                </span>
                <span>
                  +{avancoDe(habilidade)}{' '}
                  <span className='fs-13.5 font-semibold'>pontos</span>
                </span>
              </p>
              <h3 className='fs-14.75 text-ink mt-4 leading-21 font-medium whitespace-nowrap'>
                {habilidade.nome}
              </h3>
              <p className='fs-13.5 mt-4 leading-16'>
                <Linhas>{t.texto}</Linhas>
              </p>
            </li>
          )
        })}
      </ul>
    </Cartao>
  )
}
