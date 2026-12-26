import camila from '~/assets/avatar/camila-resp.webp'
import type {
  DiaDaMissao,
  Missao,
  MissaoAnterior,
  ModeloDeMissao,
  Resposta,
} from '../../domain/missao'

/** Quinta-feira, 15 de maio: o "hoje" da demonstração na semana de segunda a domingo. */
export const QUINTA = 3

export const semana = (respondidas: Resposta[] = []): DiaDaMissao[] =>
  ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((dia, i) => ({
    dia,
    data: `${12 + i}/05`,
    resposta: respondidas[i],
  }))

export const modelos: ModeloDeMissao[] = [
  {
    titulo: 'Escolher o lanche',
    tema: 'comunicacao',
    quando: 'Na hora do lanche',
    passos: [
      'Mostre duas opções de lanche.',
      'Espere uns 5 segundos, com calma.',
      'Aceite qualquer jeito de pedir: palavra, gesto ou figura.',
    ],
    porque: 'Escolher algo de que gosta dá um motivo real para se comunicar.',
  },
  {
    titulo: 'Guardar a mochila',
    tema: 'rotina',
    quando: 'Ao chegar da escola',
    passos: [
      'Mostre o lugar da mochila.',
      'Faça a primeira parte junto.',
      'Deixe a última parte para a criança terminar.',
    ],
    porque: 'Terminar a tarefa ajuda a perceber que consegue fazer sozinho.',
  },
  {
    titulo: 'A sua vez, a minha vez',
    tema: 'social',
    quando: 'Em uma brincadeira já conhecida',
    passos: [
      'Escolham um jogo curto.',
      'Diga “minha vez” e “sua vez”.',
      'Pare enquanto ainda estiver divertido.',
    ],
    porque:
      'Esperar a vez fica mais fácil quando a brincadeira já é conhecida.',
  },
]

export const missaoInicial: Missao = {
  id: '1',
  ...modelos[0]!,
  meta: 'Comunicação funcional',
  autor: 'Dra. Camila Rocha',
  autorFoto: camila,
  recados: [],
  dias: semana(['ajuda', 'ajuda', 'conseguiu']),
  hoje: QUINTA,
}

export const missoesAnteriores: MissaoAnterior[] = [
  {
    id: '3',
    titulo: 'Bom dia com figuras',
    meta: 'Comunicação funcional',
    semana: '5 a 11 de maio',
    respondidos: 5,
    conseguiu: 2,
    recados: [],
  },
  {
    id: '2',
    titulo: 'Escovar os dentes em 4 passos',
    meta: 'Rotina e autonomia',
    semana: '28 de abril a 4 de maio',
    respondidos: 6,
    conseguiu: 4,
    recados: [],
  },
]
