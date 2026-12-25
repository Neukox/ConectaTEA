import type { Leitura } from '~/modules/interpretador/domain'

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
