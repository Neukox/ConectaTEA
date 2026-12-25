import { useEffect, useId, useRef } from 'react'
import { cx } from '~/shared/lib/cx'
import { usePreferencias } from '~/shared/lib/preferencias'
import { MovimentoDoCapi, type Gesto } from './movimento'

export type { Gesto } from './movimento'

/**
 * O Capi. Um desenho vetorial articulado: `MovimentoDoCapi` cuida da respiração, do olhar, das
 * patas e da boca, que acompanha a voz.
 */
export function Capi({
  gesto = 'calmo',
  fala = false,
  olhar,
  className,
}: {
  gesto?: Gesto
  /** Mexe a boca com a voz que estiver tocando. */
  fala?: boolean
  /** Ponto da tela para onde olhar; sem ele, acompanha o mouse ou o dedo. */
  olhar?: () => { x: number; y: number } | null
  className?: string
}) {
  const id = useId().replace(/[^\w-]/g, '')
  const cor = (nome: string) => `url(#${id}${nome})`
  const svg = useRef<SVGSVGElement>(null)
  const motor = useRef<MovimentoDoCapi | null>(null)
  const { menosMovimento } = usePreferencias()

  useEffect(() => {
    const raiz = svg.current!
    const achadas = new Map<string, SVGElement>()
    const peca = (nome: string) => {
      let el = achadas.get(nome)
      if (!el)
        achadas.set(
          nome,
          (el = raiz.querySelector<SVGElement>(`[data-p="${nome}"]`)!),
        )
      return el
    }
    const m = (motor.current = new MovimentoDoCapi({ raiz, peca }))
    m.assentar()
    // Fora da tela, o Capi descansa e não gasta bateria.
    if (typeof IntersectionObserver === 'undefined') return
    const vigia = new IntersectionObserver(([e]) =>
      e!.isIntersecting ? m.ligar() : m.desligar(),
    )
    vigia.observe(raiz)
    return () => {
      vigia.disconnect()
      m.desligar()
    }
  }, [menosMovimento])

  useEffect(() => {
    const m = motor.current!
    Object.assign(m, { gesto, fala, olhar })
    if (menosMovimento) m.assentar()
  }, [gesto, fala, olhar, menosMovimento])

  const olho = (lado: 'e' | 'd') => (
    <g data-p={`olho-${lado}`}>
      <g data-p={`iris-${lado}`}>
        <ellipse
          rx='14.5'
          ry='18'
          fill={cor('olho')}
        />
        <g data-p={`brilho-${lado}`}>
          <ellipse
            cx='0'
            cy='7'
            rx='8'
            ry='6'
            fill='#a4602f'
            opacity='.55'
          />
          <circle
            cx='4.6'
            cy='-6.4'
            r='5.2'
            fill='#fff'
          />
          <circle
            cx='-4.6'
            cy='5.4'
            r='2.3'
            fill='#fff'
            opacity='.85'
          />
        </g>
      </g>
      <path
        data-p={`feliz-${lado}`}
        d='M-15 5Q0 -15 15 5'
        fill='none'
        stroke='#33180c'
        strokeWidth='5.6'
        strokeLinecap='round'
      />
      <path
        data-p={`testa-${lado}`}
        d={lado === 'e' ? 'M-13 -30Q-3 -37 9 -33' : 'M13 -30Q3 -37 -9 -33'}
        fill='none'
        stroke='#a85f2c'
        strokeWidth='4.6'
        strokeLinecap='round'
        opacity='.75'
      />
    </g>
  )

  const braco = (lado: 'e' | 'd') => (
    <g
      fill='none'
      strokeLinecap='round'
    >
      <path
        data-p={`braco-${lado}-sombra`}
        stroke='#c47538'
        strokeWidth='46'
      />
      <path
        data-p={`braco-${lado}-pelo`}
        stroke='#ea9a5b'
        strokeWidth='43.5'
      />
      <path
        data-p={`braco-${lado}-luz`}
        stroke='#f7bd88'
        strokeWidth='19'
        opacity='.5'
      />
    </g>
  )
  const pata = (lado: 'e' | 'd') => (
    <g data-p={`mao-${lado}`}>
      <ellipse
        cy='6'
        rx='22'
        ry='20'
        fill={cor('pata')}
      />
      <path
        d='M-8 15v8M0 17v9M8 15v8'
        fill='none'
        stroke='#6b3a1f'
        strokeWidth='3'
        strokeLinecap='round'
        opacity='.7'
      />
    </g>
  )

  return (
    <span
      aria-hidden='true'
      className={cx('block', className)}
    >
      <svg
        ref={svg}
        viewBox='10 0 380 420'
        className='block w-full overflow-visible'
      >
        <defs>
          <radialGradient
            id={`${id}cabeca`}
            cx='.4'
            cy='.26'
            r='.82'
          >
            <stop
              offset='0'
              stopColor='#fbc692'
            />
            <stop
              offset='.45'
              stopColor='#efa365'
            />
            <stop
              offset='.82'
              stopColor='#dd8546'
            />
            <stop
              offset='1'
              stopColor='#c26c32'
            />
          </radialGradient>
          <radialGradient
            id={`${id}corpo`}
            cx='.42'
            cy='.3'
            r='.8'
          >
            <stop
              offset='0'
              stopColor='#f4ae72'
            />
            <stop
              offset='.55'
              stopColor='#e6924f'
            />
            <stop
              offset='1'
              stopColor='#b9632b'
            />
          </radialGradient>
          <radialGradient id={`${id}barriga`}>
            <stop
              offset='0'
              stopColor='#ffd9b0'
              stopOpacity='.95'
            />
            <stop
              offset='.6'
              stopColor='#fbc795'
              stopOpacity='.55'
            />
            <stop
              offset='1'
              stopColor='#fbc795'
              stopOpacity='0'
            />
          </radialGradient>
          <radialGradient
            id={`${id}focinho`}
            cx='.42'
            cy='.22'
            r='.85'
          >
            <stop
              offset='0'
              stopColor='#c98a5c'
            />
            <stop
              offset='.55'
              stopColor='#ac6b40'
            />
            <stop
              offset='1'
              stopColor='#874b29'
            />
          </radialGradient>
          <radialGradient
            id={`${id}pata`}
            cx='.4'
            cy='.25'
            r='.85'
          >
            <stop
              offset='0'
              stopColor='#b67449'
            />
            <stop
              offset='1'
              stopColor='#7d4425'
            />
          </radialGradient>
          <radialGradient
            id={`${id}olho`}
            cx='.5'
            cy='.85'
            r='.95'
          >
            <stop
              offset='0'
              stopColor='#6d3a1c'
            />
            <stop
              offset='.55'
              stopColor='#34190d'
            />
            <stop
              offset='1'
              stopColor='#1d0c06'
            />
          </radialGradient>
          <radialGradient id={`${id}rosa`}>
            <stop
              offset='0'
              stopColor='#ff8d7c'
              stopOpacity='.62'
            />
            <stop
              offset='1'
              stopColor='#ff8d7c'
              stopOpacity='0'
            />
          </radialGradient>
          <radialGradient id={`${id}brilho`}>
            <stop
              offset='0'
              stopColor='#fff'
              stopOpacity='.5'
            />
            <stop
              offset='1'
              stopColor='#fff'
              stopOpacity='0'
            />
          </radialGradient>
          <radialGradient id={`${id}chao`}>
            <stop
              offset='0'
              stopColor='#1d3a78'
              stopOpacity='.26'
            />
            <stop
              offset='1'
              stopColor='#1d3a78'
              stopOpacity='0'
            />
          </radialGradient>
          <linearGradient
            id={`${id}pano`}
            x1='0'
            y1='0'
            x2='.25'
            y2='1'
          >
            <stop
              offset='0'
              stopColor='#5fe0e6'
            />
            <stop
              offset='.5'
              stopColor='#2dc4d1'
            />
            <stop
              offset='1'
              stopColor='#1698ab'
            />
          </linearGradient>
          <linearGradient
            id={`${id}amor`}
            x1='.2'
            y1='0'
            x2='.7'
            y2='1'
          >
            <stop
              offset='0'
              stopColor='#eadcff'
            />
            <stop
              offset='1'
              stopColor='#b48cf6'
            />
          </linearGradient>
        </defs>

        <ellipse
          data-p='chao'
          cx='200'
          cy='406'
          rx='132'
          ry='13'
          fill={cor('chao')}
        />
        <g data-p='tudo'>
          <g data-p='corpo'>
            <g data-p='laco-e'>
              <path
                data-p='laco-e2'
                d='M118 232C92 236 62 262 54 296C51 309 60 314 68 306C70 318 82 320 88 309C102 290 118 262 126 246Z'
                fill='#1698ab'
              />
              <path
                d='M122 226C96 204 62 204 50 224C42 238 52 252 68 252C88 254 110 248 126 244Z'
                fill={cor('pano')}
              />
              <path
                d='M112 234C96 224 80 222 66 228'
                fill='none'
                stroke='#0f8296'
                strokeWidth='3'
                strokeLinecap='round'
                opacity='.55'
              />
            </g>
            <path
              d='M200 204C268 204 314 262 322 330C328 384 282 404 200 404C118 404 72 384 78 330C86 262 132 204 200 204Z'
              fill={cor('corpo')}
            />
            <ellipse
              data-p='barriga'
              cx='200'
              cy='334'
              rx='84'
              ry='68'
              fill={cor('barriga')}
            />
            {[146, 254].map((x) => (
              <g key={x}>
                <ellipse
                  cx={x}
                  cy='389'
                  rx='39'
                  ry='19'
                  fill={cor('pata')}
                />
                <path
                  d={`M${x - 13} 394v9M${x} 396v10M${x + 13} 394v9`}
                  stroke='#6b3a1f'
                  strokeWidth='3'
                  strokeLinecap='round'
                  opacity='.6'
                />
              </g>
            ))}
            {braco('e')}
            {braco('d')}
            <ellipse
              cx='200'
              cy='254'
              rx='98'
              ry='19'
              fill='#8f4a1f'
              opacity='.24'
            />
            <path
              d='M112 198C140 222 260 222 288 198C302 206 308 224 298 240C286 264 114 264 102 240C92 224 98 206 112 198Z'
              fill={cor('pano')}
            />
            <path
              d='M110 228C150 246 246 247 290 228M122 243C160 254 226 255 268 245'
              fill='none'
              stroke='#0f8296'
              strokeWidth='3'
              strokeLinecap='round'
              opacity='.4'
            />
            <path
              d='M112 215C160 234 240 234 288 215'
              fill='none'
              stroke='#aef4f4'
              strokeWidth='4'
              strokeLinecap='round'
              opacity='.6'
            />
            <g data-p='coracao'>
              <path
                d='M236 292C208 272 206 248 221 242C229 239 234 243 236 249C238 243 243 239 251 242C266 248 264 272 236 292Z'
                fill={cor('amor')}
                stroke='#8a55e2'
                strokeWidth='6'
                strokeLinejoin='round'
              />
              <path
                d='M222 254C221 250 223 248 226 248'
                fill='none'
                stroke='#fff'
                strokeWidth='4'
                strokeLinecap='round'
              />
            </g>
          </g>

          <g data-p='cabeca'>
            {(
              [
                ['e', 122],
                ['d', 278],
              ] as const
            ).map(([lado, x]) => (
              <g
                key={lado}
                data-p={`orelha-${lado}`}
              >
                <circle
                  cx={x}
                  cy='50'
                  r='22'
                  fill='#d9813f'
                />
                <circle
                  cx={x}
                  cy='48.5'
                  r='19.5'
                  fill='#eea062'
                />
                <ellipse
                  cx={x}
                  cy='52'
                  rx='10.5'
                  ry='12'
                  fill='#a9603a'
                />
              </g>
            ))}
            <path
              d='M200 30C256 30 296 52 304 104C312 160 306 226 200 228C94 226 88 160 96 104C104 52 144 30 200 30Z'
              fill={cor('cabeca')}
            />
            <ellipse
              cx='168'
              cy='68'
              rx='62'
              ry='26'
              fill={cor('brilho')}
            />
            <g
              data-p='topete'
              fill='none'
              stroke='#c4702f'
              strokeWidth='5'
              strokeLinecap='round'
            >
              <path d='M200 42C197 32 199 24 205 19M190 43C184 35 184 29 187 24M210 43C212 36 217 32 222 31' />
            </g>
            <g data-p='bochechas'>
              <ellipse
                cx='118'
                cy='156'
                rx='27'
                ry='21'
                fill={cor('rosa')}
              />
              <ellipse
                cx='282'
                cy='156'
                rx='27'
                ry='21'
                fill={cor('rosa')}
              />
            </g>
            {olho('e')}
            {olho('d')}
            <g data-p='focinho'>
              <path
                d='M200 114C250 114 272 134 274 166C276 202 246 219 200 219C154 219 124 202 126 166C128 134 150 114 200 114Z'
                fill={cor('focinho')}
              />
              <ellipse
                cx='182'
                cy='130'
                rx='42'
                ry='11'
                fill={cor('brilho')}
              />
              <path
                data-p='boca-dentro'
                fill='#5b1f1c'
              />
              <ellipse
                data-p='lingua'
                rx='14'
                ry='8'
                fill='#f2857f'
              />
              <path
                data-p='boca-linha'
                fill='none'
                stroke='#3b1c0e'
                strokeWidth='5'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
              <g data-p='nariz'>
                <path
                  d='M200 156V176'
                  stroke='#3b1c0e'
                  strokeWidth='4.6'
                  strokeLinecap='round'
                />
                <ellipse
                  cx='181'
                  cy='145'
                  rx='8.5'
                  ry='6'
                  transform='rotate(-22 181 145)'
                  fill='#3b1c0e'
                />
                <ellipse
                  cx='219'
                  cy='145'
                  rx='8.5'
                  ry='6'
                  transform='rotate(22 219 145)'
                  fill='#3b1c0e'
                />
                <circle
                  cx='178'
                  cy='139.5'
                  r='1.8'
                  fill='#fff'
                  opacity='.6'
                />
                <circle
                  cx='222'
                  cy='139.5'
                  r='1.8'
                  fill='#fff'
                  opacity='.6'
                />
              </g>
            </g>
          </g>
          {pata('e')}
          {pata('d')}
        </g>
      </svg>
    </span>
  )
}
