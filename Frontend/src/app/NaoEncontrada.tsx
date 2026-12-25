import { Capi } from '~/shared/capi/Capi'
import { rotas } from '~/shared/config/rotas'
import { LinkPular } from '~/shared/layout/LinkPular'
import { useTitulo } from '~/shared/lib/useTitulo'
import { BotaoLink } from '~/shared/ui'

export function NaoEncontrada() {
  useTitulo('Página não encontrada')
  return (
    <>
      <LinkPular />
      <main
        id='conteudo'
        tabIndex={-1}
        className='grid min-h-dvh place-content-center justify-items-center gap-14 p-24 text-center outline-none'
      >
        <Capi
          gesto='explicar'
          className='w-220'
        />
        <h1 className='fs-34 font-extrabold'>Não encontramos esta página</h1>
        <p className='fs-18.5'>
          O endereço pode ter mudado. O Capi leva você de volta.
        </p>
        <BotaoLink
          to={rotas.home}
          className='fs-18 rd-16 mt-8 h-56 px-30'
        >
          Voltar ao início
        </BotaoLink>
      </main>
    </>
  )
}
