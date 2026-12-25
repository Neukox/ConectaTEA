import {
  CalendarDays,
  Clock,
  MessageCircle,
  Pencil,
  Trash2,
  UsersRound,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { fichaDe, rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { emData, paraIso } from '~/shared/lib/datas'
import { Avatar, Botao, BotaoLink, SetaCircular, type Icone } from '~/shared/ui'
import { DocIcon, TargetIcon } from '~/shared/ui/icones'
import { encerrada, type Sessao } from '../../domain/sessao'
import { nomeDoTipo } from './estilos'
import type { Pedido } from './pedido'

function LinhaDetalhe({
  icone: Icon,
  rotulo,
  className,
  children,
}: {
  icone: Icone
  rotulo: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cx('flex min-h-44 items-center', className)}>
      <dt className='fs-15.75 flex w-161 shrink-0 items-center gap-17 text-[#2c348f]'>
        <Icon
          className='text-primary size-27 shrink-0'
          strokeWidth={2}
        />
        {rotulo}
      </dt>
      <dd className='fs-15.75'>{children}</dd>
    </div>
  )
}

/** Conteúdo da sessão, no cartão ao lado da lista ou no painel do celular. */
export function DetalheSessao({
  sessao: atual,
  aoPedir,
}: {
  sessao: Sessao
  aoPedir: (p: Pedido) => void
}) {
  const fim = encerrada(atual)
  return (
    <>
      <Link
        to={fichaDe('profissional', atual.criancaId)}
        className='group linha-interativa rd-16 border-line mt-4 flex h-80 items-center border pr-7 pl-10 lg:mt-14 lg:h-92'
      >
        <Avatar
          src={atual.retrato ?? atual.foto}
          className='size-64'
        />
        <span className='ml-22'>
          <span className='fs-19.75 text-navy block leading-26 font-bold'>
            {atual.crianca}
          </span>
          <span className='fs-16 mt-2 block leading-24'>
            {atual.anos} anos
            {atual.nivel && <>&nbsp; •&nbsp; {atual.nivel}</>}
          </span>
        </span>
        <SetaCircular className='ml-auto size-36' />
      </Link>

      <dl className='mt-7'>
        <LinhaDetalhe
          icone={CalendarDays}
          rotulo='Data'
        >
          {emData(paraIso(atual.data)).toLocaleDateString('pt-BR', {
            dateStyle: 'long',
          })}{' '}
          ({atual.dia})
        </LinhaDetalhe>
        <LinhaDetalhe
          icone={Clock}
          rotulo='Horário'
        >
          {atual.hora} - {atual.fim} ({atual.duracao} minutos)
        </LinhaDetalhe>
        <LinhaDetalhe
          icone={UsersRound}
          rotulo='Profissional'
          className='py-6'
        >
          <span className='flex items-center lg:-ml-4'>
            <Avatar
              src={atual.prof.foto}
              className='size-55'
            />
            <span className='ml-11 leading-22'>
              <span className='fs-16 block font-medium whitespace-nowrap text-[#10106b]'>
                {atual.prof.nome}
              </span>
              <span className='fs-15.25 block'>{atual.prof.area}</span>
            </span>
          </span>
        </LinhaDetalhe>
        <LinhaDetalhe
          icone={MessageCircle}
          rotulo='Tipo de sessão'
        >
          {nomeDoTipo(atual.tipo)}
          {atual.online && ', online'}
        </LinhaDetalhe>
      </dl>
      {atual.objetivos.length > 0 && (
        <>
          <h3 className='fs-15.75 mt-16 flex items-center gap-17 font-normal text-[#2c348f]'>
            <TargetIcon className='size-27 text-[#07a396]' />
            Objetivos da sessão
          </h3>
          <ul className='fs-15.5 mt-3 list-disc pl-66 leading-24 marker:text-[#2c348f]'>
            {atual.objetivos.map((objetivo) => (
              <li
                key={objetivo}
                className='lg:whitespace-nowrap'
              >
                {objetivo}
              </li>
            ))}
          </ul>
        </>
      )}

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
    </>
  )
}
