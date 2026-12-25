/** Primeiro item focável da página: leva direto ao conteúdo. */
export function LinkPular() {
  return (
    <a
      href='#conteudo'
      onClick={(e) => {
        e.preventDefault()
        document.getElementById('conteudo')?.focus()
      }}
      className='fs-16 rd-12 bg-navy fixed top-8 left-8 z-50 -translate-y-80 px-18 py-12 font-semibold text-white focus:translate-y-0'
    >
      Ir para o conteúdo
    </a>
  )
}
