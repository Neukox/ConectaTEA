import {
  maiuscula,
  mesPorExtenso,
  pontos,
  type Leitura,
} from '~/modules/interpretador/domain'
import { contar } from '~/shared/lib/texto'
import { comparar, type Historico } from './historico'
import { deslocar, O_MESMO_PERIODO, SEM_COMPARACAO } from './leituras'
import { lerRelacaoDoMes } from './lerMesAtual'

const emAnotacoes = (n: number) => contar(n, 'anotação', 'anotações')

/** Leituras de "Sessões, anotações e progresso". */
export function lerRelacao(historico: Historico): Leitura[] {
  if (historico.passo === 'dia') return lerRelacaoDoMes(historico)
  const comparacao = comparar(historico)
  return comparacao
    ? deslocar(lerComparacao(comparacao.historico), comparacao.inicio)
    : [SEM_COMPARACAO]
}

function lerComparacao({
  sessoes,
  anotacoes,
  geral: progresso,
  datas: meses,
}: Historico<number>): Leitura[] {
  const fim = meses.length - 1
  const inicio = mesPorExtenso(meses[0]!)
  const ultimo = mesPorExtenso(meses[fim]!)
  const menosSessoes = sessoes.findIndex(
    (s, i) => i > 0 && s < sessoes[i - 1]! && progresso[i]! > progresso[i - 1]!,
  )
  const topo = sessoes.indexOf(Math.max(...sessoes))
  const sobeSempre = progresso.every((p, i) => i === 0 || p > progresso[i - 1]!)
  return [
    {
      id: 'resumo',
      pergunta: 'O que isso significa?',
      frases: [
        {
          texto: `O progresso geral foi de ${progresso[0]}% em ${inicio} para ${progresso[fim]}% em ${ultimo}${sobeSempre ? ', subindo todos os meses' : ''}.`,
          foco: { serie: 'Progresso', mes: fim },
        },
        {
          texto: !sessoes[topo]
            ? 'Nenhuma sessão foi registrada neste período.'
            : `${maiuscula(mesPorExtenso(meses[topo]!))} teve mais sessões: ${sessoes[topo]}, com ${emAnotacoes(anotacoes[topo]!)}.`,
          foco: { serie: 'Sessões', mes: topo },
        },
      ],
    },
    {
      id: 'relacao',
      pergunta: 'Mais sessões, mais progresso?',
      frases: [
        ...(menosSessoes > 0
          ? [
              {
                texto: `Nem sempre andam juntos: em ${mesPorExtenso(meses[menosSessoes]!)} houve menos sessões (${sessoes[menosSessoes - 1]} para ${sessoes[menosSessoes]}) e o progresso subiu mesmo assim.`,
                foco: { mes: menosSessoes },
              },
            ]
          : []),
        O_MESMO_PERIODO,
      ],
    },
    {
      id: 'mudou',
      pergunta: `O que mudou em ${ultimo}?`,
      frases: [
        {
          texto: `As sessões foram de ${sessoes[fim - 1]} para ${sessoes[fim]}.`,
          foco: { serie: 'Sessões', mes: fim },
        },
        {
          texto: `As anotações foram de ${anotacoes[fim - 1]} para ${anotacoes[fim]}.`,
          foco: { serie: 'Anotações', mes: fim },
        },
        {
          texto: `O progresso geral mudou ${pontos(progresso[fim]! - progresso[fim - 1]!)}, para ${progresso[fim]}%.`,
          foco: { serie: 'Progresso', mes: fim },
        },
      ],
    },
  ]
}
