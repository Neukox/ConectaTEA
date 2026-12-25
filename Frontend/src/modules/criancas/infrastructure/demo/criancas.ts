import anaLista from '~/assets/avatar/ana-lista.webp'
import lucasLista from '~/assets/avatar/lucas-lista.webp'
import pedroLista from '~/assets/avatar/pedro-lista.webp'
import sofiaLista from '~/assets/avatar/sofia-lista.webp'
import type { Crianca } from '../../domain/crianca'

export const criancasIniciais: Crianca[] = [
  {
    id: 'lucas-silva',
    nome: 'Lucas Silva',
    anos: 6,
    idade: '6 anos, 4 meses',
    status: 'Em acompanhamento',
    tom: 'azul',
    areas: ['Comunicação e linguagem', 'Interação social'],
    ativas: 3,
    total: 5,
    proxima: {
      dia: '2025-05-15',
      hora: '10:00',
      titulo: 'Sessão de acompanhamento',
    },
    foto: lucasLista,
  },
  {
    id: 'ana-clara',
    nome: 'Ana Clara',
    anos: 5,
    idade: '5 anos, 8 meses',
    status: 'Em acompanhamento',
    tom: 'teal',
    areas: ['Habilidades sociais', 'Regulação emocional'],
    ativas: 4,
    total: 6,
    proxima: {
      dia: '2025-05-16',
      hora: '11:30',
      titulo: 'Treino de habilidades sociais',
    },
    foto: anaLista,
  },
  {
    id: 'pedro-santos',
    nome: 'Pedro Santos',
    anos: 4,
    idade: '4 anos, 11 meses',
    status: 'Em avaliação',
    tom: 'ambar',
    areas: ['Comunicação e linguagem', 'Autonomia'],
    ativas: 2,
    total: 4,
    proxima: {
      dia: '2025-05-20',
      hora: '14:00',
      titulo: 'Comunicação e linguagem',
    },
    foto: pedroLista,
  },
  {
    id: 'sofia-lima',
    nome: 'Sofia Lima',
    anos: 7,
    idade: '7 anos, 2 meses',
    status: 'Em acompanhamento',
    tom: 'teal',
    areas: ['Regulação emocional', 'Flexibilidade cognitiva'],
    ativas: 5,
    total: 7,
    proxima: {
      dia: '2025-05-22',
      hora: '16:00',
      titulo: 'Regulação emocional',
    },
    foto: sofiaLista,
  },
]
