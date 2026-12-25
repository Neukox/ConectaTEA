/** Remove acentos e caixa para que a busca encontre "sessao" em "Sessão". */
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
}

export function contem(texto: string, busca: string): boolean {
  return normalizar(texto).includes(normalizar(busca))
}

/** `1 criança` ou `3 crianças`. */
export const contar = (quantos: number, um: string, varios: string) =>
  `${quantos} ${quantos === 1 ? um : varios}`
