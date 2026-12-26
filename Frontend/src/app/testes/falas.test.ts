import { writeFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import indice from '~/assets/falas/indice.json'
import { textoDaAnotacao } from '~/modules/anotacoes/domain/anotacao'
import { anotacoesCompartilhadas } from '~/modules/anotacoes/infrastructure/demo/daFamilia'
import { textoDaLeitura, type Leitura } from '~/modules/interpretador/domain'
import { lerMetas } from '~/modules/metas/domain/leituras'
import { contarMetas, type Meta } from '~/modules/metas/domain/meta'
import {
  metasIniciais as metas,
  metasDeOutrasCriancas,
} from '~/modules/metas/infrastructure/demo/dados'
import { lerMissao } from '~/modules/missoes/domain/leituras'
import {
  respostas,
  textoDaMissao,
  type Missao,
  type Resposta,
} from '~/modules/missoes/domain/missao'
import {
  missaoInicial,
  modelos,
  semana,
} from '~/modules/missoes/infrastructure/demo/dados'
import { PERIODOS, recortar } from '~/modules/progresso/domain/historico'
import { explicarPeriodo } from '~/modules/progresso/domain/leituras'
import { lerEvolucao } from '~/modules/progresso/domain/lerEvolucao'
import { lerRelacao } from '~/modules/progresso/domain/lerRelacao'
import {
  historicoDoLucas,
  mesDoLucas,
} from '~/modules/progresso/infrastructure/demo/dados'
import {
  apresentacaoDaSimulacao,
  despedida,
  despedidaDaSimulacao,
  licaoConcluida,
  textoDoPasso,
} from '~/modules/treinamento/presentation/conteudo/falas'
import { licoes } from '~/modules/treinamento/presentation/conteudo/roteiros'
import { emFrases } from '~/shared/voz/frases'

/** Tudo o que a demonstração consegue ler em voz alta sem a pessoa escrever nada. */
function frasesDaDemonstracao() {
  const hoje: Array<Resposta | undefined> = [
    undefined,
    ...(Object.keys(respostas) as Resposta[]),
  ]
  const noDia = (base: Missao) =>
    hoje.map((resposta) => ({
      ...base,
      dias: base.dias.map((d, i) => (i === base.hoje ? { ...d, resposta } : d)),
    }))
  const missoes = [
    missaoInicial,
    ...modelos.map((m) => ({ ...missaoInicial, ...m, dias: semana() })),
  ]
  const leituras: Leitura[] = []
  for (const periodo of PERIODOS) {
    const historico =
      periodo === 'mes' ? mesDoLucas : recortar(historicoDoLucas, periodo)
    for (const missao of missoes.flatMap(noDia))
      leituras.push(
        ...lerEvolucao(
          historico,
          'profissional',
          'Lucas',
          lerMissao(missao, 'profissional'),
        ),
        ...lerEvolucao(
          historico,
          'responsavel',
          'O Lucas',
          lerMissao(missao, 'responsavel'),
        ),
      )
    leituras.push(...lerRelacao(historico), explicarPeriodo(periodo))
  }
  const ler = (lista: Array<Pick<Meta, 'status'>>) =>
    lerMetas(contarMetas(lista, metasDeOutrasCriancas))
  // A situação inicial das metas e a de quem conclui uma delas durante a demonstração.
  const concluiu = metas.findIndex((m) => m.status === 'Em andamento')
  leituras.push(
    ...ler(metas),
    ...ler(metas.map((m, i) => (i === concluiu ? { status: 'Concluída' } : m))),
  )
  const textos = [
    ...Object.values(licoes)
      .flat()
      .flatMap((l) => [l.abertura, ...l.passos.map(textoDoPasso)]),
    ...Object.values(apresentacaoDaSimulacao)
      .flat()
      .map((c) => c.fala),
    ...Object.values(despedida),
    despedidaDaSimulacao,
    licaoConcluida,
    ...leituras.map(textoDaLeitura),
    ...modelos.map(textoDaMissao),
    ...anotacoesCompartilhadas.map(textoDaAnotacao),
  ]
  return [...new Set(textos.flatMap(emFrases))]
}

it('tem uma gravação para cada frase da demonstração', () => {
  const frases = frasesDaDemonstracao()
  // `ferramentas/voz.py` usa esta lista para gravar o que falta.
  if (process.env.LISTA_DE_FALAS) {
    writeFileSync(process.env.LISTA_DE_FALAS, JSON.stringify(frases))
    return
  }
  expect(frases.filter((f) => !(f in indice))).toEqual([])
})

it('não quebra a frase nas abreviações e limpa as reticências', () => {
  expect(
    emFrases(
      'Evolução. De Dra. Camila Rocha. Usou frases curtas ... Muito bem!',
    ),
  ).toEqual([
    'Evolução.',
    'De Dra. Camila Rocha.',
    'Usou frases curtas.',
    'Muito bem!',
  ])
})
