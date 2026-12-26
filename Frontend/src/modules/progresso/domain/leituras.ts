import type { Frase, Leitura } from '~/modules/interpretador/domain'
import type { Periodo } from './historico'

export const SEM_COMPARACAO: Leitura = {
  id: 'resumo',
  pergunta: 'O que isso significa?',
  frases: [
    {
      texto:
        'Ainda não há medições de dois meses seguidos para comparar. A leitura aparece no próximo mês.',
      foco: {},
    },
  ],
}

export const O_MESMO_PERIODO: Frase = {
  texto:
    'O gráfico mostra o que aconteceu no mesmo mês. Ele não prova que uma coisa causou a outra.',
  foco: {},
}

const sobreOPeriodo: Record<Periodo, string[]> = {
  mes: [
    'Este é o mês atual, dia por dia, do dia 1 até hoje.',
    'As bolinhas marcam os dias em que algo mudou.',
    'Quando a equipe registra um avanço, o gráfico se atualiza sozinho em poucos segundos.',
  ],
  3: [
    'Aqui há um ponto por mês, nos últimos 3 meses. O primeiro ponto é o de partida.',
    'Este período ajuda a ver se as mudanças recentes continuam.',
    'O ponto do mês atual ainda pode mudar até o mês acabar.',
  ],
  6: [
    'Aqui há um ponto por mês, nos últimos 6 meses.',
    'Este período mostra o caminho mais longo, com os meses de avanço e os de ritmo mais calmo.',
    'O ponto do mês atual ainda pode mudar até o mês acabar.',
  ],
}

/** O que cada opção do filtro mostra e quando ela ajuda. */
export const explicarPeriodo = (periodo: Periodo): Leitura => ({
  id: 'periodo',
  pergunta: 'O que este período mostra?',
  frases: sobreOPeriodo[periodo].map((texto) => ({ texto, foco: {} })),
})

/** As leituras contam os meses a partir da comparação; o gráfico, a partir do primeiro mês. */
export const deslocar = (leituras: Leitura[], meses: number): Leitura[] =>
  leituras.map((leitura) => ({
    ...leitura,
    frases: leitura.frases.map((frase) =>
      frase.foco?.mes === undefined
        ? frase
        : { ...frase, foco: { ...frase.foco, mes: frase.foco.mes + meses } },
    ),
  }))
