import { semMovimento } from '~/shared/lib/preferencias'
import { nivelDaVoz } from '~/shared/voz/audio'

/** O que o Capi está fazendo com as patas e com o corpo. */
export type Gesto =
  'calmo' | 'acenar' | 'apontar' | 'carinho' | 'explicar' | 'festa'

export interface PecasDoCapi {
  raiz: SVGSVGElement
  peca: (nome: string) => SVGElement
}

/** Um valor que persegue o alvo como uma mola: acelera, passa um pouco do ponto e assenta. */
class Mola {
  v = 0
  alvo: number
  x: number
  private forca: number
  private freio: number

  constructor(x: number, forca: number, freio: number) {
    this.x = x
    this.alvo = x
    this.forca = forca
    this.freio = freio
  }
  andar(dt: number) {
    this.v += (this.forca * (this.alvo - this.x) - this.freio * this.v) * dt
    this.x += this.v * dt
  }
}

const limitar = (n: number, a = -1, b = 1) => Math.min(b, Math.max(a, n))
const entre = (a: number, b: number) => a + Math.random() * (b - a)
const n1 = (n: number) => n.toFixed(1)

/** Última posição do mouse ou do dedo, que o Capi acompanha com o olhar. */
const ponteiro = { x: 0, y: 0, quando: -1e9 }
if (typeof window !== 'undefined')
  window.addEventListener(
    'pointermove',
    (e) =>
      Object.assign(ponteiro, {
        x: e.clientX,
        y: e.clientY,
        quando: performance.now(),
      }),
    { passive: true },
  )

const REPOUSO = { e: [136, 322], d: [264, 322] } as const
const OMBRO = { e: [122, 252], d: [278, 252] } as const

/**
 * Dá vida ao desenho. Nada é um laço fixo: respiração, olhar, piscadas e gestos têm ritmos próprios
 * e irregulares, e as partes soltas (orelhas, cachecol, coração) reagem ao movimento do corpo.
 */
export class MovimentoDoCapi {
  gesto: Gesto = 'calmo'
  /** Acompanha a voz que estiver tocando. */
  fala = false
  /** Ponto da tela para onde olhar e apontar. */
  olhar: (() => { x: number; y: number } | null) | undefined

  private quadro = 0
  private antes = 0
  private t = entre(0, 40)
  private desde = 0
  private gestoAntes: Gesto = 'calmo'
  private proximaPiscada = entre(1, 3)
  private piscando = -1
  private proximoOlhar = 0
  private proximaOrelha = entre(2, 6)
  private passeio = { x: 0, y: 0 }
  private vozAntes = 0
  private enfase = 0
  private caixa = { x: 0, y: 0, l: 1 }
  private medida = 0

  private giroX = new Mola(0, 60, 12)
  private giroY = new Mola(0, 60, 12)
  private tombo = new Mola(0, 48, 9)
  private pupilaX = new Mola(0, 260, 26)
  private pupilaY = new Mola(0, 260, 26)
  private boca = new Mola(0, 620, 36)
  private sorriso = new Mola(0.4, 70, 14)
  private olhos = new Mola(1, 900, 50)
  private testa = new Mola(0, 120, 14)
  private corpo = new Mola(0, 40, 8)
  private altura = new Mola(0, 170, 13)
  private orelhaE = new Mola(0, 210, 9)
  private orelhaD = new Mola(0, 210, 9)
  private pano = new Mola(0, 70, 5)
  private pingente = new Mola(0, 95, 4)
  private maoEx = new Mola(REPOUSO.e[0], 85, 12)
  private maoEy = new Mola(REPOUSO.e[1], 85, 12)
  private maoDx = new Mola(REPOUSO.d[0], 85, 12)
  private maoDy = new Mola(REPOUSO.d[1], 85, 12)

  private pecas: PecasDoCapi

  constructor(pecas: PecasDoCapi) {
    this.pecas = pecas
  }

  ligar() {
    this.desligar()
    if (semMovimento() || typeof requestAnimationFrame === 'undefined') {
      this.assentar()
      return
    }
    this.antes = performance.now()
    const passo = (agora: number) => {
      this.quadro = requestAnimationFrame(passo)
      const total = Math.min(0.1, (agora - this.antes) / 1000)
      this.antes = agora
      this.decidir(total, agora)
      for (let resto = total; resto > 0; resto -= 1 / 90)
        this.andar(Math.min(resto, 1 / 90))
      this.desenhar()
    }
    this.quadro = requestAnimationFrame(passo)
  }

  desligar() {
    cancelAnimationFrame(this.quadro)
    this.quadro = 0
  }

