import { useMemo } from 'react'
import { encode } from 'uqr'
import { rotas } from '~/shared/config/rotas'

/** Folga branca em volta, para a câmera separar o desenho do fundo. */
const BORDA = 3

/** Leva ao convite tanto pelo leitor do ConectaTEA quanto pela câmera do celular. */
export function QrDoConvite({ codigo }: { codigo: string }) {
  const { size, desenho } = useMemo(() => {
    const endereco = `${window.location.origin}${rotas.convite}?codigo=${codigo}`
    const { size, data } = encode(endereco, { ecc: 'M', border: BORDA })
    const quadrados = data.flatMap((linha, y) =>
      linha.map((cheio, x) => (cheio ? `M${x} ${y}h1v1h-1z` : '')),
    )
    return { size, desenho: quadrados.join('') }
  }, [codigo])
  return (
    <svg
      role='img'
      aria-label='QR Code do convite'
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering='crispEdges'
      className='rd-14 size-190 bg-white'
    >
      <path
        d={desenho}
        fill='#0a0a5e'
      />
    </svg>
  )
}
