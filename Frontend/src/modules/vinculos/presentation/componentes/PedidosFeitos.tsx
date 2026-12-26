import { Botao, Cartao, Etiqueta } from '~/shared/ui'
import type { TomEtiqueta } from '~/shared/ui/Etiqueta'
import { usePedidosFeitos } from '../../application/useVinculos'
import type { PedidoFeito } from '../../domain/convite'
import { nomeDoPapel } from './papeis'

const situacoes: Record<
  PedidoFeito['situacao'],
  { rotulo: string; tom: TomEtiqueta; quando: string }
> = {
  aguardando: { rotulo: 'Aguardando', tom: 'ambar', quando: 'Pedido em' },
  aprovado: { rotulo: 'Aprovado', tom: 'teal', quando: 'Aprovado em' },
  recusado: { rotulo: 'Não aprovado', tom: 'roxo', quando: 'Respondido em' },
}

/** O que a pessoa já pediu, para ela não ficar sem saber se a resposta chegou. */
export function PedidosFeitos() {
  const { dado: pedidos, falha, tentarDeNovo } = usePedidosFeitos()
  if (!pedidos?.length && !falha) return null
  return (
    <Cartao
      aria-labelledby='pedidos-feitos'
      className='animate-surgir mt-14 px-16 py-16 lg:px-27'
    >
      <h2
        id='pedidos-feitos'
        className='fs-19 leading-25'
      >
        Seus pedidos
      </h2>
      {pedidos ? (
        <>
          <p className='fs-15.5 mt-2 leading-21'>
            Quem aprova é o responsável principal da criança.
          </p>
          <ul className='mt-10 grid gap-8'>
            {pedidos.map((pedido) => (
              <Pedido
                key={pedido.id}
                pedido={pedido}
              />
            ))}
          </ul>
        </>
      ) : (
        <div className='mt-6 flex flex-wrap items-center gap-12'>
          <p
            role='status'
            className='fs-15.5 min-w-0 flex-1 leading-21'
          >
            Não deu para abrir os seus pedidos agora.
          </p>
          <Botao
            variante='contorno'
            className='fs-15.5 rd-12 h-44 px-18'
            onClick={tentarDeNovo}
          >
            Tentar de novo
          </Botao>
        </div>
      )}
    </Cartao>
  )
}

function Pedido({ pedido }: { pedido: PedidoFeito }) {
  const { rotulo, tom, quando } = situacoes[pedido.situacao]
  return (
    <li className='border-line rd-14 flex items-center gap-12 border px-14 py-11'>
      <div className='min-w-0 flex-1'>
        <p className='fs-16.5 text-navy leading-22 font-semibold'>
          {pedido.crianca}
        </p>
        <p className='fs-14.5 leading-19'>
          {nomeDoPapel[pedido.papel]} · {quando} {pedido.dia}
        </p>
      </div>
      <Etiqueta
        tom={tom}
        className='fs-14 h-30 px-12'
      >
        {rotulo}
      </Etiqueta>
    </li>
  )
}