  /** Pose final de quem pediu menos movimento: o gesto certo, sem nada se mexer. */
  assentar() {
    this.alvosDoGesto(0.25, 0)
    this.sorriso.alvo = 0.8
    for (const m of this.molas()) m.x = m.alvo
    this.olhos.x = 1
    this.desenhar()
  }

  private molas(): Mola[] {
    return Object.values(this).filter((v): v is Mola => v instanceof Mola)
  }

  private andar(dt: number) {
    for (const m of this.molas()) m.andar(dt)
  }

  private direcao(agora: number) {
    // Medir a posição na tela a cada quadro custaria caro; quatro vezes por segundo basta.
    if (agora - this.medida > 250) {
      const r = this.pecas.raiz.getBoundingClientRect()
      this.caixa = {
        x: r.left + r.width / 2,
        y: r.top + r.height * 0.33,
        l: r.width || 1,
      }
      this.medida = agora
    }
    const alvo =
      this.olhar?.() ?? (agora - ponteiro.quando < 2200 ? ponteiro : null)
    if (!alvo) return null
    const alcance = Math.max(220, this.caixa.l * 1.6)
    return {
      x: limitar((alvo.x - this.caixa.x) / alcance),
      y: limitar((alvo.y - this.caixa.y) / alcance),
    }
  }

  private alvosDoGesto(ondula: number, lado: number) {
    const t = this.t
    const mao = (ex: number, ey: number, dx: number, dy: number) => {
      this.maoEx.alvo = ex
      this.maoEy.alvo = ey
      this.maoDx.alvo = dx
      this.maoDy.alvo = dy
    }
    const [ex, ey] = REPOUSO.e
    const [dx, dy] = REPOUSO.d
    switch (this.gesto) {
      case 'acenar':
        return mao(
          ex,
          ey,
          344 + Math.sin(t * 8.4) * 17 * ondula,
          168 - Math.cos(t * 8.4) * 5,
        )
      case 'apontar':
        return lado < 0
          ? mao(48 + Math.sin(t * 2.1) * 4, 232 + Math.sin(t * 1.7) * 5, dx, dy)
          : mao(
              ex,
              ey,
              352 + Math.sin(t * 2.1) * 4,
              232 + Math.sin(t * 1.7) * 5,
            )
      case 'carinho':
        return mao(
          168 + Math.sin(t * 1.6) * 3,
          282,
          232 - Math.sin(t * 1.6) * 3,
          282,
        )
      case 'explicar': {
        const sobe = this.vozAntes * 34
        return mao(
          100 + Math.sin(t * 1.9) * 8,
          292 - sobe * Math.max(0, Math.sin(t * 1.3)),
          306 + Math.sin(t * 2.3) * 9,
          284 - sobe * Math.max(0, Math.sin(t * 1.3 + 2.4)),
        )
      }
      case 'festa':
        return mao(
          62 + Math.sin(t * 11) * 9,
          142,
          338 - Math.sin(t * 11) * 9,
          142,
        )
      default:
        return mao(
          ex,
          ey + Math.sin(t * 1.4) * 1.5,
          dx,
          dy + Math.sin(t * 1.4 + 0.6) * 1.5,
        )
    }
  }

