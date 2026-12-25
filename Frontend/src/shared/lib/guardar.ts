/** Memória do navegador, com alternativa quando o armazenamento está bloqueado. */
const reserva = new Map<string, string>()

/** Na simulação, nada é lido nem escrito no navegador. */
let isolada: Map<string, string> | null = null

/** Começa uma memória só para agora. Devolve como voltar à do navegador. */
export function isolarMemoria() {
  isolada = new Map()
  return () => {
    isolada = null
  }
}

export function ler(chave: string): string | null {
  if (isolada) return isolada.get(chave) ?? null
  try {
    return window.localStorage.getItem(chave) ?? reserva.get(chave) ?? null
  } catch {
    return reserva.get(chave) ?? null
  }
}

export function gravar(chave: string, valor: string) {
  if (isolada) {
    isolada.set(chave, valor)
    return
  }
  try {
    window.localStorage.setItem(chave, valor)
  } catch {
    // Sem armazenamento, a escolha vale até a página ser fechada.
    reserva.set(chave, valor)
  }
}
