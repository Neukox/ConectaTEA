import { CheckCircle2, CircleAlert } from 'lucide-react'
import { useCallback, useRef, useState, type ReactNode } from 'react'
import { AvisoContexto, type TomDoAviso } from './useAviso'

/** Mensagem breve, anunciada por leitores de tela sem tirar o foco. */
export function ProvedorDeAvisos({ children }: { children: ReactNode }) {
  const [aviso, setAviso] = useState<{
    texto: string
    tom: TomDoAviso
    desfazer?: () => void
  } | null>(null)
  const relogio = useRef<number>(undefined)

  const avisar = useCallback(
    (texto: string, desfazer?: () => void, tom: TomDoAviso = 'certo') => {
      window.clearTimeout(relogio.current)
      setAviso({ texto, desfazer, tom })
      relogio.current = window.setTimeout(
        () => setAviso(null),
        desfazer || tom === 'falha' ? 9000 : 5000,
      )
    },
    [],
  )

  return (
    <AvisoContexto value={avisar}>
      {children}
      <div
        role='status'
        data-avisos=''
        aria-live='polite'
        className='pointer-events-none fixed inset-x-16 top-14 z-60 grid justify-items-center lg:top-auto lg:bottom-72'
      >
        {aviso && (
          <div
            key={aviso.texto}
            className='fs-16 rd-16 animate-surgir bg-navy shadow-lift pointer-events-auto flex items-center gap-10 px-22 py-14 font-medium text-white'
          >
            {aviso.tom === 'falha' ? (
              <CircleAlert
                aria-hidden='true'
                className='size-22 shrink-0 text-[#ffc46b]'
              />
            ) : (
              <CheckCircle2
                aria-hidden='true'
                className='animate-confirmar size-22 shrink-0 text-[#5fe3d3]'
              />
            )}
            <p>{aviso.texto}</p>
            {aviso.desfazer && (
              <button
                type='button'
                onClick={() => {
                  aviso.desfazer?.()
                  setAviso(null)
                }}
                className='rd-10 -my-6 -mr-8 min-h-44 px-12 font-bold text-[#8fe9dd] underline underline-offset-3'
              >
                Desfazer
              </button>
            )}
          </div>
        )}
      </div>
    </AvisoContexto>
  )
}
