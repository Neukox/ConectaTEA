import type { Tema } from '../domain/tema'
import { retrato } from '../lib/retrato'
import type { ClienteHttp } from './ClienteHttp'

/** Partes das respostas da API que se repetem em vários módulos. */

export type CategoriaDaApi =
  | 'COMUNICACAO'
  | 'SOCIAL'
  | 'COGNITIVA'
  | 'COMPORTAMENTAL'
  | 'AUTONOMIA'
  | 'MOTORA'

interface ComFoto {
  nome: string
  fotoUrl: string | null
}

export interface CriancaCitada extends ComFoto {
  id: string
  dataNascimento: string
}

export interface ProfissionalCitado extends ComFoto {
  usuarioId: string
  profissao: string | null
}

export const temaDe: Record<CategoriaDaApi, Tema> = {
  COMUNICACAO: 'comunicacao',
  SOCIAL: 'social',
  COGNITIVA: 'atencao',
  COMPORTAMENTAL: 'regulacao',
  AUTONOMIA: 'rotina',
  MOTORA: 'motora',
}

export const categoriaDe = (tema: Tema) =>
  (Object.keys(temaDe) as CategoriaDaApi[]).find(
    (categoria) => temaDe[categoria] === tema,
  )!

/** A foto enviada ou, sem ela, um retrato com a inicial. */
export const fotoDe = (
  { nome, fotoUrl }: ComFoto,
  api: Pick<ClienteHttp, 'enderecoDe'>,
) => (fotoUrl ? api.enderecoDe(fotoUrl) : retrato(nome))

export const autoriaDe = (
  pessoa: ProfissionalCitado,
  api: Pick<ClienteHttp, 'enderecoDe'>,
) => ({
  nome: pessoa.nome,
  area: pessoa.profissao ?? 'Profissional',
  foto: fotoDe(pessoa, api),
})

export interface SessaoDaApi {
  id: string
  crianca: CriancaCitada
  profissional: ProfissionalCitado
  /** Instante em ISO. */
  inicio: string
  /** Em minutos. */
  duracao: number
  tipo: 'INDIVIDUAL' | 'GRUPO' | 'OCUPACIONAL' | 'FONOAUDIOLOGIA' | 'AVALIACAO'
  modalidade: 'PRESENCIAL' | 'ONLINE'
  local: string | null
  status: 'AGENDADA' | 'REALIZADA' | 'CANCELADA' | 'NAO_COMPARECEU'
  objetivos: string[]
  podeEditar: boolean
}

export const nomeDoTipo: Record<SessaoDaApi['tipo'], string> = {
  INDIVIDUAL: 'Sessão individual',
  GRUPO: 'Grupo de habilidades',
  OCUPACIONAL: 'Terapia ocupacional',
  FONOAUDIOLOGIA: 'Fonoaudiologia',
  AVALIACAO: 'Avaliação',
}

export interface AtividadeDaApi {
  id: string
  /** Ex.: `META_CONCLUIDA`. */
  tipo: string
  titulo: string
  resumo: string | null
  data: string
  ator: ComFoto | null
  recurso: { tipo: string; id: string }
}

const tituloDaAnotacao: Record<string, string> = {
  ANOTACAO_CRIADA: 'Nova anotação compartilhada',
  ANOTACAO_COMPARTILHADA: 'Nova anotação compartilhada',
  ANOTACAO_EDITADA: 'Anotação atualizada',
}

/** O título de uma anotação não conta o que aconteceu com ela; o das outras atividades, sim. */
export function descreverAtividade({
  tipo,
  titulo,
  resumo,
  ator,
}: AtividadeDaApi) {
  const acontecimento = tituloDaAnotacao[tipo]
  return acontecimento
    ? { titulo: acontecimento, nota: titulo }
    : { titulo, nota: resumo ?? (ator ? `Por ${ator.nome}` : '') }
}
