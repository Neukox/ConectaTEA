import { X } from 'lucide-react'
import { useEffect, useEffectEvent, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cx } from '~/shared/lib/cx'
import { EVENTO_FECHAR } from './eventos'

const focaveis =
  'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex="0"]'

/**
 * Janela por cima da página: sobe da base no celular, perto do polegar, e abre no centro em
 * telas maiores. Fecha com Esc, com o botão ou tocando fora.
 */
export function Painel({
  titulo,
  subtitulo,
  aoFechar,
  rodape,
  largura = 'sm:max-w-560',
  children,
}: {
  titulo: string
  subtitulo?: string
  aoFechar: () => void
  /** Ações sempre à vista, fora da área que rola. */
  rodape?: ReactNode
  largura?: string
  children: ReactNode
}) {
  const id = useId()
  const caixa = useRef<HTMLDivElement>(null)
  const fechar = useEffectEvent(aoFechar)

  useEffect(() => {
    const antes = document.activeElement as HTMLElement | null
    caixa.current?.focus({ preventScroll: true })
    const { overflow } = document.documentElement.style
    document.documentElement.style.overflow = 'hidden'

    const teclas = (e: KeyboardEvent) => {
      // Durante o treinamento, o foco também precisa chegar ao balão do Capi.
      if (document.querySelector('[data-treino-ativo]')) return
      if (e.key === 'Escape') return fechar()
      if (e.key !== 'Tab' || !caixa.current) return
      const itens = [
        ...caixa.current.querySelectorAll<HTMLElement>(focaveis),
      ].filter((el) => el.getClientRects().length > 0)
      const primeiro = itens[0]
      const ultimo = itens.at(-1)
      const foco = document.activeElement
      if (e.shiftKey && (foco === primeiro || foco === caixa.current)) {
        e.preventDefault()
        ultimo?.focus()
      } else if (!e.shiftKey && foco === ultimo) {
        e.preventDefault()
        primeiro?.focus()
      }
    }
    const pedido = () => fechar()
    document.addEventListener('keydown', teclas)
    document.addEventListener(EVENTO_FECHAR, pedido)
    return () => {
      document.removeEventListener(EVENTO_FECHAR, pedido)
      document.removeEventListener('keydown', teclas)
      document.documentElement.style.overflow = overflow
      antes?.focus({ preventScroll: true })
    }
  }, [])

  return createPortal(
    <div className='fixed inset-0 z-40 flex items-end justify-center sm:items-center sm:p-20'>
      <div
        aria-hidden='true'
        onClick={aoFechar}
        className='animate-aparecer bg-navy/40 absolute inset-0'
      />
      <div
        ref={caixa}
        role='dialog'
        aria-modal='true'
        aria-labelledby={id}
        tabIndex={-1}
        className={cx(
          'animate-gaveta shadow-lift relative flex max-h-[88dvh] w-full flex-col rounded-t-[1.75rem] bg-white outline-none sm:rounded-[1.75rem]',
          largura,
        )}
      >
        <span
          aria-hidden='true'
          className='mx-auto mt-8 h-5 w-44 shrink-0 rounded-full bg-[#d5def1] sm:hidden'
        />
        <div className='flex items-start gap-12 px-20 pt-10 pb-10 sm:pt-20'>
          <div className='min-w-0 flex-1'>
            <h2
              id={id}
              className='fs-22 leading-28'
            >
              {titulo}
            </h2>
            {subtitulo && (
              <p className='fs-15.5 mt-2 leading-21'>{subtitulo}</p>
            )}
          </div>
          <button
            type='button'
            onClick={aoFechar}
            aria-label='Fechar'
            className='text-ink grid size-44 shrink-0 place-items-center rounded-full bg-[#eef4ff] transition-colors hover:bg-[#dbe9ff]'
          >
            <X
              aria-hidden='true'
              className='size-21'
            />
          </button>
        </div>
        <div className='min-h-0 flex-1 overflow-y-auto overscroll-contain px-20 pb-20'>
          {children}
        </div>
        {rodape && (
          <div className='border-line border-t px-20 pt-12 pb-16'>{rodape}</div>
        )}
      </div>
    </div>,
    document.body,
  )
}
