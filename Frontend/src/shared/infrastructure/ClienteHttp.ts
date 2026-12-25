import { FalhaDoServidor } from '../application/FalhaDoServidor'

type Alteracao = 'POST' | 'PUT' | 'PATCH' | 'DELETE'

type Filtros = Record<string, string | number | boolean | undefined>

interface CorpoDoErro {
  code?: string
  message?: string
}

const CSRF_RECUSADO = 'CSRF_INVALID'

async function lerFalha(resposta: Response) {
  const corpo = (await resposta.json().catch(() => ({}))) as CorpoDoErro
  return new FalhaDoServidor(
    resposta.status,
    corpo.code ?? 'DESCONHECIDO',
    resposta.status < 500 && corpo.message
      ? corpo.message
      : 'O servidor não conseguiu responder agora. Tente de novo em instantes.',
  )
}

/**
 * Conversa com a API. A sessão fica em um cookie que o JavaScript não lê; por isso toda alteração
 * leva também a proteção CSRF, buscada na primeira vez e renovada se a API recusar.
 */
export class ClienteHttp {
  private readonly base: string
  private csrf?: Promise<string>

  constructor(base: string) {
    this.base = base.replace(/\/+$/, '')
  }

  /** Endereço completo de um arquivo que a API informa pelo caminho, como uma foto. */
  enderecoDe(caminho: string) {
    return new URL(caminho, new URL(this.base, window.location.href)).href
  }

  /** Filtros sem valor ficam de fora do endereço. */
  ler<T>(caminho: string, filtros: Filtros = {}): Promise<T> {
    const usados = Object.entries(filtros).flatMap(([nome, valor]) =>
      valor === undefined ? [] : [[nome, String(valor)]],
    )
    const busca = new URLSearchParams(usados).toString()
    return this.pedir<T>(busca ? `${caminho}?${busca}` : caminho, {})
  }

  async alterar<T = void>(
    metodo: Alteracao,
    caminho: string,
    corpo?: unknown,
  ): Promise<T> {
    try {
      return await this.enviar<T>(metodo, caminho, corpo)
    } catch (erro) {
      if (!(erro instanceof FalhaDoServidor) || erro.codigo !== CSRF_RECUSADO)
        throw erro
      this.csrf = undefined
      return this.enviar<T>(metodo, caminho, corpo)
    }
  }

  private async enviar<T>(metodo: Alteracao, caminho: string, corpo: unknown) {
    const headers: Record<string, string> = {
      'X-XSRF-TOKEN': await this.obterCsrf(),
    }
    const arquivo = corpo instanceof Blob
    if (corpo !== undefined)
      headers['Content-Type'] = arquivo ? corpo.type : 'application/json'
    return this.pedir<T>(caminho, {
      method: metodo,
      headers,
      body: arquivo ? corpo : JSON.stringify(corpo),
    })
  }

  private obterCsrf() {
    this.csrf ??= this.ler<{ token: string }>('/auth/csrf').then(
      ({ token }) => token,
      (erro: unknown) => {
        this.csrf = undefined
        throw erro
      },
    )
    return this.csrf
  }

  private async pedir<T>(caminho: string, opcoes: RequestInit): Promise<T> {
    const resposta = await fetch(this.base + caminho, {
      ...opcoes,
      credentials: 'include',
    })
    if (!resposta.ok) throw await lerFalha(resposta)
    return (resposta.status === 204 ? undefined : await resposta.json()) as T
  }
}
