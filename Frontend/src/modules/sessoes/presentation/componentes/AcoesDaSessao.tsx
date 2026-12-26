import { CalendarDays, Pencil, Trash2 } from 'lucide-react'
import { rotas } from '~/shared/config/rotas'
import { Botao, BotaoLink } from '~/shared/ui'
import { DocIcon } from '~/shared/ui/icones'
import { encerrada, type Sessao } from '../../domain/sessao'
import type { Pedido } from './pedido'

/** O que quem atende pode fazer com a sessão. */
export function AcoesDaSessao({
  sessao: atual,
  aoPedir,
}: {
  sessao: Sessao
  aoPedir: (p: Pedido) => void
}) {
  const fim = encerrada(atual)
  return (
    <div className='border-line mt-17 grid gap-9 border-t pt-15'>
      <Botao
        data-treino='registrar-sessao'
        disabled={!atual.podeRegistrar || fim}
        className='fs-17 rd-13 h-54 gap-14'
        onClick={() => aoPedir('registrar')}
      >
        <DocIcon className='size-25' />
        {atual.status === 'Concluída'
          ? 'Sessão registrada'
          : !atual.podeRegistrar && atual.podeEditar && !fim
            ? 'Registre depois do início'
            : 'Registrar sessão'}
      </Botao>
      <BotaoLink
        variante='neutro'
        to={rotas.prof.anotacoes}
        className='fs-16.5 rd-13 h-51 gap-18 bg-[#f5f8ff] font-medium'
      >
        <Pencil
          aria-hidden='true'
          className='text-primary size-24'
        />
        Fazer anotações
      </BotaoLink>
      <div className='mt-2 grid grid-cols-2 gap-11'>
        <Botao
          variante='neutro'
          className='fs-15.75 rd-13 [&_svg]:text-primary h-53 gap-15 font-medium text-[#1f45c9]'
          disabled={!atual.podeEditar || fim}
          onClick={() => aoPedir('reagendar')}
        >
          <CalendarDays
            aria-hidden='true'
            className='size-24'
          />
          Reagendar
        </Botao>
        <Botao
          variante='perigo'
          className='fs-15.25 rd-13 h-53 gap-13 font-medium'
          disabled={!atual.podeEditar || fim}
          onClick={() => aoPedir('cancelar')}
        >
          <Trash2
            aria-hidden='true'
            className='size-24'
          />
          Cancelar
        </Botao>
      </div>
    </div>
  )
}
