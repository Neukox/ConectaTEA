import { SO_CELULAR, useTelaPequena } from '~/shared/lib/useTelaPequena'
import { useToqueNoMes } from '~/shared/ui/grafico'
import { Tabela } from '~/shared/ui/Tabela'
import { marcos, rotuloDaData, type OpcoesDeGrafico } from './opcoesDeGrafico'

/** Barras de sessões e anotações com a linha do progresso geral. */
export function SessoesEProgresso({
  historico,
  foco,
  grande = false,
}: OpcoesDeGrafico) {
  const {
    passo,
    datas: rotulos,
    sessoes,
    anotacoes,
    geral: progresso,
  } = historico
  const colunas = [
    { nome: 'Sessões', cor: '#a77cf3', valores: sessoes },
    { nome: 'Anotações', cor: '#d3bffb', valores: anotacoes },
  ]
  const celular = useTelaPequena(SO_CELULAR)
  const pequena = celular || grande
  const [W, H, x0, x1, topo, base] = pequena
    ? [350, 220, 34, 312, 14, 188]
    : [586, 96, 42, 544, 7, 74]
  const vao = (x1 - x0) / rotulos.length
  const X = rotulos.map((_, i) => x0 + vao * (i + 0.5))
  /** O eixo cresce de 20 em 20 para caber o mês mais cheio; nos dias, de 4 em 4. */
  const degrau = passo === 'dia' ? 4 : 20
  const teto = Math.max(
    degrau,
    Math.ceil(Math.max(...sessoes, ...anotacoes) / degrau) * degrau,
  )
  const altura = (parte: number) => base - parte * (base - topo)
  const Y = (v: number) => altura(v / teto)
  const barra = Math.min(26, vao / 3.4)
  const { mes: tocado, eventos } = useToqueNoMes(X, W)
  const mes = tocado ?? foco?.mes ?? null
  const apagada = (nome: string) =>
    foco?.serie && foco.serie !== nome ? 0.25 : 1
  const lido = mes ?? rotulos.length - 1
  const linha = progresso.flatMap((v, i) =>
    v === null ? [] : [{ mes: i, x: X[i]!, y: altura(v / 100) }],
  )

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
        <g
          fontSize={pequena ? 13 : 12}
          fill='#5d66a6'
        >
          {(pequena ? [1, 0.75, 0.5, 0.25, 0] : [1, 0.5, 0]).map((v) => (
            <g key={v}>
              <path
                d={`M${x0} ${altura(v)}H${x1}`}
                stroke={v ? '#edf2fb' : '#d5def1'}
              />
              <text
                x={x0 - 8}
                y={altura(v) + 4}
                textAnchor='end'
              >
                {v * teto}
              </text>
              <text
                x={x1 + 6}
                y={altura(v) + 4}
                fill='#007f79'
              >
                {v * 100}%
              </text>
            </g>
          ))}
          {X.map((x, i) => (
            <text
              key={x}
              x={x}
              y={H - 4}
              textAnchor='middle'
              fontWeight={mes === i ? 700 : 400}
              fill={mes === i ? '#060563' : undefined}
            >
              {rotuloDaData(historico, i, pequena)}
            </text>
          ))}
        </g>
        {X.map((x, i) => (
          <g
            key={x}
            className='transition-opacity duration-200'
            style={{ opacity: mes === null || mes === i ? 1 : 0.4 }}
          >
            {colunas.map((c, k) => {
              const v = c.valores[i]!
              return (
                <rect
                  key={c.nome}
                  x={x + (k ? 1 : -barra - 1)}
                  y={Y(v)}
                  width={barra}
                  height={base - Y(v)}
                  rx={Math.min(3, barra / 3)}
                  fill={c.cor}
                  opacity={apagada(c.nome)}
                  className='animate-subir origin-bottom [transform-box:fill-box]'
                  style={{ animationDelay: `${i * 90 + k * 60}ms` }}
                />
              )
            })}
          </g>
        ))}
        <g
          className='transition-opacity duration-300'
          opacity={apagada('Progresso')}
        >
          <path
            d={linha.map(({ x, y }, i) => `${i ? 'L' : 'M'}${x} ${y}`).join('')}
            fill='none'
            stroke='#0b8a7f'
            strokeWidth='2.4'
            pathLength='1'
            strokeDasharray='1'
            className='animate-tracar'
            style={{ animationDelay: '500ms' }}
          />
          {marcos(passo, linha).map(({ mes: i, x, y }) => (
            <circle
              key={x}
              cx={x}
              cy={y}
              r={mes === i ? 7 : passo === 'dia' ? 3.5 : 5}
              fill='#0b8a7f'
              stroke='#fff'
              strokeWidth='1.5'
              className='transition-[r] duration-200'
            />
          ))}
        </g>
      </svg>
      <figcaption className='fs-14 lg:fs-13.25 text-ink mt-6 flex flex-wrap justify-center gap-x-22 gap-y-4 lg:mt-3'>
        <span className='text-navy font-semibold'>{rotulos[lido]}</span>
        {colunas.map((c) => (
          <span
            key={c.nome}
            className='flex items-center gap-6'
          >
            <span
              aria-hidden='true'
              className='size-12 rounded-sm'
              style={{ background: c.cor }}
            />
            {c.nome}
            <strong className='text-navy tabular-nums'>
              {c.valores[lido]}
            </strong>
          </span>
        ))}
        <span className='flex items-center gap-6'>
          <span
            aria-hidden='true'
            className='h-3 w-18 rounded-full bg-[#0b8a7f]'
          />
          Progresso
          <strong className='text-navy tabular-nums'>
            {progresso[lido] == null ? '–' : `${progresso[lido]}%`}
          </strong>
        </span>
      </figcaption>
      <Tabela
        titulo='Relação entre sessões, anotações e progresso'
        coluna={passo === 'dia' ? 'Dia' : 'Mês'}
        datas={rotulos}
        colunas={[
          ...colunas.map((c) => ({ nome: c.nome, valores: c.valores })),
          { nome: 'Progresso geral', valores: progresso, unidade: '%' },
        ]}
      />
    </figure>
  )
}
