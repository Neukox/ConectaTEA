const artigos: Record<string, string> = { Masculino: 'o', Feminino: 'a' }

/** Primeiro nome dentro de uma frase: "do Lucas" e "o Lucas", ou sem artigo quando não se sabe. */
export function chamar({ nome, genero }: { nome: string; genero: string }) {
  const primeiro = nome.trim().split(/\s+/)[0] ?? ''
  const artigo = artigos[genero]
  return {
    o: artigo ? `${artigo} ${primeiro}` : primeiro,
    do: `d${artigo ?? 'e'} ${primeiro}`,
  }
}
