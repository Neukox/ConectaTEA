import { CircleCheck } from 'lucide-react'
import { rotas } from '~/shared/config/rotas'
import { BotaoLink } from '~/shared/ui'

export function ConfirmacaoFeita({
  titulo,
  texto,
}: {
  titulo: string
  texto: string
}) {
  return (
    <div
      role='status'
      className='rd-18 animate-surgir mt-44 border border-[#b9ead9] bg-[#effcf7] p-24'
    >
      <p className='fs-19 text-navy flex items-center gap-14 font-bold'>
        <CircleCheck
          aria-hidden='true'
          className='text-teal-strong size-30'
        />
        {titulo}
      </p>
      <p className='fs-17 mt-10 leading-25'>{texto}</p>
      <BotaoLink
        to={rotas.login}
        className='fs-19 rd-15 mt-18 h-56 w-full'
      >
        Entrar na conta
      </BotaoLink>
    </div>
  )
}
