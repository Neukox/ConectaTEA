/** Passaporte da criança: o que outra pessoa precisa saber para cuidar bem. */
export type IdSecao =
  'comunico' | 'gosto' | 'incomoda' | 'acalma' | 'ajudar' | 'saude'

export interface SecaoDoPassaporte {
  id: IdSecao
  itens: string[]
  /** Aparece no link enviado. */
  visivel: boolean
}

export type MudancaDeSecao = Partial<
  Pick<SecaoDoPassaporte, 'itens' | 'visivel'>
>

export type Destino = 'Escola' | 'Novo profissional' | 'Familiar ou cuidador'

export interface LinkDoPassaporte {
  codigo: string
  destino: Destino
  /** Data em que o acesso termina sozinho. */
  ate: string
}

const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

/** Código sorteado, sem letras e números que se confundem, no formato `K7F2-9QDM`. */
export function sortearCodigo() {
  const sorteio = crypto.getRandomValues(new Uint32Array(8))
  const codigo = Array.from(sorteio, (n) => LETRAS[n % LETRAS.length]).join('')
  return `${codigo.slice(0, 4)}-${codigo.slice(4)}`
}
