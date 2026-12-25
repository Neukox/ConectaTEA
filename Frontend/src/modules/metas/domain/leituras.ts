import type { Leitura } from '~/modules/interpretador/domain'
import type { ContagemDeMetas } from './meta'

/** Leituras da rosca de metas do painel. */
export function lerMetas(contagem: ContagemDeMetas): Leitura[] {
  const {
    'Em andamento': andamento,
    Concluída: concluidas,
    Pausada: pausadas,
  } = contagem
  const total = andamento + concluidas + pausadas
  const metas = (n: number) => `${n} ${n === 1 ? 'meta' : 'metas'}`
  const cada = total ? Math.round((concluidas / total) * 100) : 0
  return [
    {
      id: 'resumo',
      pergunta: 'O que isso significa?',
      frases: [
        {
          texto: `Você acompanha ${metas(total)}, e ${andamento} ${andamento === 1 ? 'está' : 'estão'} em andamento.`,
          foco: { serie: 'Em andamento' },
        },
        {
          texto: `${metas(concluidas)} já ${concluidas === 1 ? 'foi concluída' : 'foram concluídas'}, o que dá ${cada}% do total.`,
          foco: { serie: 'Concluída' },
        },
      ],
    },
    {
      id: 'atencao',
      pergunta: 'O que pede atenção?',
      frases: [
        {
          texto: pausadas
            ? `${metas(pausadas)} ${pausadas === 1 ? 'está pausada' : 'estão pausadas'}. Vale decidir se ${pausadas === 1 ? 'volta' : 'voltam'}, se ${pausadas === 1 ? 'muda' : 'mudam'} ou se ${pausadas === 1 ? 'pode' : 'podem'} ser ${pausadas === 1 ? 'encerrada' : 'encerradas'}.`
            : 'Nenhuma meta está pausada.',
          foco: { serie: 'Pausada' },
        },
        {
          texto:
            'A rosca mostra quantidade de metas, não o quanto cada criança avançou.',
          foco: {},
        },
      ],
    },
  ]
}
