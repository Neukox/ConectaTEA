import { useId, useState } from 'react'
import { cx } from '~/shared/lib/cx'
import { SO_CELULAR, useTelaPequena } from '~/shared/lib/useTelaPequena'
import { curva, useToqueNoMes } from '~/shared/ui/grafico'
import { Tabela } from '~/shared/ui/Tabela'
import { marcos, rotuloDaData, type OpcoesDeGrafico } from './opcoesDeGrafico'

const CORES = ['#0b78f5', '#9a55f2', '#0ca696', '#f08c00', '#d6336c', '#5c6b8a']

/**
 * Uma linha por habilidade. No computador segue o quadro de 1672 px; no celular é mais alto e com
 * menos espaço nas margens, para os textos continuarem legíveis.
 */
export function EvolucaoHabilidades({
  historico,
  foco,
  grande = false,
}: OpcoesDeGrafico) {
  const { passo, datas: rotulos, habilidades } = historico
  const series = habilidades.map((h, i) => ({
    ...h,
    cor: CORES[i % CORES.length]!,
  }))
  const celular = useTelaPequena(SO_CELULAR)
  const pequena = celular || grande
  const id = useId()
  const [escolhida, setDestaque] = useState<string | null>(null)
  // Uma frase nova volta a comandar o destaque, mesmo depois de um toque na legenda.
  const frase = `${foco?.serie}|${foco?.mes}`
  const [ultimaFrase, setUltimaFrase] = useState(frase)
  if (frase !== ultimaFrase) {
    setUltimaFrase(frase)
    setDestaque(null)
  }
  const pedida = series.find((s) => s.nome === foco?.serie)?.nome
  const destaque = escolhida ?? pedida ?? null
  const [W, H, x0, x1, topo, base] = pequena
    ? [350, 236, 40, 326, 14, 204]
    : [690, 164, 58, 659, 7, 134]
  const X = rotulos.map(
    (_, i) => x0 + ((x1 - x0) * i) / Math.max(1, rotulos.length - 1),
  )
  const Y = (v: number) => base - (v / 100) * (base - topo)
  const { mes: tocado, eventos } = useToqueNoMes(X, W)
  const mes = tocado ?? foco?.mes ?? null
  const lido = mes ?? rotulos.length - 1

  return (
    <figure>
      <svg
        key={`${passo}-${rotulos.length}-${pequena}`}
        viewBox={`0 0 ${W} ${H}`}
        aria-hidden='true'
        className='w-full cursor-crosshair touch-pan-y overflow-visible select-none'
        {...eventos}
      >
        <rect
          width={W}
          height={H}
          fill='transparent'
        />
        <defs>
          {series.map((s, i) => (
            <linearGradient
              key={s.nome}
              id={`${id}-${i}`}
              x1='0'
              y1='0'
              x2='0'
              y2='1'
            >
              <stop
                offset='0'
                stopColor={s.cor}
                stopOpacity='.16'
              />
              <stop
                offset='1'
                stopColor={s.cor}
                stopOpacity='.02'
              />
            </linearGradient>
          ))}
        </defs>
        <g
          fill='#5d66a6'
          fontSize='13'
        >
          {[100, 75, 50, 25, 0].map((v) => (
            <g key={v}>
              <path
                d={`M${x0} ${Y(v)}H${x1}`}
                stroke={v ? '#e8eef9' : '#d5def1'}
              />
              <text
                x={x0 - 8}
                y={Y(v) + 4.5}
                textAnchor='end'
              >
                {pequena ? v : `${v}%`}
              </text>
            </g>
          ))}
          {X.map((x, i) => (
            <text
              key={x}
              x={x}
              y={H - 8}
              textAnchor='middle'
              fontWeight={mes === i ? 700 : 400}
              fill={mes === i ? '#060563' : undefined}
            >
              {rotuloDaData(historico, i, pequena)}
            </text>
          ))}
        </g>
        {mes !== null && (
          <path
            d={`M0 ${topo}V${base}`}
            stroke='#0064ff'
            strokeWidth='1.5'
            strokeDasharray='4 4'
            className='transition-transform duration-200'
            style={{ transform: `translateX(${X[mes]}px)` }}
          />
        )}
        {series.map((s, i) => {
          const { valores } = s
          const pontos = valores.flatMap((v, j) =>
            v === null ? [] : [{ mes: j, x: X[j]!, y: Y(v) }],
          )
          const linha = curva(pontos.map(({ x, y }) => [x, y]))
          const apagada = destaque !== null && destaque !== s.nome
          return (
            <g
              key={s.nome}
              className='transition-opacity duration-300'
              style={{ opacity: apagada ? 0.14 : 1 }}
            >
              <path
                d={linha && `${linha}V${base}H${pontos[0]!.x}Z`}
                fill={`url(#${id}-${i})`}
                className='animate-aparecer'
                style={{ animationDelay: `${600 + i * 120}ms` }}
              />
              <path
                d={linha}
                pathLength='1'
                strokeDasharray='1'
                className='animate-tracar'
                style={{ animationDelay: `${i * 120}ms` }}
                fill='none'
                stroke={s.cor}
                strokeWidth={destaque === s.nome ? 3.4 : 2.2}
              />
              {marcos(passo, pontos).map(({ mes: j, x, y }, k) => (
                <circle
                  key={rotulos[j]}
                  cx={x}
                  cy={y}
                  r={mes === j ? 8 : pequena ? 5 : 6}
                  fill={s.cor}
                  stroke='#fff'
                  strokeWidth='1.8'
                  className='animate-confirmar origin-center transition-[r] duration-200 [transform-box:fill-box]'
                  style={{ animationDelay: `${300 + i * 120 + k * 130}ms` }}
                />
              ))}
            </g>
          )
        })}
      </svg>
      <figcaption className='mt-8 lg:mt-6 lg:pl-8'>
        <span className='fs-14.5 text-navy mb-4 block font-semibold lg:sr-only'>
          {rotulos[lido]}
          {mes === null && !foco && (
            <span className='text-body font-normal'>
              {' '}
              · toque no gráfico para ler{' '}
              {passo === 'dia' ? 'outro dia' : 'outro mês'}
            </span>
          )}
        </span>
        <span
          className={cx(
            'grid grid-cols-1 gap-x-14 gap-y-2 min-[22rem]:grid-cols-2',
            !grande && 'lg:flex',
          )}
        >
          {series.map((s) => (
            <button
              key={s.nome}
              type='button'
              aria-pressed={destaque === s.nome}
              onClick={() => setDestaque((d) => (d === s.nome ? null : s.nome))}
              className={cx(
                'fs-13.5 rd-10 text-ink flex min-h-40 items-center gap-6 px-5 text-left leading-16 transition-colors hover:bg-[#eef5ff] lg:min-h-34 lg:whitespace-nowrap',
                destaque === s.nome && 'bg-[#e2efff] font-semibold',
              )}
            >
              <span
                aria-hidden='true'
                className='size-13 shrink-0 rounded-full'
                style={{ background: s.cor }}
              />
              {s.nome}
              <strong className='text-navy ml-auto font-bold tabular-nums lg:ml-4'>
                {s.valores[lido] == null ? '–' : `${s.valores[lido]}%`}
              </strong>
            </button>
          ))}
        </span>
      </figcaption>
      <Tabela
        titulo='Evolução geral nas habilidades'
        coluna={passo === 'dia' ? 'Dia' : 'Mês'}
        datas={rotulos}
        colunas={series.map((s) => ({
          nome: s.nome,
          valores: s.valores,
          unidade: '%',
        }))}
      />
    </figure>
  )
}
