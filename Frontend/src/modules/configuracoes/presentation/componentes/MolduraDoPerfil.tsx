import { Check, Pencil } from 'lucide-react'
import { useState, type FormEvent, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { TituloCartao } from '~/shared/layout/Pagina'
import { Botao, Cartao, Selo, type Icone } from '~/shared/ui'
import { FotoEditavel } from '~/shared/ui/FotoEditavel'
import { DuoIcon } from '~/shared/ui/icones'

/** Foto, nome e campos, com o botão que alterna entre ler e editar. */
export function MolduraDoPerfil({
  titulo,
  nome,
  foto,
  detalhe,
  selo,
  insignia: Insignia,
  aoSalvar,
  aoTrocarFoto,
  children,
}: {
  titulo: string
  nome: string
  foto: string
  detalhe: string
  selo: string
  insignia: Icone
  aoSalvar: (valor: (campo: string) => string, aoConcluir: () => void) => void
  aoTrocarFoto: (foto: File) => void
  /** Os campos, liberados só durante a edição. */
  children: (editando: boolean) => ReactNode
}) {
  const [editando, setEditando] = useState(false)

  function alternar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!editando) {
      flushSync(() => setEditando(true))
      form.querySelector<HTMLInputElement>('input[name=nome]')?.focus()
      return
    }
    const campos = new FormData(form)
    aoSalvar(
      (campo) => String(campos.get(campo) ?? '').trim(),
      () => setEditando(false),
    )
  }

  return (
    <Cartao className='animate-surgir px-18 pt-15 pb-20 lg:h-325'>
      <form onSubmit={alternar}>
        <TituloCartao
          className='gap-17'
          tituloClassName='fs-19.25'
          selo={
            <Selo
              quadrado
              icone={DuoIcon}
              className='size-48'
              iconeClassName='size-30'
            />
          }
          titulo={titulo}
          acao={
            <Botao
              type='submit'
              variante='suave'
              className='fs-14 rd-11 h-39 w-119 gap-9 border border-[#cfe1fc]'
            >
              {editando ? (
                <Check
                  aria-hidden='true'
                  className='size-18'
                />
              ) : (
                <Pencil
                  aria-hidden='true'
                  className='size-17'
                />
              )}
              {editando ? 'Salvar' : 'Editar perfil'}
            </Botao>
          }
        />
        <div className='mt-6 flex flex-col gap-24 sm:flex-row lg:gap-0'>
          <div className='flex flex-col items-center lg:w-237 lg:shrink-0'>
            <FotoEditavel
              src={foto}
              nome={nome}
              rotulo='foto de perfil'
              className='size-96 lg:size-150'
              aoEscolher={aoTrocarFoto}
            />
            <p className='fs-18.75 text-navy -mt-1 leading-24 font-bold whitespace-nowrap'>
              {nome}
            </p>
            <p className='fs-15.75 leading-20'>{detalhe}</p>
            <p className='fs-13.75 text-purple-strong mt-3 inline-flex h-31 items-center gap-10 rounded-full bg-[#efe4ff] px-18 font-medium whitespace-nowrap'>
              <Insignia
                aria-hidden='true'
                className='size-17'
              />
              {selo}
            </p>
          </div>
          <div className='grid flex-1 content-start gap-x-18 gap-y-14 sm:grid-cols-2 lg:-mt-1 lg:mr-3 lg:ml-19 lg:gap-y-18'>
            {children(editando)}
          </div>
        </div>
      </form>
    </Cartao>
  )
}
