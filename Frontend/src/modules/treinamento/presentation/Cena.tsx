import { useEffect, useEffectEvent, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

/** Cena de tela cheia do Capi. A página fica parada atrás, e o foco não sai daqui. */
export function Cena({
  rotulo,
  aoSair,
  className,
  children,
}: {
  rotulo: string
  aoSair: () => void
  className: string
  children: ReactNode
}) {
  const caixa = useRef<HTMLDivElement>(null)
  const sair = useEffectEvent(aoSair)

  useEffect(() => {
    const antes = document.activeElement as HTMLElement | null
    const { overflow } = document.documentElement.style
    document.documentElement.style.overflow = 'hidden'
    const raiz = document.getElementById('root')
    raiz?.setAttribute('inert', '')
    caixa.current?.focus({ preventScroll: true })
    const teclas = (e: KeyboardEvent) => e.key === 'Escape' && sair()
    document.addEventListener('keydown', teclas)
    return () => {
      document.removeEventListener('keydown', teclas)
      raiz?.removeAttribute('inert')
      document.documentElement.style.overflow = overflow
      antes?.focus({ preventScroll: true })
    }
  }, [])

  return createPortal(
    <div
      ref={caixa}
      role='dialog'
      aria-modal='true'
      aria-label={rotulo}
      data-cena=''
      tabIndex={-1}
      className={`animate-aparecer fixed inset-0 z-50 flex flex-col overflow-x-hidden overflow-y-auto outline-none ${className}`}
    >
      {children}
    </div>,
    document.body,
  )
}
