import camila from '~/assets/avatar/camila-sessao.webp'
import juliana from '~/assets/avatar/juliana-sessao.webp'
import rafael from '~/assets/avatar/rafael-sessao.webp'
import type {
  ContagemDeMetas,
  Meta,
  PassoDaMeta,
  Prazo,
} from '../../domain/meta'

const pessoas = {
  camila: { nome: 'Dra. Camila Rocha', area: 'Psicóloga', foto: camila },
  rafael: {
    nome: 'Rafael Costa',
    area: 'Terapeuta Ocupacional',
    foto: rafael,
  },
  juliana: { nome: 'Juliana Mendes', area: 'Fonoaudióloga', foto: juliana },
}

export const metasIniciais: Meta[] = [
  {
    id: '1',
    titulo: 'Comunicação funcional',
    texto: [
      'Aumentar a capacidade de se comunicar suas',
      'necessidades utilizando frases curtas ou recursos',
      'de comunicação alternativa.',
    ],
    area: 'Comunicação e linguagem',
    tema: 'comunicacao',
    status: 'Em andamento',
    prazo: '2025-06-30',
    valor: 70,
    autor: pessoas.juliana,
    podeEditar: true,
  },
  {
    id: '2',
    titulo: 'Rotina e autonomia',
    texto: [
      'Seguir a rotina diária com menor nível de apoio,',
      'incluindo higiene pessoal e organização do',
      'material escolar.',
    ],
    area: 'Autonomia e vida diária',
    tema: 'rotina',
    status: 'Em andamento',
    prazo: '2025-06-15',
    valor: 50,
    autor: pessoas.rafael,
    podeEditar: true,
  },
  {
    id: '3',
    titulo: 'Habilidades sociais',
    texto: [
      'Interagir de forma positiva com colegas durante',
      'brincadeiras e atividades em grupo.',
    ],
    area: 'Habilidades sociais',
    tema: 'social',
    status: 'Pausada',
    prazo: '2025-07-31',
    valor: 30,
    autor: pessoas.camila,
    podeEditar: true,
  },
  {
    id: '4',
    titulo: 'Atenção e foco',
    texto: [
      'Manter a atenção em atividades dirigidas por',
      'períodos mais longos, com menos distrações.',
    ],
    area: 'Funções executivas',
    tema: 'atencao',
    status: 'Concluída',
    prazo: '2025-05-10',
    valor: 100,
    autor: pessoas.camila,
    podeEditar: true,
  },
]

export const prazosIniciais: Prazo[] = [
  {
    id: '2',
    titulo: 'Rotina e autonomia',
    falta: 'Prazo em 18 dias',
    data: '15/06/2025',
    tema: 'rotina',
  },
  {
    id: '1',
    titulo: 'Comunicação funcional',
    falta: 'Prazo em 33 dias',
    data: '30/06/2025',
    tema: 'comunicacao',
  },
  {
    id: '3',
    titulo: 'Habilidades sociais',
    falta: 'Prazo em 64 dias',
    data: '31/07/2025',
    tema: 'social',
  },
]

/** Metas das outras crianças: contam no painel, mas não aparecem na lista do Lucas. */
export const metasDeOutrasCriancas: ContagemDeMetas = {
  'Em andamento': 5,
  Concluída: 2,
  Pausada: 1,
}

/** O caminho de cada meta até aqui, do mais novo ao mais antigo. */
export const passosIniciais: Record<string, PassoDaMeta[]> = {
  '1': [
    {
      tipo: 'progresso',
      dia: '12/05',
      hora: '16:45',
      de: 60,
      ate: 70,
      nota: 'Pediu água e brinquedos com frases de três palavras.',
    },
    { tipo: 'progresso', dia: '28/04', hora: '16:50', de: 40, ate: 60 },
    { tipo: 'progresso', dia: '31/03', hora: '16:48', de: 20, ate: 40 },
  ],
  '2': [
    {
      tipo: 'progresso',
      dia: '08/05',
      hora: '11:15',
      de: 40,
      ate: 50,
      nota: 'Guardou o material sozinho, com o quadro de rotina.',
    },
    { tipo: 'progresso', dia: '17/04', hora: '11:10', de: 20, ate: 40 },
  ],
  '3': [
    {
      tipo: 'pausa',
      dia: '05/05',
      hora: '09:30',
      nota: 'Rever a estratégia',
    },
    { tipo: 'progresso', dia: '14/04', hora: '10:55', de: 10, ate: 30 },
  ],
  '4': [
    { tipo: 'conclusao', dia: '10/05', hora: '10:52' },
    { tipo: 'progresso', dia: '10/05', hora: '10:51', de: 80, ate: 100 },
    { tipo: 'progresso', dia: '19/04', hora: '10:50', de: 50, ate: 80 },
  ],
}
