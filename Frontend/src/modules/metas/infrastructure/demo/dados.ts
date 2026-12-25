import type { ContagemDeMetas, Meta, Prazo } from '../../domain/meta'

export const metasIniciais: Meta[] = [
  {
    id: 1,
    titulo: 'Comunicação funcional',
    texto: [
      'Aumentar a capacidade de se comunicar suas',
      'necessidades utilizando frases curtas ou recursos',
      'de comunicação alternativa.',
    ],
    area: 'Comunicação e linguagem',
    tema: 'comunicacao',
    status: 'Em andamento',
    prazo: '30 de jun. de 2025',
    valor: 70,
  },
  {
    id: 2,
    titulo: 'Rotina e autonomia',
    texto: [
      'Seguir a rotina diária com menor nível de apoio,',
      'incluindo higiene pessoal e organização do',
      'material escolar.',
    ],
    area: 'Autonomia e vida diária',
    tema: 'rotina',
    status: 'Em andamento',
    prazo: '15 de jun. de 2025',
    valor: 50,
  },
  {
    id: 3,
    titulo: 'Habilidades sociais',
    texto: [
      'Interagir de forma positiva com colegas durante',
      'brincadeiras e atividades em grupo.',
    ],
    area: 'Habilidades sociais',
    tema: 'social',
    status: 'Pausada',
    prazo: '31 de jul. de 2025',
    valor: 30,
  },
  {
    id: 4,
    titulo: 'Atenção e foco',
    texto: [
      'Manter a atenção em atividades dirigidas por',
      'períodos mais longos, com menos distrações.',
    ],
    area: 'Funções executivas',
    tema: 'atencao',
    status: 'Concluída',
    prazo: '10 de mai. de 2025',
    valor: 100,
  },
]

export const prazosIniciais: Prazo[] = [
  {
    titulo: 'Rotina e autonomia',
    falta: 'Prazo em 18 dias',
    data: '15/06/2025',
    tema: 'rotina',
  },
  {
    titulo: 'Comunicação funcional',
    falta: 'Prazo em 33 dias',
    data: '30/06/2025',
    tema: 'comunicacao',
  },
  {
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