  private decidir(dt: number, agora: number) {
    this.t += dt
    this.desde += dt
    const t = this.t
    if (this.gesto !== this.gestoAntes) {
      this.gestoAntes = this.gesto
      this.desde = 0
      this.testa.v += 9
      if (this.gesto === 'festa') this.altura.v = -330
    }

    const voz = this.fala ? nivelDaVoz() : 0
    // Uma sílaba mais forte vira um pequeno aceno de cabeça.
    if (voz - this.vozAntes > 0.3) this.enfase = entre(0.5, 1)
    this.vozAntes += (voz - this.vozAntes) * Math.min(1, dt * 14)
    this.enfase *= Math.exp(-dt * 5)

    const foco = this.direcao(agora)
    this.proximoOlhar -= dt
    if (this.proximoOlhar < 0) {
      this.proximoOlhar = entre(1.4, 4.2)
      this.passeio = { x: entre(-0.6, 0.6), y: entre(-0.3, 0.35) }
    }
    const visto = foco ?? this.passeio
    this.pupilaX.alvo = visto.x
    this.pupilaY.alvo = visto.y
    const deriva = Math.sin(t * 0.61) * 0.12 + Math.sin(t * 0.97 + 1.3) * 0.09
    this.giroX.alvo = visto.x * 0.72 + deriva
    this.giroY.alvo =
      visto.y * 0.5 + Math.sin(t * 0.73) * 0.08 + this.enfase * 0.42
    this.tombo.alvo =
      Math.sin(t * 0.53) * 2.4 +
      Math.sin(t * 1.21 + 2) * 1.1 +
      visto.x * 2.5 +
      (this.gesto === 'acenar' ? -6 : this.gesto === 'carinho' ? 5 : 0) +
      Math.sin(t * 3.1) * this.vozAntes * 2.6
    this.corpo.alvo =
      Math.sin(t * 0.47 + 0.8) * 1.3 +
      (this.gesto === 'apontar' ? visto.x * 3 : 0)
    if (
      this.gesto === 'festa' &&
      this.desde < 1.5 &&
      this.altura.x > -1 &&
      this.altura.v > 0
    )
      this.altura.v = -300

    this.boca.alvo = voz
    const feliz = this.gesto === 'festa' || this.gesto === 'carinho'
    this.sorriso.alvo = feliz
      ? 1
      : this.gesto === 'acenar'
        ? 0.85
        : 0.45 + Math.sin(t * 0.4) * 0.15
    this.testa.alvo =
      this.enfase * 0.9 + (this.gesto === 'acenar' ? 0.4 : 0) - visto.y * 0.25

    this.proximaPiscada -= dt
    if (this.proximaPiscada < 0) {
      this.piscando = 0.13
      // De vez em quando vêm duas piscadas seguidas, como acontece de verdade.
      this.proximaPiscada = Math.random() < 0.18 ? 0.3 : entre(2.2, 5.6)
    }
    this.piscando -= dt
    this.olhos.alvo =
      this.piscando > 0 ? 0 : feliz ? 0.02 : 1 - this.sorriso.x * 0.1

    this.proximaOrelha -= dt
    if (this.proximaOrelha < 0) {
      this.proximaOrelha = entre(2.5, 7)
      ;(Math.random() < 0.5 ? this.orelhaE : this.orelhaD).v += entre(140, 240)
    }
    // Partes soltas recebem o embalo da cabeça e do corpo.
    this.orelhaE.alvo = -this.tombo.v * 0.35 + this.altura.v * 0.05
    this.orelhaD.alvo = -this.tombo.v * 0.35 - this.altura.v * 0.05
    this.pano.alvo =
      -this.tombo.v * 0.7 - this.corpo.v * 1.5 + Math.sin(t * 1.1) * 3
    this.pingente.alvo =
      -this.corpo.x * 2 - this.tombo.v * 0.45 + Math.sin(t * 0.9) * 1.6
    this.alvosDoGesto(this.desde < 3.4 ? 1 : 0.35, visto.x)
    // Depois de acenar por um tempo, a pata descansa.
    if (this.gesto === 'acenar' && this.desde > 4.6) {
      this.maoDx.alvo = REPOUSO.d[0]
      this.maoDy.alvo = REPOUSO.d[1]
      if (this.desde > 11) this.desde = 0
    }
  }

  private braco(lado: 'e' | 'd', x: number, y: number) {
    const { peca } = this.pecas
    const [ox, oy] = OMBRO[lado]
    const s = lado === 'e' ? -1 : 1
    const dist = Math.hypot(x - ox, y - oy)
    const dobra = Math.max(6, 74 - dist * 0.5)
    // O cotovelo sai para fora quando a pata está perto do corpo.
    const cx = (ox + x) / 2 + s * dobra * 0.75
    const cy = (oy + y) / 2 + (y < oy ? dobra * 0.7 : dobra * 0.15)
    const d = `M${ox} ${oy}Q${n1(cx)} ${n1(cy)} ${n1(x)} ${n1(y)}`
    for (const nome of ['sombra', 'pelo', 'luz'])
      peca(`braco-${lado}-${nome}`).setAttribute('d', d)
    const angulo = (Math.atan2(y - cy, x - cx) * 180) / Math.PI - 90
    peca(`mao-${lado}`).setAttribute(
      'transform',
      `translate(${n1(x)} ${n1(y)}) rotate(${n1(angulo)})`,
    )
  }

