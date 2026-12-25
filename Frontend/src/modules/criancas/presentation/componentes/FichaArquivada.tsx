import { Archive } from 'lucide-react'
import { Botao, Cartao } from '~/shared/ui'

/** Explica por que a ficha só abre para leitura e, para quem cuida do cadastro, como voltar. */
export function FichaArquivada({ aoReativar }: { aoReativar?: () => void }) {
  return (
    <Cartao
      role='status'
      className='mb-13 flex flex-wrap items-center gap-x-16 gap-y-10 p-14 lg:pr-110'
    >
      <Archive
        aria-hidden='true'
        className='text-purple-strong size-27 shrink-0'
      />
      <p className='fs-16 min-w-200 flex-1 leading-22'>
        <strong className='text-navy block font-semibold'>
          Esta ficha está arquivada
        </strong>
        Tudo continua guardado, só para leitura.
      </p>
      {aoReativar && (
        <Botao
          variante='contorno'
          className='fs-16 rd-13 h-46 px-20'
          onClick={aoReativar}
        >
          Reativar
        </Botao>
      )}
    </Cartao>
  )
}
