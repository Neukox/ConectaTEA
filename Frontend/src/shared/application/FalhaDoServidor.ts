/** Recusa explicada pelo servidor. A mensagem é escrita para a pessoa e pode aparecer na tela. */
export class FalhaDoServidor extends Error {
  readonly status: number
  /** Identifica o motivo e não muda com o texto da mensagem. */
  readonly codigo: string

  constructor(status: number, codigo: string, mensagem: string) {
    super(mensagem)
    this.name = 'FalhaDoServidor'
    this.status = status
    this.codigo = codigo
  }
}

/** O servidor não conhece o endereço pedido pelo app: um dos dois está em uma versão anterior. */
export const versoesDiferentes = (erro: unknown) =>
  erro instanceof FalhaDoServidor && erro.codigo === 'NOT_FOUND'

export const semSessao = (erro: unknown) =>
  erro instanceof FalhaDoServidor && erro.status === 401
