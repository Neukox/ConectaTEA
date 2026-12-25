import { listar, type Foco, type Frase } from '~/modules/interpretador/domain'
import type { Perfil } from '~/shared/domain/perfil'
import { contarRespostas, type Missao } from './missao'

/** Habilidade do gráfico de progresso que cada meta treina. */
const HABILIDADE_DA_META: Record<string, string> = {
  'Comunicação funcional': 'Comunicação',
  'Rotina e autonomia': 'Autonomia',
  'Habilidades sociais': 'Habilidades sociais',
}

const emDias = (n: number) => `${n} ${n === 1 ? 'dia' : 'dias'}`

/** Resumo dos registros da família na missão da semana. */
export function lerMissao(missao: Missao, perfil: Perfil): Frase[] {
  const c = contarRespostas(missao)
  const foco: Foco = { serie: HABILIDADE_DA_META[missao.meta] }
  const familia = perfil === 'responsavel'
  if (!c.total)
    return [
      {
        texto: `A missão “${missao.titulo}” ainda não tem registros nesta semana.`,
        foco,
      },
    ]
  const partes = (['conseguiu', 'ajuda', 'nao-deu'] as const)
    .filter((r) => c[r])
    .map(
      (r) =>
        `${emDias(c[r])} ${r === 'nao-deu' ? 'em que não deu' : r === 'conseguiu' ? 'em que conseguiu' : 'com ajuda'}`,
    )
  return [
    {
      texto: `${familia ? 'Vocês registraram' : 'A família registrou'} ${emDias(c.total)} da missão “${missao.titulo}”.`,
      foco,
    },
    { texto: `${c.total === 1 ? 'Foi' : 'Foram'} ${listar(partes)}.`, foco },
    {
      texto: familia
        ? 'Um dia sem conseguir também ajuda a equipe a entender o que ajustar.'
        : `Ela treina a meta ${missao.meta}. Os registros de casa são da família e não entram na porcentagem do gráfico.`,
      foco,
    },
  ]
}
