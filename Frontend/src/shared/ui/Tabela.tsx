/** Os mesmos números do gráfico, para leitores de tela. */
export function Tabela({
  titulo,
  meses: linhas,
  colunas,
}: {
  titulo: string
  meses: string[]
  colunas: Array<{
    nome: string
    valores: Array<number | null>
    unidade?: string
  }>
}) {
  return (
    <div className='sr-only'>
      <table>
        <caption>{titulo}</caption>
        <thead>
          <tr>
            <th scope='col'>Mês</th>
            {colunas.map((c) => (
              <th
                key={c.nome}
                scope='col'
              >
                {c.nome}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {linhas.map((mes, i) => (
            <tr key={mes}>
              <th scope='row'>{mes}</th>
              {colunas.map((c) => (
                <td key={c.nome}>
                  {c.valores[i] == null
                    ? 'sem medição'
                    : `${c.valores[i]}${c.unidade ?? ''}`}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
