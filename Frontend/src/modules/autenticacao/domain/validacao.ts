export type Erros = Record<string, string | undefined>

export function erroDeEmail(valor: string) {
  if (!valor.trim()) return 'Informe o seu e-mail.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor.trim()))
    return 'Confira o e-mail. O formato é nome@exemplo.com.'
  return undefined
}

export function erroDeSenhaNova(valor: string) {
  if (valor.length < 8) return 'Use pelo menos 8 caracteres.'
  if (!/[a-z]/i.test(valor) || !/\d/.test(valor))
    return 'Combine letras e números.'
  return undefined
}

export const erroDeConfirmacao = (senha: string, confirmacao: string) =>
  confirmacao && confirmacao === senha
    ? undefined
    : 'As senhas precisam ser iguais.'

/** Regras da senha com a situação de cada uma, para mostrar enquanto a pessoa digita. */
export function regrasDeSenha(
  senha: string,
  confirmacao: string,
): Array<[string, boolean]> {
  return [
    ['8 caracteres', senha.length >= 8],
    ['Uma letra', /[a-z]/i.test(senha)],
    ['Um número', /\d/.test(senha)],
    ['Senhas iguais', senha !== '' && senha === confirmacao],
  ]
}

/** Devolve `true` sem erros; com erros, leva o foco ao primeiro campo da lista. */
export function semErros(erros: Erros) {
  const primeiro = Object.keys(erros).find((id) => erros[id])
  if (primeiro) document.getElementById(primeiro)?.focus()
  return !primeiro
}
