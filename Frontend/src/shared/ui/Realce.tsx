/** Converte trechos entre asteriscos em negrito: `*Ana* comentou`. */
export function Realce({ texto }: { texto: string }) {
  return texto.split('*').map((parte, i) =>
    i % 2 ? (
      <strong
        key={i}
        className='font-bold'
      >
        {parte}
      </strong>
    ) : (
      parte
    ),
  )
}
