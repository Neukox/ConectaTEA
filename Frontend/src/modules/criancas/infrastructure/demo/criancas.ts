import anaLista from '~/assets/avatar/ana-lista.webp'
import lucasLista from '~/assets/avatar/lucas-lista.webp'
import pedroLista from '~/assets/avatar/pedro-lista.webp'
import sofiaLista from '~/assets/avatar/sofia-lista.webp'
import type { Crianca } from '../../domain/crianca'

export const criancasIniciais: Crianca[] = [
  {
    nome: 'Lucas Silva',
    anos: 6,
    idade: '6 anos, 4 meses',
    status: 'Em acompanhamento',
    tom: 'azul',
    areas: ['Comunicação e linguagem', 'Interação social'],
    ativas: 3,
    total: 5,
    data: 'Quinta, 15 de maio',
    hora: '10:00',
    sessao: 'Sessão de acompanhamento',
    foto: lucasLista,
  },
  {
    nome: 'Ana Clara',
    anos: 5,
    idade: '5 anos, 8 meses',
    status: 'Em acompanhamento',
    tom: 'teal',
    areas: ['Habilidades sociais', 'Regulação emocional'],
    ativas: 4,
    total: 6,
    data: 'Sexta, 16 de maio',
    hora: '11:30',
    sessao: 'Treino de habilidades sociais',
    foto: anaLista,
  },
  {
    nome: 'Pedro Santos',
    anos: 4,
    idade: '4 anos, 11 meses',
    status: 'Em avaliação',
    tom: 'ambar',
    areas: ['Comunicação e linguagem', 'Autonomia'],
    ativas: 2,
    total: 4,
    data: 'Terça, 20 de maio',
    hora: '14:00',
    sessao: 'Comunicação e linguagem',
    foto: pedroLista,
  },
  {
    nome: 'Sofia Lima',
    anos: 7,
    idade: '7 anos, 2 meses',
    status: 'Em acompanhamento',
    tom: 'teal',
    areas: ['Regulação emocional', 'Flexibilidade cognitiva'],
    ativas: 5,
    total: 7,
    data: 'Quinta, 22 de maio',
    hora: '16:00',
    sessao: 'Regulação emocional',
    foto: sofiaLista,
  },
]
