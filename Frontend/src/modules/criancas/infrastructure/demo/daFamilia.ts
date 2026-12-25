import anaCrianca from '~/assets/avatar/ana-crianca.webp'
import lucasCrianca from '~/assets/avatar/lucas-crianca.webp'
import pedroCrianca from '~/assets/avatar/pedro-crianca.webp'
import type { CriancaDaFamilia } from '../../domain/crianca'

export const criancasDaFamilia: CriancaDaFamilia[] = [
  {
    id: 'lucas-silva',
    nome: 'Lucas Silva',
    status: 'Em acompanhamento',
    anos: 8,
    foto: lucasCrianca,
    acompanhamento: 'Terapia ocupacional',
    resumo: [
      'Foco em habilidades de',
      'comunicação e autonomia',
      'no dia a dia.',
    ],
    atualizacao: '12/05/2025',
    nota: [
      'Sessão de terapia ocupacional',
      'com ótimos avanços na',
      'comunicação.',
    ],
    profissionais: [
      ['Dra. Camila Rocha', 'Psicologia'],
      ['Rafael Costa', 'Terapia Ocupacional'],
    ],
  },
  {
    id: 'ana-clara-silva',
    nome: 'Ana Clara Silva',
    status: 'Em acompanhamento',
    anos: 6,
    foto: anaCrianca,
    acompanhamento: 'Fonoaudiologia',
    resumo: [
      'Trabalhando a evolução',
      'da linguagem e da interação',
      'social.',
    ],
    atualizacao: '08/05/2025',
    nota: [
      'Sessão de fonoaudiologia',
      'com boas respostas nas',
      'atividades propostas.',
    ],
    profissionais: [
      ['Dra. Juliana Mendes', 'Fonoaudiologia'],
      ['Dra. Camila Rocha', 'Psicologia'],
    ],
  },
  {
    id: 'pedro-silva',
    nome: 'Pedro Silva',
    status: 'Em acompanhamento',
    anos: 4,
    foto: pedroCrianca,
    acompanhamento: 'Intervenção precoce',
    resumo: [
      'Estimulando a comunicação,',
      'o brincar funcional e a rotina',
      'do dia a dia.',
    ],
    atualizacao: '07/05/2025',
    nota: [
      'Sessão com avanços na',
      'atenção e maior interesse',
      'nas atividades em grupo.',
    ],
    profissionais: [
      ['Rafael Costa', 'Terapia Ocupacional'],
      ['Dra. Juliana Mendes', 'Fonoaudiologia'],
    ],
  },
]
