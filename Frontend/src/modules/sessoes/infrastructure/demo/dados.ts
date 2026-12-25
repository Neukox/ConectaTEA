import anaDash from '~/assets/avatar/ana-dash.webp'
import camilaSessao from '~/assets/avatar/camila-sessao.webp'
import julianaSessao from '~/assets/avatar/juliana-sessao.webp'
import lucasDash from '~/assets/avatar/lucas-dash.webp'
import pedroDash from '~/assets/avatar/pedro-dash.webp'
import rafaelSessao from '~/assets/avatar/rafael-sessao.webp'
import sofiaDash from '~/assets/avatar/sofia-dash.webp'
import type { Sessao, SessaoDeHoje } from '../../domain/sessao'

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

export const sessoesIniciais: Sessao[] = [
  {
    id: 1,
    crianca: 'Lucas Silva',
    anos: 8,
    foto: lucasDash,
    data: '15/05/2025',
    dia: 'Hoje',
    hora: '10:00',
    fim: '10:50',
    prof: pessoas.camila,
    tipo: 'individual',
    status: 'Em andamento',
  },
  {
    id: 2,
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
    id: 3,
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
    id: 4,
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
    id: 5,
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
    id: 6,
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
    id: 7,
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
    id: 8,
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

export const sessoesDeHoje: SessaoDeHoje[] = [
  {
    hora: '10:00',
    nome: 'Lucas Silva',
    tipo: 'Sessão de acompanhamento',
    foto: lucasDash,
  },
  {
    hora: '11:30',
    nome: 'Ana Clara',
    tipo: 'Treino de habilidades sociais',
    foto: anaDash,
  },
  {
    hora: '14:00',
    nome: 'Pedro',
    tipo: 'Comunicação e linguagem',
    foto: pedroDash,
  },
  {
    hora: '16:00',
    nome: 'Sofia',
    tipo: 'Regulação emocional',
    foto: sofiaDash,
  },
]
