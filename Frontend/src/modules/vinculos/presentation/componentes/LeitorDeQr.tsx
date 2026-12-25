import { QrCode } from 'lucide-react'
import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { Botao } from '~/shared/ui'
import { lerQr } from './lerQr'

function Camera({
  aoLer,
  aoFalhar,
}: {
  aoLer: (codigo: string) => void
  aoFalhar: () => void
}) {
  const video = useRef<HTMLVideoElement>(null)
  const leu = useEffectEvent(aoLer)
  const falhou = useEffectEvent(aoFalhar)

  useEffect(() => {
    let fechada = false
    let desligar = () => {}
    lerQr(
      video.current!,
      (codigo) => leu(codigo),
      () => fechada,
    ).then(
      (como) => {
        if (fechada) como()
        else desligar = como
      },
      () => {
        if (!fechada) falhou()
      },
    )
    return () => {
      fechada = true
      desligar()
    }
  }, [])

  return (
    <video
      ref={video}
      muted
      playsInline
      aria-label='Imagem da câmera'
      className='rd-14 aspect-square w-full max-w-300 bg-[#0a0a5e] object-cover'
    />
  )
}

/** Lê o QR Code do convite. Sem câmera, a pessoa ainda pode digitar o código. */
export function LeitorDeQr({ aoLer }: { aoLer: (codigo: string) => void }) {
  const [situacao, setSituacao] = useState<'fechada' | 'aberta' | 'falhou'>(
    'fechada',
  )
  const aberta = situacao === 'aberta'
  return (
    <div className='rd-16 mt-13 grid place-items-center gap-12 border-2 border-dashed border-[#bcd4fb] bg-[#f5f9ff] py-22 lg:mr-10'>
      {aberta ? (
        <Camera
          aoLer={aoLer}
          aoFalhar={() => setSituacao('falhou')}
        />
      ) : (
        <QrCode
          aria-hidden='true'
          className='text-primary size-72'
          strokeWidth={1.5}
        />
      )}
      <p
        role='status'
        className='fs-15 px-16 text-center leading-20 empty:hidden'
      >
        {aberta && 'Centralize o QR Code na imagem.'}
        {situacao === 'falhou' &&
          'Não deu para abrir a câmera. Permita o acesso no navegador ou digite o código.'}
      </p>
      <Botao
        variante='contorno'
        className='fs-15.5 rd-12 h-44 px-20'
        onClick={() => setSituacao(aberta ? 'fechada' : 'aberta')}
      >
        {aberta ? 'Fechar câmera' : 'Abrir câmera'}
      </Botao>
    </div>
  )
}
