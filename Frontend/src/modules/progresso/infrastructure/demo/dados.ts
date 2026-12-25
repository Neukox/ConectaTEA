import type { Historico } from '../../domain/historico'
import type { ResumoDoProgresso } from '../../domain/resumo'

export const historicoDoLucas: Historico = {
  meses: [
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

export const resumoDoLucas: ResumoDoProgresso = {
  indicadores: { ativas: 12, emProgresso: 9, concluidas: 2, pausadas: 1 },
  metas: [
    { nome: 'Comunicação funcional', area: 'comunicacao', valor: 80 },
    { nome: 'Interação social', area: 'interacao', valor: 60 },
    { nome: 'Autonomia nas rotinas', area: 'autonomia', valor: 40 },
    { nome: 'Regulação emocional', area: 'regulacao', valor: 70 },
  ],
  marcos: [
    {
      data: '10 fev 2025',
      texto: ['Iniciou uso de', 'frases de 3 palavras.'],
      tipo: 'comunicacao',
    },
    {
      data: '28 fev 2025',
      texto: ['Demonstrou interesse', 'em brincar com colegas.'],
      tipo: 'interacao',
    },
    {
      data: '20 mar 2025',
      texto: ['Realizou rotina do lanche', 'com menor apoio.'],
      tipo: 'rotina',
    },
    {
      data: '05 mai 2025',
      texto: ['Utilizou estratégia', 'de respiração para', 'se acalmar.'],
      tipo: 'regulacao',
    },
  ],
}
