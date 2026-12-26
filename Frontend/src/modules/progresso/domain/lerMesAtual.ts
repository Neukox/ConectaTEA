import {
  dataPorExtenso,
  listar,
  maiuscula,
  pontos,
  type Frase,
  type Leitura,
} from '~/modules/interpretador/domain'
import type { Perfil } from '~/shared/domain/perfil'
import { contar } from '~/shared/lib/texto'
import {
  passosDe,
  TOTAL_DE_PASSOS,
  type Habilidade,
  type Historico,
  type MesAtual,
} from './historico'
import { O_MESMO_PERIODO } from './leituras'

/** Quantos dias de mudança o Capi conta, do mais recente para o mais antigo. */
const QUANTOS_DIAS = 4

const somar = (lista: number[]) => lista.reduce((a, b) => a + b, 0)

const verbo = (h: Habilidade, um: string, varios: string) =>
  h.plural ? varios : um

/** Leituras de "Evolução geral nas habilidades" no mês atual. */
export function lerEvolucaoDoMes(
  { habilidades, datas, avancos }: MesAtual,
  perfil: Perfil,
  crianca: string,
): Leitura[] {
  const hoje = datas.length - 1
  const porAvanco = habilidades
    .map((h, i) => ({
      h,
      avanco: somar(avancos[i]!),
      agora: h.valores.at(-1) ?? null,
    }))
    .sort((a, b) => b.avanco - a.avanco)
  const subiram = porAvanco.filter(({ avanco }) => avanco > 0)
  const mais = subiram[0]
  const emHabilidades = contar(subiram.length, 'habilidade', 'habilidades')

  const resumo: Frase[] = !mais
    ? [
        {
          texto:
            'Ainda não há avanço registrado neste mês. Cada habilidade tem o seu tempo.',
          foco: {},
        },
        ...porAvanco
          .filter(({ agora }) => agora !== null)
          .map(({ h, agora }) => ({
            texto: `${maiuscula(h.comArtigo)} ${verbo(h, 'está', 'estão')} em ${agora}%.`,
            foco: { serie: h.nome, mes: hoje },
          })),
      ]
    : perfil === 'responsavel'
      ? [
          {
            texto: `${crianca} avançou em ${emHabilidades} neste mês.`,
            foco: {},
          },
          {
            texto: `O avanço mais visível foi em ${mais.h.nome.toLowerCase()}, que já tem ${passosDe(mais.h.valores)} de ${TOTAL_DE_PASSOS} passos alcançados.`,
            foco: { serie: mais.h.nome, mes: hoje },
          },
        ]
      : [
          { texto: `Neste mês houve avanço em ${emHabilidades}.`, foco: {} },
          {
            texto: `${mais.h.nome} teve o maior avanço: ${pontos(mais.avanco)}, e está em ${mais.agora}%.`,
            foco: { serie: mais.h.nome, mes: hoje },
          },
        ]

  const dias: Frase[] = habilidades
    .flatMap((h, i) =>
      avancos[i]!.map((diferenca, dia) => ({ h, dia, diferenca })),
    )
    .filter(({ diferenca }) => diferenca !== 0)
    .sort((a, b) => b.dia - a.dia || b.diferenca - a.diferenca)
    .slice(0, QUANTOS_DIAS)
    .map(({ h, dia, diferenca }) => ({
      texto: `Em ${dataPorExtenso(datas[dia]!)}, ${h.comArtigo} ${diferenca > 0 ? verbo(h, 'subiu', 'subiram') : verbo(h, 'desceu', 'desceram')} ${pontos(diferenca)}.`,
      foco: { serie: h.nome, mes: dia },
    }))

  return [
    { id: 'resumo', pergunta: 'O que isso significa?', frases: resumo },
    ...(dias.length
      ? [{ id: 'dias', pergunta: 'Quando mudou?', frases: dias }]
      : []),
  ]
}

/** Leituras de "Sessões, anotações e progresso" no mês atual. */
export function lerRelacaoDoMes({
  sessoes,
  anotacoes,
  geral,
  datas,
}: Historico): Leitura[] {
  const registros = sessoes.map((s, dia) => s + anotacoes[dia]!)
  const topo = registros.indexOf(Math.max(...registros))
  const hoje = datas.length - 1
  const agora = geral.at(-1) ?? null
  const houve = (s: number, a: number) =>
    listar([contar(s, 'sessão', 'sessões'), contar(a, 'anotação', 'anotações')])
  const resumo: Frase[] = [
    {
      texto: registros[topo]
        ? `Neste mês, até agora: ${houve(somar(sessoes), somar(anotacoes))}.`
        : 'Nenhuma sessão ou anotação foi registrada neste mês até agora.',
      foco: {},
    },
  ]
  if (registros[topo])
    resumo.push({
      texto: `O dia com mais registros foi ${dataPorExtenso(datas[topo]!)}: ${houve(sessoes[topo]!, anotacoes[topo]!)}.`,
      foco: { mes: topo },
    })
  if (agora !== null)
    resumo.push({
      texto: `O progresso geral está em ${agora}%.`,
      foco: { serie: 'Progresso', mes: hoje },
    })
  return [
    { id: 'resumo', pergunta: 'O que isso significa?', frases: resumo },
    {
      id: 'relacao',
      pergunta: 'Mais sessões, mais progresso?',
      frases: [O_MESMO_PERIODO],
    },
  ]
}
