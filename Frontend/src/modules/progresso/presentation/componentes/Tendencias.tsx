import { ArrowUpRight, ChevronDown, ChevronUp, Minus } from 'lucide-react'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Cartao, EstadoVazio, Linhas, Selo, type Icone } from '~/shared/ui'
import { BarsIcon } from '~/shared/ui/icones'
import type { HistoricoMensal } from '../../domain/historico'
import { avancoDe, recortar } from '../../domain/historico'

/** Na ordem das cores do gráfico. */
const cores = [
  {
    cor: 'text-[#8a22e8]',
    selo: 'bg-[#e2cdfd]',
    fundo: 'from-[#f1eefe] to-[#f7f3fe]',
  },
  {
    cor: 'text-teal-strong',
    selo: 'bg-[#c3efe4]',
    fundo: 'from-[#e6f8f4] to-[#f1fbf9]',
  },
  {
    cor: 'text-primary-strong',
    selo: 'bg-[#c9e0ff]',
    fundo: 'from-[#e8f3fe] to-[#f1f8ff]',
  },
  {
    cor: 'text-[#c25a00]',
    selo: 'bg-[#ffe0aa]',
    fundo: 'from-[#fff7e4] to-[#fffbf1]',
  },
]

/** Do maior avanço para o menor: vale a primeira faixa alcançada. */
const faixas: Array<{ de: number; texto: string[]; icone: Icone }> = [
  { de: 45, texto: ['Grande evolução', 'neste período'], icone: ArrowUpRight },
  { de: 38, texto: ['Evolução', 'consistente'], icone: ChevronUp },
  { de: 30, texto: ['Progresso', 'contínuo'], icone: ChevronUp },
  { de: 15, texto: ['Avanços', 'significativos'], icone: ArrowUpRight },
  { de: 1, texto: ['Primeiros', 'avanços'], icone: ChevronUp },
  { de: 0, texto: ['No mesmo', 'ponto'], icone: Minus },
  { de: -100, texto: ['Vale rever', 'com a equipe'], icone: ChevronDown },
]

const PRIMEIRO_MES = { texto: ['Primeiro mês', 'de medição'], icone: Minus }

/** Comparação dos últimos três meses. */
export function Tendencias({
  className,
  historicoCompleto,
}: {
  className?: string
  historicoCompleto: HistoricoMensal
}) {
  const maiores = recortar(historicoCompleto, 3)
    .habilidades.map((h) => ({
      nome: h.nome,
      avanco: avancoDe(h),
      // Com um mês só não há tendência: a primeira medição aparece como ponto de partida.
      partida:
        h.valores.filter((v) => v !== null).length < 2
          ? h.valores.at(-1)
          : null,
    }))
    .sort((a, b) => b.avanco - a.avanco)
    .slice(0, cores.length)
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
        {maiores.map(({ nome, avanco, partida }, i) => {
          const t = cores[i]!
          const faixa =
            partida == null
              ? faixas.find(({ de }) => avanco >= de)!
              : PRIMEIRO_MES
          return (
            <li
              key={nome}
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
                  <faixa.icone
                    className='size-17'
                    strokeWidth={3}
                  />
                </span>
                <span>
                  {partida == null ? (
                    <>
                      {avanco > 0 && '+'}
                      {avanco}{' '}
                      <span className='fs-13.5 font-semibold'>pontos</span>
                    </>
                  ) : (
                    `${partida}%`
                  )}
                </span>
              </p>
              <h3 className='fs-14.75 text-ink mt-4 leading-21 font-medium whitespace-nowrap'>
                {nome}
              </h3>
              <p className='fs-13.5 mt-4 leading-16'>
                <Linhas>{faixa.texto}</Linhas>
              </p>
            </li>
          )
        })}
      </ul>
      {maiores.length === 0 && (
        <EstadoVazio>As tendências começam com a primeira meta.</EstadoVazio>
      )}
    </Cartao>
  )
}
