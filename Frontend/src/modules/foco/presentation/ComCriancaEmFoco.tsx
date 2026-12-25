import { Fragment, type ReactNode } from 'react'
import { rotas } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiProfissional, CapiResponsavel } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { BotaoLink, Cartao, EstadoVazio } from '~/shared/ui'
import { useCriancaEmFoco } from '../application/useCriancaEmFoco'
import type { CriancaEmFoco } from '../domain/crianca'

const convite: Record<Perfil, { para: string; botao: string }> = {
  profissional: { para: rotas.prof.criancas, botao: 'Cadastrar uma criança' },
  responsavel: { para: rotas.resp.vincular, botao: 'Vincular uma criança' },
}

/** Abre a página para a criança em foco ou explica por que ela ainda está vazia. */
export function ComCriancaEmFoco({
  perfil,
  titulo,
  extra,
  children,
}: {
  perfil: Perfil
  titulo: string
  /** O que continua útil mesmo sem nenhuma criança. */
  extra?: ReactNode
  children: (crianca: CriancaEmFoco) => ReactNode
}) {
  const { crianca } = useCriancaEmFoco()
  // A chave recomeça filtros e janelas quando a criança muda.
  if (crianca) return <Fragment key={crianca.id}>{children(crianca)}</Fragment>
  const { para, botao } = convite[perfil]
  const Capi = perfil === 'profissional' ? CapiProfissional : CapiResponsavel
  return (
    <AppShell
      perfil={perfil}
      capi={
        <Capi linhas={['Comece por uma', 'criança. O resto', 'vem depois!']} />
      }
    >
      <div className='lg:pr-32 lg:pl-23'>
        <CabecalhoPagina
          titulo={titulo}
          subtitulo='Esta página começa quando há uma criança na sua conta.'
          className='lg:pb-24'
        />
        <Cartao className='animate-surgir px-20 pb-32 text-center'>
          <EstadoVazio>Você ainda não acompanha nenhuma criança.</EstadoVazio>
          <BotaoLink
            to={para}
            className='fs-17 rd-15 mx-auto h-54 px-26'
          >
            {botao}
          </BotaoLink>
        </Cartao>
        {extra}
      </div>
    </AppShell>
  )
}
