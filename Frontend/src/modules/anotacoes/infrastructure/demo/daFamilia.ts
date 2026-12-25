import camilaAnot from '~/assets/avatar/camila-anot.webp'
import camila from '~/assets/avatar/camila-resp.webp'
import julianaAnot from '~/assets/avatar/juliana-anot.webp'
import juliana from '~/assets/avatar/juliana-resp.webp'
import rafaelAnot from '~/assets/avatar/rafael-anot.webp'
import rafael from '~/assets/avatar/rafael-resp.webp'
import type { AnotacaoCompartilhada } from '../../domain/anotacao'

export const anotacoesCompartilhadas: AnotacaoCompartilhada[] = [
  {
    id: '1',
    autor: 'Dra. Camila Rocha',
    area: 'Psicologia',
    foto: camilaAnot,
    dia: 'Hoje',
    hora: '10:23',
    mes: '2025-05',
    titulo: 'Evolução na comunicação',
    texto: [
      'Lucas apresentou mais interesse em iniciar interações com apoio visual.',
      'Utilizou frases curtas com mais autonomia e manteve o contato visual ...',
    ],
    temas: [
      { nome: 'Comunicação', tom: 'roxo' },
      { nome: 'Interação social', tom: 'azul' },
      { nome: 'Autonomia', tom: 'teal' },
    ],
  },
  {
    id: '2',
    autor: 'Dra. Juliana Mendes',
    area: 'Fonoaudiologia',
    foto: julianaAnot,
    dia: '12/05',
    hora: '16:40',
    mes: '2025-05',
    titulo: 'Estratégias que estão funcionando',
    texto: [
      'O uso da rotina visual tem contribuído para maior organização',
      'e previsibilidade nas transições entre atividades. Lucas respondeu bem ...',
    ],
    temas: [
      { nome: 'Rotina', tom: 'azul' },
      { nome: 'Comunicação', tom: 'roxo' },
      { nome: 'Regulação emocional', tom: 'teal' },
    ],
  },
  {
    id: '3',
    autor: 'Rafael Costa',
    area: 'Terapia Ocupacional',
    foto: rafaelAnot,
    dia: '08/05',
    hora: '11:15',
    mes: '2025-05',
    titulo: 'Participação nas atividades propostas',
    texto: [
      'Lucas se mostrou mais participativo nas atividades de coordenação motora fina.',
      'Manteve o foco por mais tempo e aceitou melhor os desafios propostos ...',
    ],
    temas: [
      { nome: 'Coordenação motora', tom: 'azul' },
      { nome: 'Atenção', tom: 'roxo' },
      { nome: 'Autonomia', tom: 'teal' },
    ],
  },
  {
    id: '4',
    autor: 'Dra. Camila Rocha',
    area: 'Psicologia',
    foto: camilaAnot,
    dia: '05/05',
    hora: '09:20',
    mes: '2025-05',
    titulo: 'Mais segurança em novos ambientes',
    texto: [
      'Lucas demonstrou maior segurança durante a atividade em grupo, explorando o espaço',
      'e interagindo com os colegas. Houve redução da ansiedade nas transições ...',
    ],
    temas: [
      { nome: 'Interação social', tom: 'roxo' },
      { nome: 'Regulação emocional', tom: 'teal' },
      { nome: 'Ambiente escolar', tom: 'azul' },
    ],
  },
  {
    id: '5',
    autor: 'Dra. Juliana Mendes',
    area: 'Fonoaudiologia',
    foto: julianaAnot,
    dia: '28/04',
    hora: '14:10',
    mes: '2025-04',
    titulo: 'Ampliação do repertório de comunicação',
    texto: [
      'Observamos o uso de novos gestos e palavras durante as atividades lúdicas.',
      'Lucas conseguiu nomear objetos de interesse e responder a perguntas simples ...',
    ],
    temas: [
      { nome: 'Comunicação', tom: 'roxo' },
      { nome: 'Linguagem', tom: 'azul' },
      { nome: 'Brincadeira', tom: 'teal' },
    ],
  },
]

/** Recorte mostrado no painel da família. */
export const ultimasDaFamilia: AnotacaoCompartilhada[] = [
  {
    ...anotacoesCompartilhadas[0]!,
    foto: camila,
    texto: [
      'Lucas apresentou mais interesse em iniciar interações',
      'com apoio visual. Utilizou frases curtas com mais autonomia ...',
    ],
  },
  {
    ...anotacoesCompartilhadas[1]!,
    foto: juliana,
    texto: [
      'O uso da rotina visual tem contribuído para maior organização',
      'e previsibilidade nas transições entre atividades. ...',
    ],
  },
  {
    ...anotacoesCompartilhadas[2]!,
    foto: rafael,
    texto: [
      'Lucas se mostrou mais participativo nas atividades de coordenação',
      'motora fina. Manteve o foco por mais tempo e aceitou melhor ...',
    ],
  },
]
