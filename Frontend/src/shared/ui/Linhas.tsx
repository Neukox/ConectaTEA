/**
 * Mantém as quebras de linha do design no desktop e deixa o texto fluir no celular. Um texto inteiro,
 * escrito por uma pessoa, quebra onde couber.
 */
export function Linhas({ children }: { children: string[] }) {
  if (children.length === 1) return children[0]
  return children.map((linha, i) => (
    <span
      key={linha}
      className='lg:block lg:whitespace-nowrap'
    >
      {linha}
      {i < children.length - 1 && ' '}
    </span>
  ))
}
