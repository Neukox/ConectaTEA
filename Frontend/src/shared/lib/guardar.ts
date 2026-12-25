/** Memória do navegador, com alternativa quando o armazenamento está bloqueado. */
const reserva = new Map<string, string>()

export function ler(chave: string): string | null {
  try {
    return window.localStorage.getItem(chave) ?? reserva.get(chave) ?? null
  } catch {
    return reserva.get(chave) ?? null
  }
}

export function gravar(chave: string, valor: string) {
  try {
    window.localStorage.setItem(chave, valor)
  } catch {
    // Sem armazenamento, a escolha vale até a página ser fechada.
    reserva.set(chave, valor)
  }
}
