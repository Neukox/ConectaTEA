import { useState } from 'react'
import { Botao, Cartao, EstadoVazio } from '~/shared/ui'
import { useProfissionais } from '../../application/useProfissionais'
import {
  conexaoCom,
  type Conexao,
  type FiltroDeProfissionais,
} from '../../domain/profissional'
import { CartaoDeProfissional } from './CartaoDeProfissional'

interface Props {
  filtro: FiltroDeProfissionais
  conexoes: Conexao[]
}

function Pagina({
  filtro,
  conexoes,
  pagina,
  aoPedirMais,
}: Props & {
  pagina: number
  /** Só na última página aberta. */
  aoPedirMais?: () => void
}) {
  const { dado, falha } = useProfissionais(filtro, pagina)
  if (falha || !dado)
    return (
      <Cartao>
        <EstadoVazio>
          {falha
            ? 'Não deu para buscar agora. Confira a conexão e tente de novo.'
            : 'Buscando profissionais…'}
        </EstadoVazio>
      </Cartao>
    )
  if (pagina === 1 && !dado.itens.length && !dado.temMais)
    return (
      <Cartao>
        <EstadoVazio>
          {filtro.texto || filtro.area
            ? 'Nenhum profissional encontrado com esses filtros.'
            : 'Os profissionais do ConectaTEA aparecem aqui.'}
        </EstadoVazio>
      </Cartao>
    )
  return (
    <>
      <ul className='grid gap-12 lg:grid-cols-2'>
        {dado.itens.map((p) => (
          <li key={p.id}>
            <CartaoDeProfissional
              profissional={p}
              conexao={conexaoCom(conexoes, p)}
            />
          </li>
        ))}
      </ul>
      {aoPedirMais && dado.temMais && (
        <Botao
          variante='contorno'
          className='fs-16 rd-13 h-46 justify-self-center px-24'
          onClick={aoPedirMais}
        >
          Mostrar mais
        </Botao>
      )}
    </>
  )
}

/** Diretório em páginas, que se somam conforme a pessoa pede mais. */
export function ListaDoDiretorio(props: Props) {
  const [paginas, setPaginas] = useState(1)
  return (
    <div className='grid gap-12'>
      {Array.from({ length: paginas }, (_, i) => (
        <Pagina
          key={i}
          {...props}
          pagina={i + 1}
          aoPedirMais={
            i + 1 === paginas ? () => setPaginas(paginas + 1) : undefined
          }
        />
      ))}
    </div>
  )
}
