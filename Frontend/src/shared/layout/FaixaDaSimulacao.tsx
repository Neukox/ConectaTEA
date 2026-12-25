import { FlaskConical } from 'lucide-react'
import { useSimulacao } from '~/shared/application/simulacao'
import { rotas } from '~/shared/config/rotas'

const acao = 'fs-14 h-32 shrink-0 rounded-full px-14 font-semibold'

/** Sempre à vista na simulação, para ninguém confundir os dados com os de uma pessoa real. */
export function FaixaDaSimulacao() {
  const { ativa, sair } = useSimulacao()
  if (!ativa) return null
  return (
    <div
      role='region'
      aria-label='Aviso de simulação'
      className='sticky top-0 z-20 flex h-(--faixa) items-center justify-center gap-8 bg-[#10106b] px-12 text-white sm:gap-14'
    >
      <FlaskConical
        aria-hidden='true'
        className='size-18 shrink-0 text-[#8be8da]'
      />
      <p className='fs-14 sm:fs-15 min-w-0 leading-17 max-sm:mr-auto'>
        <strong className='font-semibold'>Simulação</strong>
        <span className='max-sm:hidden'>
          : as pessoas e os números desta visita são fictícios.
        </span>
        <span className='sm:hidden'>: dados fictícios</span>
      </p>
      <button
        type='button'
        onClick={() => sair(rotas.registro)}
        className={`${acao} bg-[#8be8da] text-[#10106b] hover:bg-white`}
      >
        Criar conta
      </button>
      <button
        type='button'
        onClick={() => sair(rotas.home)}
        className={`${acao} -ml-4 hover:bg-white/15 sm:-ml-8`}
      >
        Sair
      </button>
    </div>
  )
}
