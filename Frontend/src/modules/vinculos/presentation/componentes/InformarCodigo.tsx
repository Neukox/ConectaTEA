import { Check, CircleCheck, QrCode } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { Botao } from '~/shared/ui'
import { useAviso } from '~/shared/ui/useAviso'
import { limparCodigo } from '../../domain/convite'
import { Passo } from './Passo'

export function InformarCodigo({
  aba,
  className,
  codigo,
  aoMudarCodigo,
  valido,
}: {
  aba: 'codigo' | 'qr'
  className?: string
  codigo: string
  aoMudarCodigo: (valor: string) => void
  valido: boolean
}) {
  const avisar = useAviso()
  return (
    <div
      role='tabpanel'
      id={`painel-${aba}`}
      aria-labelledby={`aba-${aba}`}
      className={className}
    >
      {aba === 'codigo' ? (
        <Passo
          numero={1}
          titulo='Informe o código de vínculo'
        >
          <label
            htmlFor='codigo'
            className='fs-15.75 block leading-22'
          >
            Digite o código fornecido pelo profissional responsável.
          </label>
          <span className='relative mt-13 block lg:mr-10'>
            <input
              id='codigo'
              data-treino='codigo'
              value={codigo}
              onChange={(e) => aoMudarCodigo(limparCodigo(e.target.value))}
              autoComplete='off'
              spellCheck={false}
              aria-invalid={!valido}
              aria-describedby='codigo-situacao'
              className='fs-18.5 rd-14 h-51 w-full border border-[#c8d3ee] bg-white pr-56 pl-21 text-[#3338a5]'
            />
            {valido && (
              <span
                aria-hidden='true'
                className='animate-confirmar absolute top-12 right-17 grid size-28 place-items-center rounded-full bg-[#0a9a8d] text-white'
              >
                <Check
                  className='size-17'
                  strokeWidth={3}
                />
              </span>
            )}
          </span>
          <p
            id='codigo-situacao'
            role='status'
            className={cx(
              'fs-15 mt-12 flex min-h-24 items-center gap-8 lg:pl-2',
              valido ? 'text-[#0b7f72]' : 'text-rose',
            )}
          >
            {valido ? (
              <>
                <CircleCheck
                  aria-hidden='true'
                  className='size-20 fill-[#0a9a8d] text-white'
                />
                Código válido! Criança encontrada.
              </>
            ) : (
              'Use o formato CTEA-0000-0000, como está no convite.'
            )}
          </p>
        </Passo>
      ) : (
        <Passo
          numero={1}
          titulo='Escaneie o QR Code'
        >
          <p className='fs-15.75 leading-22'>
            Aponte a câmera para o QR Code mostrado pelo profissional
            responsável.
          </p>
          <div className='rd-16 mt-13 grid place-items-center gap-12 border-2 border-dashed border-[#bcd4fb] bg-[#f5f9ff] py-22 lg:mr-10'>
            <QrCode
              aria-hidden='true'
              className='text-primary size-72'
              strokeWidth={1.5}
            />
            <Botao
              variante='contorno'
              className='fs-15.5 rd-12 h-44 px-20'
              onClick={() =>
                avisar(
                  'A leitura pela câmera chega na próxima etapa. Por enquanto, use o código.',
                )
              }
            >
              Abrir câmera
            </Botao>
          </div>
        </Passo>
      )}
    </div>
  )
}
