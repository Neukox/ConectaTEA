import fernanda from '~/assets/avatar/fernanda.webp'
import julianaDash from '~/assets/avatar/juliana-dash.webp'
import julianaDash2 from '~/assets/avatar/juliana-dash2.webp'
import marianaPsi from '~/assets/avatar/mariana-psi.webp'
import rafaelDash from '~/assets/avatar/rafael-dash.webp'
import rafaelPsi from '~/assets/avatar/rafael-psi.webp'
import camila from '~/assets/avatar/camila-topo.webp'
import juliana from '~/assets/avatar/juliana.webp'
import mariana from '~/assets/avatar/mariana.webp'
import rafael from '~/assets/avatar/rafael.webp'
import type {
  Anotacao,
  AnotacaoArquivada,
  Leitor,
  ResumoDeAnotacao,
} from '../../domain/anotacao'

/** Anotações que o profissional vê: as dele e as da equipe. */
export const anotacoesIniciais: Array<Omit<Anotacao, 'podeEditar'>> = [
  {
    id: '1',
    autor: 'Mariana Silva',
    area: 'Psicóloga',
    foto: marianaPsi,
    quando: '15/05/2024  •  14:30',
    visibilidade: 'Privada',
    titulo: 'Observação sobre o momento da sessão',
    texto: [
      'Lucas apresentou maior agitação no início da sessão, mas após a atividade de respiração',
      'conseguiu se regular melhor. Foi possível observar interesse na atividade com blocos...',
    ],
    temas: [
      { nome: 'Comportamento', tom: 'azul' },
      { nome: 'Regulação emocional', tom: 'roxo' },
    ],
  },
  {
    id: '2',
    autor: 'Rafael Costa',
    area: 'Terapeuta Ocupacional',
    foto: rafaelPsi,
    quando: '13/05/2024  •  11:20',
    visibilidade: 'Compartilhada',
    titulo: 'Progresso na atividade de coordenação',
    texto: [
      'Lucas demonstrou avanços significativos na atividade de encaixe. Conseguiu realizar',
      'os 5 níveis com menor auxílio. Compartilho essas observações para alinharmos a continuidade...',
    ],
    temas: [
      { nome: 'Habilidades motoras', tom: 'teal' },
      { nome: 'Autonomia', tom: 'roxo' },
    ],
  },
  {
    id: '3',
    autor: 'Fernanda Lima',
    area: 'Fonoaudióloga',
    foto: fernanda,
    quando: '10/05/2024  •  16:45',
    visibilidade: 'Compartilhada',
    titulo: 'Comunicação não verbal',
    texto: [
      'Hoje observei que Lucas utilizou mais gestos para expressar suas necessidades. Especialmente',
      'apontou para os objetos desejados e manteve mais contato visual durante a atividade.',
    ],
    temas: [
      { nome: 'Comunicação', tom: 'azul' },
      { nome: 'Interação social', tom: 'roxo' },
    ],
  },
]

/** O que o profissional da demonstração já escreveu, até de quem não acompanha mais. */
export const arquivoInicial: AnotacaoArquivada[] = [
  {
    id: 'arquivo-2',
    crianca: 'Lucas Silva',
    quando: '08/05  •  15:10',
    visibilidade: 'Compartilhada',
    titulo: 'Pausa combinada antes da troca de atividade',
    texto: [
      'Combinamos um aviso de dois minutos antes de trocar de atividade. Lucas aceitou a mudança com tranquilidade.',
    ],
    temas: [{ nome: 'Rotina', tom: 'azul' }],
  },
  {
    id: 'arquivo-1',
    crianca: 'Helena Souza',
    quando: '20/11/2024  •  09:30',
    visibilidade: 'Privada',
    titulo: 'Encerramento do acompanhamento',
    texto: [
      'Última sessão antes da mudança de cidade. Deixei com a família as estratégias que mais funcionaram.',
    ],
    temas: [{ nome: 'Encerramento', tom: 'roxo' }],
  },
]

export const ultimasDaEquipe: ResumoDeAnotacao[] = [
  {
    id: '1',
    autor: 'Juliana Mendes',
    area: 'Fonoaudióloga',
    quando: 'Hoje  •  10:24',
    foto: julianaDash,
    texto: [
      'Avanços na comunicação durante a atividade',
      'de grupo com o Lucas.',
    ],
  },
  {
    id: '2',
    autor: 'Rafael Costa',
    area: 'Terapeuta Ocupacional',
    quando: 'Hoje  •  09:15',
    foto: rafaelDash,
    texto: ['Boa participação nas atividades de coordenação', 'motora fina.'],
  },
  {
    id: '3',
    autor: 'Juliana Mendes',
    area: 'Fonoaudióloga',
    quando: '14/05  •  16:32',
    foto: julianaDash2,
    texto: ['Incluiu novas estratégias de linguagem na', 'rotina em casa.'],
  },
]

export const leitores: Leitor[] = [
  { nome: 'Você', foto: camila },
  { nome: 'Mariana, mãe', foto: mariana },
  { nome: 'Rafael, T.O.', foto: rafael },
  { nome: 'Juliana, fono', foto: juliana },
]
