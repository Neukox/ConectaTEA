/** Mantém as quebras de linha do design no desktop e deixa o texto fluir no celular. */
export function Linhas({ children }: { children: string[] }) {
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
