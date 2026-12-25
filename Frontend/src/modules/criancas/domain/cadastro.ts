import { idadeEm, paraBr } from '~/shared/lib/datas'
import type { StatusCrianca } from './crianca'

/** Campos do cadastro como a pessoa preenche. Texto vazio quer dizer "não informado". */
export interface Cadastro {
  nome: string
  /** `AAAA-MM-DD`. */
  nascimento: string
  genero: string
  diagnostico: string
  nivel: '' | '1' | '2' | '3'
  serie: string
  escola: string
  cidade: string
  uf: string
  areas: string[]
  interesses: string[]
  observacoes: string
}

/** Só o que mudou no cadastro. A situação nova exige um motivo, que fica no histórico. */
export interface MudancaNoCadastro {
  campos: Partial<Cadastro>
  situacao?: { status: StatusCrianca; motivo: string }
}

export interface FotoNoCadastro {
  endereco: string
  /** Falso quando o endereço é só o retrato com a inicial. */
  enviada: boolean
}

export interface CadastroParaEditar {
  foto: FotoNoCadastro
  cadastro: Cadastro
  status: StatusCrianca
}

export interface EditorDeCadastro {
  abrir(id: string): Promise<CadastroParaEditar>
  salvar(id: string, mudanca: MudancaNoCadastro): Promise<void>
  trocarFoto(id: string, foto: File): Promise<void>
  removerFoto(id: string): Promise<void>
}

const juntar = (partes: string[], separador: string) =>
  partes.filter(Boolean).join(separador)

/** Textos da ficha que vêm do cadastro. */
export function descrever(cadastro: Cadastro, hoje: string) {
  const { nome, nascimento, nivel } = cadastro
  return {
    nome,
    anos: idadeEm(nascimento, hoje).anos,
    nascimento: paraBr(nascimento),
    diagnostico: juntar(
      [cadastro.diagnostico, nivel && `Nível ${nivel}`],
      ' - ',
    ),
    serie: cadastro.serie,
    escola: cadastro.escola,
    cidade: juntar([cadastro.cidade, cadastro.uf], ' - '),
    genero: cadastro.genero,
    interesses: cadastro.interesses.length
      ? [cadastro.interesses.join(', ')]
      : [],
    observacoes: cadastro.observacoes ? [cadastro.observacoes] : [],
  }
}

const iguais = (a: unknown, b: unknown) =>
  JSON.stringify(a) === JSON.stringify(b)

/** Campos que a pessoa alterou em relação ao cadastro aberto. */
export function camposAlterados(antes: Cadastro, depois: Cadastro) {
  return Object.fromEntries(
    Object.entries(depois).filter(
      ([campo, valor]) => !iguais(valor, antes[campo as keyof Cadastro]),
    ),
  ) as Partial<Cadastro>
}
