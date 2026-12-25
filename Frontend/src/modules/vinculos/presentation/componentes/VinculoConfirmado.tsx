import { Link as LinkIcone } from 'lucide-react'
import { Botao } from '~/shared/ui'
import { Painel } from '~/shared/ui/Painel'

export function VinculoConfirmado({
  crianca,
  aoFechar,
}: {
  crianca: { nome: string; anos: number; foto: string }
  aoFechar: () => void
}) {
  return (
    <Painel
      titulo='Vínculo confirmado!'
      subtitulo={`${crianca.nome} agora faz parte da sua conta.`}
      aoFechar={aoFechar}
      largura='sm:max-w-460'
      rodape={
        <Botao
          className='fs-17 rd-15 h-54 w-full'
          onClick={aoFechar}
        >
          Ver minhas crianças
        </Botao>
      }
    >
      {/* Os dois retratos se aproximam e o elo se fecha entre eles. */}
      <div
        aria-hidden='true'
        className='flex items-center justify-center py-20'
      >
        <span className='fs-40 animate-da-esquerda shadow-lift grid size-108 place-items-center rounded-full border-5 border-white bg-[#078f93] font-medium text-white'>
          M
        </span>
        <span className='animate-confirmar bg-primary shadow-lift z-1 -mx-14 grid size-54 place-items-center rounded-full text-white [animation-delay:0.6s]'>
          <LinkIcone className='size-27' />
        </span>
        <img
          src={crianca.foto}
          alt=''
          className='animate-da-direita shadow-lift size-108 rounded-full border-5 border-white'
        />
      </div>
    </Painel>
  )
}
