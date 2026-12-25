export const TIPOS_DE_FOTO = ['image/png', 'image/jpeg', 'image/webp']
const MAXIMO_DA_FOTO = 5 * 1024 * 1024

export function erroDaFoto({ type, size }: Pick<File, 'type' | 'size'>) {
  if (!TIPOS_DE_FOTO.includes(type))
    return 'Escolha uma foto em JPG, PNG ou WebP.'
  if (size > MAXIMO_DA_FOTO) return 'Escolha uma foto de até 5 MB.'
  return undefined
}
