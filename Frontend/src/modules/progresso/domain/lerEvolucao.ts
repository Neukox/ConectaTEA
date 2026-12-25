import {
  maiuscula,
  mesPorExtenso,
  pontos,
  type Frase,
  type Leitura,
} from '~/modules/interpretador/domain'
import type { Perfil } from '~/shared/domain/perfil'
import { passosDe, type Habilidade, type Historico } from './historico'

interface Medida {
  h: Habilidade
  de: number
  ate: number
  /** Diferença no período inteiro. */
  total: number
  /** Diferença do último mês. */
  agora: number
  /** Diferença do mês anterior ao último. */
  antes: number
}

function medir(habilidades: Habilidade[]): Medida[] {
  return habilidades.map((h) => {
    const v = h.valores
    const n = v.length
    return {
      h,
      de: v[0]!,
      ate: v[n - 1]!,
      total: v[n - 1]! - v[0]!,
      agora: v[n - 1]! - v[n - 2]!,
      antes: n > 2 ? v[n - 2]! - v[n - 3]! : 0,
    }
  })
}

/** Mês do maior salto de uma habilidade. */
function maiorSalto(valores: number[]) {
  let mes = 1
  for (let i = 2; i < valores.length; i++)
    if (valores[i]! - valores[i - 1]! > valores[mes]! - valores[mes - 1]!)
      mes = i
  return { mes, ganho: valores[mes]! - valores[mes - 1]! }
}

const verbo = (h: Habilidade, um: string, varios: string) =>
  h.plural ? varios : um
const emPassos = (m: Medida) => {
  const feitos = passosDe(m.h.valores)
  return `${feitos} de 4 passos`
}

