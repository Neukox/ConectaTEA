import camila from '~/assets/avatar/camila-resp.webp'
import carlos from '~/assets/avatar/carlos.webp'
import juliana from '~/assets/avatar/juliana-resp.webp'
import lucas from '~/assets/avatar/lucas-vinculo.webp'
import mariana from '~/assets/avatar/mariana-lista.webp'
import rafael from '~/assets/avatar/rafael-resp.webp'
import type { Perfil } from '~/shared/domain/perfil'
import type { Circulo, Membro, NovoConvite } from '../../domain/circulo'
import type { Convite, ResultadoDoVinculo } from '../../domain/convite'
import type {
  RepositorioDeCirculos,
  ServicoDeVinculos,
} from '../../domain/ServicoDeVinculos'

const convite: Convite = {
  codigo: 'CTEA-7F3K-9D2M',
  papel: 'gestor',
  crianca: { nome: 'Lucas Silva', anos: 8, foto: lucas },
  profissional: {
    nome: 'Dra. Camila Rocha',
    area: 'Psicologia',
    registro: 'CRP 06/123456',
  },
}

export class VinculosDemo implements ServicoDeVinculos {
  readonly codigoDeExemplo = convite.codigo

  /** Qualquer código no formato certo encontra o Lucas. */
  async conferir() {
    return convite
  }

  async aceitar(): Promise<ResultadoDoVinculo> {
    return 'vinculado'
  }

  async listarPedidosFeitos() {
    return []
  }
}

const semAcoes = { podeRemover: false, podeReceberGestao: false }
const membrosIniciais: Membro[] = [
  {
    ...semAcoes,
    id: 'mariana',
    nome: 'Mariana Silva',
    papel: 'gestor',
    detalhe: 'Mãe',
    foto: mariana,
  },
  {
    id: 'carlos',
    nome: 'Carlos Silva',
    papel: 'responsavel',
    detalhe: 'Pai',
    foto: carlos,
    podeRemover: true,
    podeReceberGestao: true,
  },
  {
    ...semAcoes,
    id: 'camila',
    nome: 'Dra. Camila Rocha',
    papel: 'profissional',
    detalhe: 'Psicóloga',
    foto: camila,
    podeRemover: true,
  },
  {
    ...semAcoes,
    id: 'juliana',
    nome: 'Juliana Mendes',
    papel: 'profissional',
    detalhe: 'Fonoaudióloga',
    foto: juliana,
    podeRemover: true,
  },
  {
    ...semAcoes,
    id: 'rafael',
    nome: 'Rafael Costa',
    papel: 'profissional',
    detalhe: 'Terapeuta Ocupacional',
    foto: rafael,
    podeRemover: true,
  },
]

/** O círculo do Lucas, visto pela Mariana, que é a gestora, ou pela Dra. Camila. */
export class CirculosDemo implements RepositorioDeCirculos {
  private estado: Pick<Circulo, 'membros' | 'convites' | 'pedidos'> = {
    membros: membrosIniciais,
    convites: [],
    pedidos: [],
  }

  async obter(_crianca: string, perfil: Perfil): Promise<Circulo> {
    const souGestor = perfil === 'responsavel'
    const { membros, convites, pedidos } = this.estado
    return {
      souGestor,
      podeSair: !souGestor,
      membros: souGestor
        ? membros
        : membros.map((m) => ({ ...m, ...semAcoes })),
      convites,
      pedidos: souGestor ? pedidos : [],
    }
  }

  async convidar(_crianca: string, { papel, email }: NovoConvite) {
    const ate = '22/05/2025'
    const id = `convite-${this.estado.convites.length}`
    this.mudar({
      convites: [...this.estado.convites, { id, papel, email, ate }],
    })
    return { codigo: 'CTEA-4H8N-W6PB', ate }
  }

  async cancelarConvite(_crianca: string, convite: string) {
    this.mudar({
      convites: this.estado.convites.filter(({ id }) => id !== convite),
    })
  }

  async responderPedido(_crianca: string, pedido: string) {
    this.mudar({
      pedidos: this.estado.pedidos.filter(({ id }) => id !== pedido),
    })
  }

  async remover(_crianca: string, membro: string) {
    this.mudar({
      membros: this.estado.membros.filter(({ id }) => id !== membro),
    })
  }

  async passarGestao(_crianca: string, membro: string) {
    this.mudar({
      membros: this.estado.membros.map((m) =>
        m.papel === 'profissional'
          ? m
          : { ...m, papel: m.id === membro ? 'gestor' : 'responsavel' },
      ),
    })
  }

  async sair() {}

  private mudar(novo: Partial<typeof this.estado>) {
    this.estado = { ...this.estado, ...novo }
  }
}
