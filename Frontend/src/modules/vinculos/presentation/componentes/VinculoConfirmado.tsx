import { Clock, Link as LinkIcone } from 'lucide-react'
import { Botao } from '~/shared/ui'
import { Painel } from '~/shared/ui/Painel'
import type { ResultadoDoVinculo } from '../../domain/convite'

export function VinculoConfirmado({
  crianca,
  usuario,
  resultado,
  aoFechar,
}: {
  crianca: { nome: string; foto: string }
  usuario: { nome: string; foto?: string }
  resultado: ResultadoDoVinculo
  aoFechar: () => void
}) {
  const aguardando = resultado === 'aguardando'
  const Elo = aguardando ? Clock : LinkIcone
  return (
    <Painel
      titulo={aguardando ? 'Pedido enviado!' : 'Vínculo confirmado!'}
      subtitulo={
        aguardando
          ? `Falta só o responsável principal aprovar. Depois disso, ${crianca.nome} aparece na sua conta.`
          : `${crianca.nome} agora faz parte da sua conta.`
      }
      aoFechar={aoFechar}
      largura='sm:max-w-460'
      rodape={
        <Botao
          className='fs-17 rd-15 h-54 w-full'
          onClick={aoFechar}
        >
          {aguardando ? 'Entendi' : 'Ver minhas crianças'}
        </Botao>
      }
    >
      {/* Os dois retratos se aproximam e o elo se fecha entre eles. */}
      <div
        aria-hidden='true'
        className='flex items-center justify-center py-20'
      >
        {usuario.foto ? (
          <img
            src={usuario.foto}
            alt=''
            className='animate-da-esquerda shadow-lift size-108 rounded-full border-5 border-white object-cover'
          />
        ) : (
          <span className='fs-40 animate-da-esquerda shadow-lift grid size-108 place-items-center rounded-full border-5 border-white bg-[#078f93] font-medium text-white'>
            {usuario.nome.trim()[0]?.toUpperCase()}
          </span>
        )}
        <span className='animate-confirmar bg-primary shadow-lift z-1 -mx-14 grid size-54 place-items-center rounded-full text-white [animation-delay:0.6s]'>
          <Elo className='size-27' />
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
