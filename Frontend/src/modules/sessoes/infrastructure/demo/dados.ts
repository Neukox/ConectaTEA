import anaDash from '~/assets/avatar/ana-dash.webp'
import camilaSessao from '~/assets/avatar/camila-sessao.webp'
import julianaSessao from '~/assets/avatar/juliana-sessao.webp'
import lucasDash from '~/assets/avatar/lucas-dash.webp'
import pedroDash from '~/assets/avatar/pedro-dash.webp'
import rafaelSessao from '~/assets/avatar/rafael-sessao.webp'
import sofiaDash from '~/assets/avatar/sofia-dash.webp'
import lucasSessao from '~/assets/avatar/lucas-sessao.webp'
import {
  DURACAO_EM_MINUTOS,
  type ProximaSessao,
  type Sessao,
} from '../../domain/sessao'

const pessoas = {
  camila: { nome: 'Dra. Camila Rocha', area: 'Psicóloga', foto: camilaSessao },
  rafael: {
    nome: 'Rafael Costa',
    area: 'Terapeuta Ocupacional',
    foto: rafaelSessao,
  },
  juliana: {
    nome: 'Juliana Mendes',
    area: 'Fonoaudióloga',
    foto: julianaSessao,
  },
}

const tipoDe = {
  camila: 'individual',
  rafael: 'ocupacional',
  juliana: 'fonoaudiologia',
} as const

/** O que toda sessão da demonstração tem igual. */
export const padrao = {
  duracao: DURACAO_EM_MINUTOS,
  nivel: 'TEA Nível 1',
  online: false,
  objetivos: [
    'Trabalhar a comunicação funcional',
    'Estimular a interação social',
    'Praticar estratégias de regulação emocional',
  ],
  podeEditar: true,
  podeRegistrar: true,
}

export const sessoesIniciais: Sessao[] = [
  {
    ...padrao,
    id: '1',
    criancaId: 'lucas-silva',
    crianca: 'Lucas Silva',
    anos: 8,
    foto: lucasDash,
    retrato: lucasSessao,
    data: '15/05/2025',
    dia: 'Hoje',
    hora: '10:00',
    fim: '10:50',
    prof: pessoas.camila,
    tipo: 'individual',
    status: 'Em andamento',
  },
  {
    ...padrao,
    id: '2',
    criancaId: 'ana-clara',
    crianca: 'Ana Clara',
    anos: 6,
    foto: anaDash,
    data: '15/05/2025',
    dia: 'Hoje',
    hora: '11:30',
    fim: '12:20',
    prof: pessoas.camila,
    tipo: 'grupo',
    status: 'Agendada',
  },
  {
    ...padrao,
    id: '3',
    criancaId: 'pedro-santos',
    crianca: 'Pedro Santos',
    anos: 7,
    foto: pedroDash,
    data: '15/05/2025',
    dia: 'Hoje',
    hora: '14:00',
    fim: '14:50',
    prof: pessoas.rafael,
    tipo: 'ocupacional',
    status: 'Agendada',
  },
  {
    ...padrao,
    id: '4',
    criancaId: 'sofia',
    crianca: 'Sofia',
    anos: 5,
    foto: sofiaDash,
    data: '15/05/2025',
    dia: 'Hoje',
    hora: '16:00',
    fim: '16:50',
    prof: pessoas.juliana,
    tipo: 'individual',
    status: 'Agendada',
  },
  {
    ...padrao,
    id: '5',
    criancaId: 'lucas-silva',
    crianca: 'Lucas Silva',
    anos: 8,
    foto: lucasDash,
    data: '16/05/2025',
    dia: 'Amanhã',
    hora: '10:00',
    fim: '10:50',
    prof: pessoas.camila,
    tipo: 'individual',
    status: 'Agendada',
  },
  {
    ...padrao,
    id: '6',
    criancaId: 'ana-clara',
    crianca: 'Ana Clara',
    anos: 6,
    foto: anaDash,
    data: '16/05/2025',
    dia: 'Amanhã',
    hora: '11:00',
    fim: '11:50',
    prof: pessoas.juliana,
    tipo: 'individual',
    status: 'Agendada',
  },
  {
    ...padrao,
    id: '7',
    criancaId: 'pedro-santos',
    crianca: 'Pedro Santos',
    anos: 7,
    foto: pedroDash,
    data: '16/05/2025',
    dia: 'Amanhã',
    hora: '14:00',
    fim: '14:50',
    prof: pessoas.rafael,
    tipo: 'grupo',
    status: 'Agendada',
  },
  {
    ...padrao,
    id: '8',
    criancaId: 'sofia',
    crianca: 'Sofia',
    anos: 5,
    foto: sofiaDash,
    data: '17/05/2025',
    dia: 'Sábado',
    hora: '09:00',
    fim: '09:50',
    prof: pessoas.camila,
    tipo: 'individual',
    status: 'Agendada',
  },
]

/** As outras do Lucas. Só a família vê a lista completa de uma criança. */
export const outrasDoLucas: Sessao[] = (
  [
    ['16/05/2025', 'Amanhã', '14:00', '15:00', 'juliana', 'Agendada'],
    ['19/05/2025', 'Segunda', '16:00', '17:00', 'rafael', 'Agendada'],
    ['12/05/2025', 'Segunda', '15:00', '15:50', 'juliana', 'Concluída'],
    ['08/05/2025', 'Quinta', '10:00', '10:50', 'camila', 'Concluída'],
    ['06/05/2025', 'Terça', '14:00', '14:50', 'rafael', 'Concluída'],
    ['05/05/2025', 'Segunda', '15:00', '15:50', 'juliana', 'Faltou'],
    ['30/04/2025', 'Quarta', '10:00', '10:50', 'camila', 'Concluída'],
    ['28/04/2025', 'Segunda', '15:00', '15:50', 'juliana', 'Concluída'],
    ['15/05/2025', 'Hoje', '15:00', '15:50', 'juliana', 'Agendada'],
  ] as const
).map(([data, dia, hora, fim, prof, status], i) => ({
  ...padrao,
  id: `lucas-${i + 1}`,
  criancaId: 'lucas-silva',
  crianca: 'Lucas Silva',
  anos: 8,
  foto: lucasDash,
  retrato: lucasSessao,
  data,
  dia,
  hora,
  fim,
  duracao: fim.endsWith(':00') ? 60 : DURACAO_EM_MINUTOS,
  prof: pessoas[prof],
  tipo: tipoDe[prof],
  status,
}))

export const proximasSessoes: ProximaSessao[] = [
  {
    id: '1',
    agora: true,
    hora: '10:00',
    nome: 'Lucas Silva',
    descricao: 'Sessão de acompanhamento',
    foto: lucasDash,
  },
  {
    id: '2',
    agora: false,
    hora: '11:30',
    nome: 'Ana Clara',
    descricao: 'Treino de habilidades sociais',
    foto: anaDash,
  },
  {
    id: '3',
    agora: false,
    hora: '14:00',
    nome: 'Pedro',
    descricao: 'Comunicação e linguagem',
    foto: pedroDash,
  },
  {
    id: '4',
    agora: false,
    hora: '16:00',
    nome: 'Sofia',
    descricao: 'Regulação emocional',
    foto: sofiaDash,
  },
]
