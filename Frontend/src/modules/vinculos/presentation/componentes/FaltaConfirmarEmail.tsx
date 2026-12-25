import { ArrowUpRight, RotateCw } from 'lucide-react'
import { rotas } from '~/shared/config/rotas'
import { Botao, BotaoLink } from '~/shared/ui'

/** O pedido do link abre em outra aba para o código do convite continuar na tela. */
export function FaltaConfirmarEmail({
  conferindo,
  aoConferirDeNovo,
}: {
  conferindo: boolean
  aoConferirDeNovo: () => void
}) {
  return (
    <div className='rd-14 animate-surgir mt-8 grid gap-12 bg-[#fff7e6] px-16 py-14 lg:mr-10'>
      <p className='fs-15.5 leading-22'>
        Abra o link que enviamos para o seu e-mail quando você criou a conta.
        Depois, volte aqui e confira de novo.
      </p>
      <div className='flex flex-wrap gap-10'>
        <Botao
          className='fs-15.5 rd-12 h-44 gap-8 px-18'
          disabled={conferindo}
          onClick={aoConferirDeNovo}
        >
          <RotateCw
            aria-hidden='true'
            className='size-18'
          />
          Já confirmei
        </Botao>
        <BotaoLink
          to={rotas.confirmarEmail}
          target='_blank'
          variante='contorno'
          className='fs-15.5 rd-12 h-44 gap-8 px-18'
        >
          Pedir um novo link
          <ArrowUpRight
            aria-hidden='true'
            className='size-18'
          />
        </BotaoLink>
      </div>
    </div>
  )
}
