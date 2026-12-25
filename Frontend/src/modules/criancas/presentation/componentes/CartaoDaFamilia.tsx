import { CalendarDays, ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { fichaDe } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import {
  Avatar,
  BotaoLink,
  Cartao,
  Linhas,
  Selo,
  type Icone,
  type Tom,
} from '~/shared/ui'
import { BarsSolidIcon, DuoIcon } from '~/shared/ui/icones'
import { anosPorExtenso, type CriancaDaFamilia } from '../../domain/crianca'

function Bloco({
  icone,
  tom,
  titulo,
  children,
  className,
}: {
  icone: Icone
  tom: Tom
  titulo: string
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cx(
        'lg:border-line hidden w-full pl-17 lg:flex lg:h-[calc(100%-2.5rem)] lg:border-l',
        className,
      )}
    >
      <Selo
        icone={icone}
        tom={tom}
        className='size-52'
      />
      <div className='ml-16 min-w-0 pt-11'>
        <h3 className='fs-15.75 leading-24 font-semibold whitespace-nowrap'>
          {titulo}
        </h3>
        {children}
      </div>
    </div>
  )
}

/** Quantos profissionais cabem no cartão. */
const NO_CARTAO = 2

/** Uma criança da família, com profissional e atividade recente. */
export function CartaoDaFamilia({
  crianca,
  className,
}: {
  crianca: CriancaDaFamilia
  className?: string
}) {
  const outros = crianca.profissionais.length - NO_CARTAO
  return (
    <Cartao
      aria-label={crianca.nome}
      className={cx(
        'eleva relative flex items-center gap-10 p-12 lg:grid lg:grid-cols-[18.6875rem_18rem_16.375rem_17.8125rem_1fr] lg:gap-0 lg:p-0 lg:pr-18 lg:pl-22',
        className,
      )}
    >
      <div className='flex w-full min-w-0 items-center gap-14 lg:-mt-10 lg:items-start lg:gap-16'>
        <Avatar
          src={crianca.foto}
          className='size-70 lg:size-122'
        />
        <div className='min-w-0 lg:mt-18'>
          <h2 className='fs-19 lg:fs-26.5 leading-25 tracking-[-0.045em] whitespace-nowrap lg:leading-34'>
            {crianca.nome}
          </h2>
          <p className='fs-15.5 lg:fs-20.5 leading-21 lg:leading-31'>
            {anosPorExtenso(crianca.anos)}
            <span className='lg:hidden'> · {crianca.acompanhamento}</span>
          </p>
          <p className='fs-15 text-primary-strong leading-21 font-medium lg:hidden'>
            {crianca.atualizacao
              ? `Novidade em ${crianca.atualizacao}`
              : 'Nenhuma novidade ainda'}
          </p>
        </div>
      </div>
      <Bloco
        icone={BarsSolidIcon}
        tom='teal'
        titulo='Acompanhamento atual'
      >
        <p className='fs-15 leading-25 text-[#5358a8]'>
          {crianca.acompanhamento}
        </p>
        <p className='fs-15 mt-3 leading-21 lg:whitespace-nowrap'>
          <Linhas>{crianca.resumo}</Linhas>
        </p>
      </Bloco>
      <Bloco
        icone={CalendarDays}
        tom='roxo'
        titulo='Última atualização'
        className='[&>div]:ml-20'
      >
        {crianca.atualizacao && (
          <p className='fs-15 leading-25'>{crianca.atualizacao}</p>
        )}
        <p className='fs-14.25 mt-3 leading-20.5 lg:whitespace-nowrap'>
          <Linhas>{crianca.nota}</Linhas>
        </p>
      </Bloco>
      <Bloco
        icone={DuoIcon}
        tom='azul'
        titulo='Profissionais envolvidos'
        className='[&>div]:ml-18'
      >
        <ul className='mt-4 grid gap-5 lg:-ml-3'>
          {crianca.profissionais.slice(0, NO_CARTAO).map(([nome, area]) => (
            <li
              key={nome}
              className='rd-10 h-52.5 border border-[#e6effd] bg-[#eff5ff] pt-6 pl-15 lg:w-178'
            >
              <span className='fs-14.75 text-ink block leading-20 font-medium'>
                {nome}
              </span>
              <span className='fs-14.5 block leading-21'>{area}</span>
            </li>
          ))}
        </ul>
        {outros > 0 && (
          <p className='fs-14.5 leading-21'>
            e mais {outros} {outros === 1 ? 'pessoa' : 'pessoas'}
          </p>
        )}
      </Bloco>
      <BotaoLink
        to={fichaDe('responsavel', crianca.id)}
        variante='contorno'
        aria-label={`Ver detalhes de ${crianca.nome}`}
        className='fs-17 rd-17 group h-44 w-44 shrink-0 gap-14 font-medium after:absolute after:inset-0 max-lg:rounded-full lg:ml-auto lg:h-53 lg:w-165'
      >
        <span className='max-lg:hidden'>Ver detalhes</span>
        <ChevronRight
          aria-hidden='true'
          strokeWidth={2.5}
          className='size-21 transition-transform group-hover:translate-x-3'
        />
      </BotaoLink>
    </Cartao>
  )
}
