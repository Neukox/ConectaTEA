import type { HistoricoMensal, MesAtual } from '../../domain/historico'
import type { ResumoDoProgresso } from '../../domain/resumo'

export const historicoDoLucas: HistoricoMensal = {
  passo: 'mes',
  datas: [
    'Dez 2024',
    'Jan 2025',
    'Fev 2025',
    'Mar 2025',
    'Abr 2025',
    'Mai 2025',
  ],
  habilidades: [
    {
      nome: 'Comunicação',
      comArtigo: 'a comunicação',
      valores: [24, 33, 41, 64, 71, 90],
    },
    {
      nome: 'Habilidades sociais',
      comArtigo: 'as habilidades sociais',
      plural: true,
      valores: [14, 20, 28, 42, 52, 68],
    },
    {
      nome: 'Autonomia',
      comArtigo: 'a autonomia',
      valores: [5, 9, 12, 22, 43, 47],
    },
    {
      nome: 'Regulação emocional',
      comArtigo: 'a regulação emocional',
      valores: [3, 5, 8, 12, 21, 29],
    },
  ],
  sessoes: [6, 8, 10, 7, 8, 11],
  anotacoes: [7, 10, 13, 9, 10, 15],
  geral: [18, 27, 37, 53, 71, 89],
}

const valoresDeMaio = [
  [71, 71, 71, 71, 76, 76, 76, 82, 82, 82, 82, 82, 86, 86, 90],
  [52, 52, 52, 52, 52, 57, 57, 57, 57, 57, 57, 63, 63, 63, 68],
  [43, 43, 43, 43, 43, 43, 45, 45, 45, 45, 45, 45, 45, 47, 47],
  [21, 21, 21, 21, 21, 21, 21, 21, 25, 25, 25, 25, 25, 25, 29],
]

/** De 1 a 15 de maio, a partir do ponto em que abril terminou. */
export const mesDoLucas: MesAtual = {
  passo: 'dia',
  avancos: valoresDeMaio.map((v) => v.map((n, i) => n - (v[i - 1] ?? n))),
  datas: Array.from({ length: 15 }, (_, i) => `${i + 1} mai`),
  habilidades: valoresDeMaio.map((valores, i) => ({
    ...historicoDoLucas.habilidades[i]!,
    valores,
  })),
  sessoes: [0, 1, 0, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 2],
  anotacoes: [0, 1, 0, 0, 2, 1, 1, 2, 1, 0, 0, 2, 1, 1, 3],
  geral: [71, 71, 71, 71, 74, 76, 77, 79, 80, 80, 80, 83, 85, 86, 89],
}

export const resumoDoLucas: ResumoDoProgresso = {
  indicadores: { ativas: 12, emProgresso: 9, concluidas: 2, pausadas: 1 },
  metas: [
    { id: '1', nome: 'Comunicação funcional', tema: 'comunicacao', valor: 80 },
    { id: '2', nome: 'Interação social', tema: 'social', valor: 60 },
    { id: '3', nome: 'Autonomia nas rotinas', tema: 'rotina', valor: 40 },
    { id: '4', nome: 'Regulação emocional', tema: 'regulacao', valor: 70 },
  ],
  marcos: [
    {
      id: '1',
      data: '10 fev 2025',
      texto: ['Iniciou uso de', 'frases de 3 palavras.'],
      tema: 'comunicacao',
    },
    {
      id: '2',
      data: '28 fev 2025',
      texto: ['Demonstrou interesse', 'em brincar com colegas.'],
      tema: 'social',
    },
    {
      id: '3',
      data: '20 mar 2025',
      texto: ['Realizou rotina do lanche', 'com menor apoio.'],
      tema: 'rotina',
    },
    {
      id: '4',
      data: '05 mai 2025',
      texto: ['Utilizou estratégia', 'de respiração para', 'se acalmar.'],
      tema: 'regulacao',
    },
  ],
  insight: [
    'O Lucas tem mostrado um progresso consistente na',
    'comunicação e nas habilidades sociais nos últimos meses!',
    'Manter a prática nas sessões e registrar as conquistas',
    'diárias ajuda a fortalecer ainda mais esse desenvolvimento.',
  ],
}
