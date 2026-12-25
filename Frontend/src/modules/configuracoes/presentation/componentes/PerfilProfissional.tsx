import { Camera, Check, Crown, Info, Pencil } from 'lucide-react'
import {
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from 'react'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Botao, Cartao, Seletor, Selo } from '~/shared/ui'
import { DuoIcon } from '~/shared/ui/icones'
import { useAviso } from '~/shared/ui/useAviso'
import { useConta } from '../../application/useConta'
import {
  erroDaFoto,
  nomeDoRegistro,
  PROFISSOES,
  TIPOS_DE_FOTO,
} from '../../domain/conta'

const campoBase =
  'fs-14.75 rd-10 h-39 w-full border border-[#d5dff3] bg-white px-14 text-[#2c357f] read-only:cursor-default'

function Campo({
  id,
  rotulo,
  className,
  children,
}: {
  id: string
  rotulo: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className='fs-14.25 mb-2 block leading-19 text-[#4d5a9f]'
      >
        {rotulo}
      </label>
      {children}
    </div>
  )
}

export function PerfilProfissional() {
  const avisar = useAviso()
  const [editando, setEditando] = useState(false)
  const nome = useRef<HTMLInputElement>(null)
  const arquivo = useRef<HTMLInputElement>(null)
  const { conta, salvar, trocarFoto } = useConta()
  const [profissao, setProfissao] = useState(conta.profissao)
  const profissoes = [...new Set([conta.profissao, ...PROFISSOES])]

  function alternar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!editando) {
      setEditando(true)
      requestAnimationFrame(() => nome.current?.focus())
      return
    }
    const campos = new FormData(e.currentTarget)
    const valor = (campo: string) => String(campos.get(campo) ?? '').trim()
    salvar(
      {
        nome: valor('nome'),
        profissao,
        registro: valor('registro'),
        telefone: valor('telefone'),
      },
      () => {
        avisar('Perfil atualizado.')
        setEditando(false)
      },
    )
  }

  function escolherFoto(e: ChangeEvent<HTMLInputElement>) {
    const foto = e.target.files?.[0]
    // Limpar deixa escolher o mesmo arquivo outra vez.
    e.target.value = ''
    if (!foto) return
    const erro = erroDaFoto(foto)
    if (erro) avisar(erro)
    else trocarFoto(foto, () => avisar('Foto atualizada.'))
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
          titulo='Perfil profissional'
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
            <div className='relative rounded-full bg-[#dcebff] p-11'>
              <img
                src={conta.foto}
                alt={conta.nome}
                className='size-96 rounded-full object-cover lg:size-150'
              />
              <input
                ref={arquivo}
                type='file'
                accept={TIPOS_DE_FOTO.join()}
                aria-label='Foto de perfil'
                onChange={escolherFoto}
                className='hidden'
              />
              <button
                type='button'
                aria-label='Alterar foto de perfil'
                onClick={() => arquivo.current?.click()}
                className='border-line text-primary shadow-card absolute right-5 bottom-10 grid size-44 place-items-center rounded-full border bg-white hover:bg-[#eaf3ff]'
              >
                <Camera
                  aria-hidden='true'
                  className='size-23'
                />
              </button>
            </div>
            <p className='fs-18.75 text-navy -mt-1 leading-24 font-bold whitespace-nowrap'>
              {conta.nome}
            </p>
            <p className='fs-15.75 leading-20'>
              {conta.profissao || 'Profissão não informada'}
            </p>
            <p className='fs-13.75 text-purple-strong mt-3 inline-flex h-31 items-center gap-10 rounded-full bg-[#efe4ff] px-18 font-medium whitespace-nowrap'>
              <Crown
                aria-hidden='true'
                className='size-17'
              />
              Perfil profissional
            </p>
          </div>
          <div className='grid flex-1 content-start gap-x-18 gap-y-14 sm:grid-cols-2 lg:-mt-1 lg:mr-3 lg:ml-19 lg:gap-y-18'>
            <Campo
              id='perfil-nome'
              rotulo='Nome completo'
            >
              <input
                ref={nome}
                id='perfil-nome'
                readOnly={!editando}
                name='nome'
                required
                maxLength={150}
                defaultValue={conta.nome}
                autoComplete='name'
                className={campoBase}
              />
            </Campo>
            <Campo
              id='perfil-profissao'
              rotulo='Profissão'
            >
              <Seletor
                id='perfil-profissao'
                rotulo='Profissão'
                disabled={!editando}
                value={profissao}
                onChange={(e) => setProfissao(e.target.value)}
                className='h-39 w-full'
                selectClassName='fs-14.75 rd-10 !border-[#d5dff3] pl-14 disabled:cursor-default'
              >
                {profissoes.map((p) => (
                  <option
                    key={p}
                    value={p}
                  >
                    {p || 'Não informada'}
                  </option>
                ))}
              </Seletor>
            </Campo>
            <Campo
              id='perfil-registro'
              rotulo={nomeDoRegistro(profissao)}
            >
              <input
                id='perfil-registro'
                name='registro'
                maxLength={80}
                readOnly={!editando}
                defaultValue={conta.registro}
                className={campoBase}
              />
            </Campo>
            <Campo
              id='perfil-telefone'
              rotulo='Telefone'
            >
              <input
                id='perfil-telefone'
                name='telefone'
                type='tel'
                maxLength={20}
                readOnly={!editando}
                defaultValue={conta.telefone}
                autoComplete='tel'
                className={campoBase}
              />
            </Campo>
            <Campo
              id='perfil-email'
              rotulo='E-mail profissional'
              className='sm:col-span-2'
            >
              <span className='relative block'>
                <input
                  id='perfil-email'
                  type='email'
                  readOnly
                  title='O e-mail identifica a sua conta e não muda por aqui.'
                  value={conta.email}
                  autoComplete='email'
                  className={cx(campoBase, 'pr-40')}
                />
                <Info
                  aria-hidden='true'
                  className='text-primary absolute top-9 right-10 size-21'
                />
              </span>
            </Campo>
          </div>
        </div>
      </form>
    </Cartao>
  )
}
