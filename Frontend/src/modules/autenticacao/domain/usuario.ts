import type { Perfil } from '~/shared/domain/perfil'

export interface Usuario {
  nome: string
  perfil: Perfil
  /** Como a pessoa aparece abaixo do nome: profissão ou "Responsável". */
  papel: string
  foto?: string
}

export interface Credenciais {
  email: string
  senha: string
}

export interface NovaConta extends Credenciais {
  nome: string
  perfil: Perfil
}
