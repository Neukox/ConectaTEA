import { Camera } from 'lucide-react'
import { useRef, type ChangeEvent } from 'react'
import { erroDaFoto, TIPOS_DE_FOTO } from '~/shared/domain/foto'
import { cx } from '~/shared/lib/cx'
import { useAviso } from './useAviso'

/** Foto redonda com o botão da câmera. Só entrega um arquivo que o servidor aceita. */
export function FotoEditavel({
  src,
  nome,
  rotulo,
  className,
  aoEscolher,
}: {
  src: string
  /** De quem é a foto. */
  nome: string
  /** Ex.: "foto de perfil". */
  rotulo: string
  /** Tamanho da foto. */
  className: string
  aoEscolher: (foto: File) => void
}) {
  const arquivo = useRef<HTMLInputElement>(null)
  const avisar = useAviso()

  function escolher(e: ChangeEvent<HTMLInputElement>) {
    const foto = e.target.files?.[0]
    // Limpar deixa escolher o mesmo arquivo outra vez.
    e.target.value = ''
    if (!foto) return
    const erro = erroDaFoto(foto)
    if (erro) avisar(erro)
    else aoEscolher(foto)
  }

  return (
    <div className='relative rounded-full bg-[#dcebff] p-11'>
      <img
        src={src}
        alt={nome}
        className={cx('rounded-full object-cover', className)}
      />
      <input
        ref={arquivo}
        type='file'
        accept={TIPOS_DE_FOTO.join()}
        aria-label={`Arquivo da ${rotulo}`}
        onChange={escolher}
        className='hidden'
      />
      <button
        type='button'
        aria-label={`Alterar ${rotulo}`}
        onClick={() => arquivo.current?.click()}
        className='border-line text-primary shadow-card absolute right-5 bottom-10 grid size-44 place-items-center rounded-full border bg-white hover:bg-[#eaf3ff]'
      >
        <Camera
          aria-hidden='true'
          className='size-23'
        />
      </button>
    </div>
  )
}