  private desenhar() {
    const { peca } = this.pecas
    const por = (nome: string, valor: string) =>
      peca(nome).setAttribute('transform', valor)
    const gx = this.giroX.x
    const gy = this.giroY.x
    const parado = semMovimento()
    const ar = parado
      ? 0
      : Math.sin(this.t * 1.65) + Math.sin(this.t * 3.3) * 0.12
    const salto = Math.min(6, this.altura.x)
    const amassa =
      salto > 0 ? 1 - salto * 0.012 : 1 + Math.min(0.05, -salto * 0.0011)

    por('tudo', `translate(0 ${n1(salto)})`)
    por(
      'chao',
      `translate(200 408) scale(${(1 + Math.min(0, salto) * 0.004).toFixed(3)} 1) translate(-200 -408)`,
    )
    por(
      'corpo',
      `translate(200 404) rotate(${this.corpo.x.toFixed(2)}) scale(${(1 / amassa + ar * 0.006).toFixed(4)} ${(amassa + ar * 0.014).toFixed(4)}) translate(-200 -404)`,
    )
    por('barriga', `translate(${n1(gx * 5)} ${n1(-ar * 1.2)})`)
    por(
      'cabeca',
      `translate(${n1(gx * 7)} ${n1(gy * 4 - ar * 2.2)}) rotate(${this.tombo.x.toFixed(2)} 200 226)`,
    )
    por(
      'orelha-e',
      `translate(${n1(-gx * 7)} ${n1(-gy * 5)}) rotate(${n1(this.orelhaE.x)} 130 62)`,
    )
    por(
      'orelha-d',
      `translate(${n1(-gx * 7)} ${n1(-gy * 5)}) rotate(${n1(-this.orelhaD.x)} 270 62)`,
    )
    por(
      'topete',
      `translate(${n1(gx * 3)} 0) rotate(${n1(-this.tombo.v * 0.5 + gx * 5)} 200 44)`,
    )
    por('bochechas', `translate(${n1(gx * 11)} ${n1(gy * 7)})`)
    por('focinho', `translate(${n1(gx * 19)} ${n1(gy * 12)})`)
    por('nariz', `translate(${n1(gx * 5)} ${n1(gy * 4)})`)
    por('laco-e', `rotate(${n1(this.pano.x)} 116 236)`)
    por('laco-e2', `rotate(${n1(this.pano.x * 1.7)} 110 240)`)
    por('coracao', `rotate(${n1(this.pingente.x)} 236 238)`)

    // Olhos: o mais distante fica um pouco mais estreito quando a cabeça vira.
    const abre = limitar(this.olhos.x, 0, 1.1)
    const bravo = n1(-this.testa.x * 6)
    for (const [lado, x, sinal] of [
      ['e', 138, -1],
      ['d', 262, 1],
    ] as const) {
      const perto = 1 - Math.max(0, gx * sinal) * 0.2
      por(
        `olho-${lado}`,
        `translate(${n1(x + gx * 13)} ${n1(101 + gy * 8)}) scale(${perto.toFixed(3)} 1)`,
      )
      por(`iris-${lado}`, `scale(1 ${Math.max(0.04, abre).toFixed(3)})`)
      por(
        `brilho-${lado}`,
        `translate(${n1(this.pupilaX.x * 3.4)} ${n1(this.pupilaY.x * 3)})`,
      )
      peca(`iris-${lado}`).setAttribute('opacity', abre < 0.22 ? '0' : '1')
      peca(`brilho-${lado}`).setAttribute('opacity', abre < 0.55 ? '0' : '1')
      peca(`feliz-${lado}`).setAttribute('opacity', abre < 0.22 ? '1' : '0')
      por(`testa-${lado}`, `translate(0 ${bravo})`)
    }

    // Boca: o contorno abre e fecha com a intensidade da voz.
    const a = limitar(this.boca.x, 0, 1.1)
    const s = this.sorriso.x
    const larga = 29 + s * 8 - a * 5
    const canto = 178 - s * 4
    const meio = 183 + s * 3
    const topo = `M${n1(200 - larga)} ${n1(canto)}Q${n1(200 - larga * 0.45)} ${n1(meio + 4)} 200 ${n1(meio - 6)}Q${n1(200 + larga * 0.45)} ${n1(meio + 4)} ${n1(200 + larga)} ${n1(canto)}`
    peca('boca-linha').setAttribute('d', topo)
    peca('boca-dentro').setAttribute(
      'd',
      `${topo}Q${n1(200 + larga * 0.75)} ${n1(meio + a * 32)} 200 ${n1(meio + a * 34)}Q${n1(200 - larga * 0.75)} ${n1(meio + a * 32)} ${n1(200 - larga)} ${n1(canto)}Z`,
    )
    peca('boca-dentro').setAttribute('opacity', a > 0.06 ? '1' : '0')
    por(
      'lingua',
      `translate(200 ${n1(meio + a * 30)}) scale(${(0.7 + a * 0.3).toFixed(2)} ${a.toFixed(2)})`,
    )
    peca('lingua').setAttribute('opacity', a > 0.25 ? '1' : '0')

    this.braco('e', this.maoEx.x, this.maoEy.x)
    this.braco('d', this.maoDx.x, this.maoDy.x)
  }
}
