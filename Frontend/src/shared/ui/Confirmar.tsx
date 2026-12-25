import type { ReactNode } from 'react'
import { Botao } from './Botao'
import { Painel } from './Painel'

/** Segunda pergunta antes de algo que tira o acesso ou não tem volta. */
export function Confirmar({
  pergunta,
  detalhe,
  sim,
  ocupado,
  aoConfirmar,
  aoVoltar,
}: {
  pergunta: string
  detalhe?: string
  sim: string
  ocupado: boolean
  aoConfirmar: () => void
  aoVoltar: () => void
}) {
  return (
    <Painel
      titulo={pergunta}
      subtitulo={detalhe}
      aoFechar={aoVoltar}
      largura='sm:max-w-460'
    >
      <div className='flex gap-10 pt-6'>
        <Botao
          variante='neutro'
          className='fs-17 rd-15 h-54 flex-1'
          onClick={aoVoltar}
        >
          Voltar
        </Botao>
        <Botao
          variante='perigo'
          disabled={ocupado}
          className='fs-17 rd-15 h-54 flex-1'
          onClick={aoConfirmar}
        >
          {sim}
        </Botao>
      </div>
    </Painel>
  )
}

/** Caminho para uma ação dessas, longe do botão principal da janela. */
export const AcaoDelicada = ({
  aoTocar,
  children,
}: {
  aoTocar: () => void
  children: ReactNode
}) => (
  <button
    type='button'
    onClick={aoTocar}
    className='fs-15.5 text-rose mx-auto mt-16 block min-h-44 rounded-md font-medium underline underline-offset-3'
  >
    {children}
  </button>
)