/** Leituras do gráfico "Evolução geral nas habilidades". Os valores já chegam recortados. */
export function lerEvolucao(
  { habilidades, meses }: Pick<Historico, 'habilidades' | 'meses'>,
  perfil: Perfil,
  /** Nome usado no começo das frases para a família, ex.: "O Lucas". */
  crianca: string,
  /** O que a família registrou na missão da semana. */
  emCasa?: Frase[],
): Leitura[] {
  const medidas = medir(habilidades)
  const fim = meses.length - 1
  const inicio = mesPorExtenso(meses[0]!)
  const ultimo = mesPorExtenso(meses[fim]!)
  const anterior = mesPorExtenso(meses[fim - 1]!)
  const porTotal = [...medidas].sort((a, b) => b.total - a.total)
  const mais = porTotal[0]!
  const porAgora = [...medidas].sort((a, b) => a.agora - b.agora)
  const calma = porAgora[0]!
  const menor = [...medidas].sort((a, b) => a.ate - b.ate)[0]!
  const subiram = medidas.filter((m) => m.total > 0)
  const salto = maiorSalto(mais.h.valores)
  const mesDoSalto = mesPorExtenso(meses[salto.mes]!)
  const familia = perfil === 'responsavel'
  const todas = subiram.length === medidas.length

  const resumo: Frase[] = familia
    ? [
        {
          texto: todas
            ? `${crianca} avançou nas ${medidas.length} habilidades acompanhadas desde ${inicio}.`
            : `${crianca} avançou em ${subiram.length} das ${medidas.length} habilidades acompanhadas desde ${inicio}.`,
          foco: {},
        },
        {
          texto: `O avanço mais visível foi em ${mais.h.nome.toLowerCase()}, que já tem ${emPassos(mais)} alcançados.`,
          foco: { serie: mais.h.nome, mes: fim },
        },
        {
          texto: `${maiuscula(calma.h.comArtigo)} ${verbo(calma.h, 'está', 'estão')} em um ritmo mais calmo neste mês. Cada habilidade tem o seu tempo.`,
          foco: { serie: calma.h.nome, mes: fim },
        },
      ]
    : [
        {
          texto: todas
            ? `As ${medidas.length} habilidades subiram entre ${inicio} e ${ultimo}.`
            : `${subiram.length} das ${medidas.length} habilidades subiram entre ${inicio} e ${ultimo}.`,
          foco: {},
        },
        {
          texto: `${mais.h.nome} teve o maior avanço: de ${mais.de}% para ${mais.ate}%, ou ${pontos(mais.total)}.`,
          foco: { serie: mais.h.nome, mes: fim },
        },
        {
          texto: `${menor.h.nome} ${verbo(menor.h, 'tem', 'têm')} hoje o menor valor, ${menor.ate}%, e ${menor.total > 0 ? 'subiu' : 'mudou'} ${pontos(menor.total)} no período.`,
          foco: { serie: menor.h.nome, mes: fim },
        },
      ]

  const melhorou: Frase[] = familia
    ? [
        {
          texto: `Foi ${mais.h.comArtigo}. Em ${inicio}, esse caminho estava em ${mais.de}%. Agora está em ${mais.ate}%.`,
          foco: { serie: mais.h.nome },
        },
        {
          texto: `O mês com a maior mudança foi ${mesDoSalto}.`,
          foco: { serie: mais.h.nome, mes: salto.mes },
        },
        {
          texto:
            'Vocês podem contar à equipe o que perceberam em casa nessa época.',
          foco: { serie: mais.h.nome },
        },
      ]
    : [
        {
          texto: `${mais.h.nome}, com ${pontos(mais.total)} a mais desde ${inicio}.`,
          foco: { serie: mais.h.nome },
        },
        {
          texto: `O maior salto foi em ${mesDoSalto}: ${pontos(salto.ganho)} em um mês.`,
          foco: { serie: mais.h.nome, mes: salto.mes },
        },
        {
          texto: `Em segundo lugar ${verbo(porTotal[1]!.h, 'vem', 'vêm')} ${porTotal[1]!.h.comArtigo}, com ${pontos(porTotal[1]!.total)}.`,
          foco: { serie: porTotal[1]!.h.nome },
        },
      ]

  const desacelerou = calma.agora < calma.antes
  const atencao: Frase[] = familia
    ? [
        {
          texto: `${maiuscula(calma.h.comArtigo)} ${verbo(calma.h, 'mudou', 'mudaram')} menos em ${ultimo} do que as outras habilidades.`,
          foco: { serie: calma.h.nome, mes: fim },
        },
        {
          texto:
            'Isso pode acontecer e, sozinho, não quer dizer que algo deu errado.',
          foco: { serie: calma.h.nome },
        },
        {
          texto:
            'Uma boa pergunta para a próxima sessão: “Como podemos ajudar com isso em casa?”',
          foco: { serie: calma.h.nome },
        },
      ]
    : [
        {
          texto: `${calma.h.nome} ${verbo(calma.h, 'teve', 'tiveram')} a menor variação em ${ultimo}: ${calma.agora >= 0 ? '+' : '−'}${pontos(calma.agora)}.`,
          foco: { serie: calma.h.nome, mes: fim },
        },
        {
          texto: desacelerou
            ? `Em ${anterior} tinham sido ${pontos(calma.antes)}, então o ritmo diminuiu.`
            : `Em ${anterior} tinham sido ${pontos(calma.antes)}, então o ritmo se manteve ou aumentou.`,
          foco: { serie: calma.h.nome, mes: fim - 1 },
        },
        {
          texto:
            'O gráfico não mostra o motivo. Pode valer rever a meta, a frequência de treino e os registros do mês.',
          foco: { serie: calma.h.nome },
        },
      ]

  const mudou: Frase[] = familia
    ? [...medidas]
        .sort((a, b) => b.agora - a.agora)
        .map((m) => ({
          texto: `${m.h.nome}: ${
            m.agora <= 0
              ? 'sem avanço registrado neste mês'
              : m === calma
                ? 'avançou um pouco'
                : m === porAgora.at(-1)
                  ? 'foi o maior avanço do mês'
                  : 'avançou'
          }.`,
          foco: { serie: m.h.nome, mes: fim },
        }))
    : [...medidas]
        .sort((a, b) => b.agora - a.agora)
        .map((m) => ({
          texto: `${m.h.nome}: ${m.agora >= 0 ? '+' : '−'}${pontos(m.agora)} em ${ultimo} (${m.antes >= 0 ? '+' : '−'}${Math.abs(m.antes)} em ${anterior}).`,
          foco: { serie: m.h.nome, mes: fim },
        }))

  const leituras: Leitura[] = [
    { id: 'resumo', pergunta: 'O que isso significa?', frases: resumo },
    { id: 'melhorou', pergunta: 'O que mais avançou?', frases: melhorou },
    {
      id: 'atencao',
      pergunta: familia ? 'O que está mais calmo?' : 'O que pede atenção?',
      frases: atencao,
    },
    { id: 'mudou', pergunta: `O que mudou em ${ultimo}?`, frases: mudou },
  ]
  if (emCasa)
    leituras.push({ id: 'casa', pergunta: 'E em casa?', frases: emCasa })
  return leituras
}
