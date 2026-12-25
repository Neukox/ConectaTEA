import { UserPlus } from 'lucide-react'
import type { Perfil } from '~/shared/domain/perfil'
import { Botao, Selo } from '~/shared/ui'
import { useCirculo } from '../../application/useVinculos'

/** Lembrete para o responsável principal. Sem pedidos, não ocupa espaço. */
export function PedidosDeEntrada({
  crianca,
  perfil,
  aoAbrir,
}: {
  crianca: string
  perfil: Perfil
  aoAbrir: () => void
}) {
  const quantos = useCirculo(crianca, perfil).pedidos.length
  if (!quantos) return null
  return (
    <div className='rd-18 animate-surgir mb-12 flex flex-wrap items-center gap-14 border border-[#ffe2a8] bg-[#fff9ec] px-16 py-12'>
      <Selo
        tom='ambar'
        icone={UserPlus}
        className='size-42'
      />
      <p className='fs-16.5 text-navy min-w-0 flex-1 leading-22 font-medium'>
        {quantos === 1
          ? 'Uma pessoa pediu para entrar no círculo de cuidado.'
          : `${quantos} pessoas pediram para entrar no círculo de cuidado.`}
      </p>
      <Botao
        className='fs-16 rd-13 h-46 px-20'
        onClick={aoAbrir}
      >
        Responder
      </Botao>
    </div>
  )
}
