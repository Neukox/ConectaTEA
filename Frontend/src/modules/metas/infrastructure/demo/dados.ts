import type { ContagemDeMetas, Meta, Prazo } from '../../domain/meta'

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
