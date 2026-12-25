import fernanda from '~/assets/avatar/fernanda.webp'
import juliana from '~/assets/avatar/juliana.webp'
import mariana from '~/assets/avatar/mariana-psi.webp'
import rafael from '~/assets/avatar/rafael.webp'
import { contem } from '~/shared/lib/texto'
import { retrato } from '~/shared/lib/retrato'
import type {
  Conexao,
  FiltroDeProfissionais,
  Profissional,
} from '../../domain/profissional'
import type {
  DiretorioDeProfissionais,
  RedeDeConexoes,
} from '../../domain/RedeDeProfissionais'

const profissionais: Profissional[] = [
  {
    id: 'andre',
    nome: 'André Nogueira',
    profissao: 'Fisioterapeuta',
    registro: 'CREFITO 3/45678',
    foto: retrato('André'),
    areas: ['Coordenação motora'],
  },
  {
    id: 'fernanda',
    nome: 'Fernanda Lima',
    profissao: 'Fonoaudióloga',
    registro: 'CRFa 2-12345',
    foto: fernanda,
    areas: ['Comunicação e linguagem'],
  },
  {
    id: 'juliana',
    nome: 'Juliana Mendes',
    profissao: 'Psicopedagoga',
    registro: '',
    foto: juliana,
    areas: ['Autonomia', 'Interação social'],
  },
  {
    id: 'mariana',
    nome: 'Mariana Silva',
    profissao: 'Psicóloga',
    registro: 'CRP 06/654321',
    foto: mariana,
    areas: ['Regulação emocional', 'Interação social'],
  },
  {
    id: 'rafael',
    nome: 'Rafael Costa',
    profissao: 'Terapeuta Ocupacional',
    registro: 'CREFITO 3/98765',
    foto: rafael,
    areas: ['Autonomia', 'Coordenação motora'],
  },
]

const porId = (id: string) => profissionais.find((p) => p.id === id)!

export class DiretorioDemo implements DiretorioDeProfissionais {
  async buscar({ texto, area }: FiltroDeProfissionais) {
    const itens = profissionais.filter(
      ({ nome, profissao, areas }) =>
        contem(`${nome} ${profissao}`, texto) &&
        (!area || areas.includes(area)),
    )
    return { itens, temMais: false }
  }

  async listarAreas() {
    const nomes = new Set(profissionais.flatMap(({ areas }) => areas))
    return [...nomes].sort().map((nome) => ({ id: nome, nome }))
  }
}

export class ConexoesDemo implements RedeDeConexoes {
  private conexoes: Conexao[] = [
    { id: '1', situacao: 'recebida', profissional: porId('juliana') },
    { id: '2', situacao: 'aceita', profissional: porId('rafael') },
  ]

  async listar() {
    return this.conexoes
  }

  async pedir(id: string) {
    this.conexoes = [
      { id: String(Date.now()), situacao: 'enviada', profissional: porId(id) },
      ...this.conexoes,
    ]
  }

  async responder(id: string, aceitar: boolean) {
    if (!aceitar) return this.desfazer(id)
    this.conexoes = this.conexoes.map((c) =>
      c.id === id ? { ...c, situacao: 'aceita' } : c,
    )
  }

  async desfazer(id: string) {
    this.conexoes = this.conexoes.filter((c) => c.id !== id)
  }
}
