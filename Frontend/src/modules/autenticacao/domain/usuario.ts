import type { Perfil } from '~/shared/domain/perfil'

export interface Usuario {
  nome: string
  email: string
  perfil: Perfil
  /** Como a pessoa aparece abaixo do nome: profissão ou "Responsável". */
  papel: string
  foto?: string
}

export interface Credenciais {
  email: string
  senha: string
  /** Mantém a sessão aberta neste aparelho por mais tempo. */
  lembrar?: boolean
}

export interface NovaConta extends Credenciais {
  nome: string
  perfil: Perfil
}
