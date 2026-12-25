export interface Conta {
  nome: string
  /** Vazio quando ainda não foi informado, como o registro e o telefone. */
  profissao: string
  registro: string
  telefone: string
  email: string
  foto: string
  criancas: number
  sessoesRealizadas: number
  /** Data por extenso, quando é conhecida. */
  desde?: string
}

export type MudancaNaConta = Pick<
  Conta,
  'nome' | 'profissao' | 'registro' | 'telefone'
>

export const PROFISSOES = [
  'Psicóloga',
  'Psicólogo',
  'Fonoaudióloga',
  'Fonoaudiólogo',
  'Terapeuta Ocupacional',
  'Psicopedagoga',
  'Psicopedagogo',
  'Fisioterapeuta',
  'Neuropediatra',
  'Nutricionista',
]

/** O nome que cada profissão dá ao próprio registro. */
export function nomeDoRegistro(profissao: string) {
  if (/^psic[óo]log/i.test(profissao)) return 'CRP'
  if (/^fono/i.test(profissao)) return 'CRFa'
  if (/^terapeuta ocupacional/i.test(profissao)) return 'CREFITO'
  return 'Registro profissional'
}

export const TIPOS_DE_FOTO = ['image/png', 'image/jpeg', 'image/webp']
const MAXIMO_DA_FOTO = 5 * 1024 * 1024

export function erroDaFoto({ type, size }: Pick<File, 'type' | 'size'>) {
  if (!TIPOS_DE_FOTO.includes(type))
    return 'Escolha uma foto em JPG, PNG ou WebP.'
  if (size > MAXIMO_DA_FOTO) return 'Escolha uma foto de até 5 MB.'
  return undefined
}
