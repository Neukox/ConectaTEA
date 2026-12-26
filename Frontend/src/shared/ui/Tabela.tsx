/** Os mesmos números do gráfico, para leitores de tela. */
export function Tabela({
  titulo,
  coluna,
  datas,
  colunas,
}: {
  titulo: string
  /** Nome da primeira coluna. */
  coluna: 'Dia' | 'Mês'
  datas: string[]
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
            <th scope='col'>{coluna}</th>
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
          {datas.map((data, i) => (
            <tr key={data}>
              <th scope='row'>{data}</th>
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
