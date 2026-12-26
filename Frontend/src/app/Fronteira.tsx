import { QueryErrorResetBoundary } from '@tanstack/react-query'
import { Component, Suspense, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import {
  FalhaDoServidor,
  versoesDiferentes,
} from '~/shared/application/FalhaDoServidor'
import { Capi } from '~/shared/capi/Capi'
import { rotas } from '~/shared/config/rotas'
import { Botao, BotaoLink } from '~/shared/ui'

interface Props {
  /** Limpa as consultas que falharam antes de tentar de novo. */
  aoTentar: () => void
  /** Endereço atual: sair da tela que falhou também limpa o erro. */
  endereco: string
  children: ReactNode
}

const botao = 'fs-17 rd-15 mt-8 h-54 px-30'

const painelDaArea = (endereco: string) =>
  endereco.startsWith(rotas.prof.dashboard)
    ? rotas.prof.dashboard
    : endereco.startsWith(rotas.resp.dashboard)
      ? rotas.resp.dashboard
      : rotas.home

function Recado({
  titulo,
  texto,
  children,
}: {
  titulo: string
  texto: string
  children: ReactNode
}) {
  return (
    <main
      id='conteudo'
      className='grid min-h-dvh place-content-center justify-items-center gap-14 p-24 text-center'
    >
      <Capi
        gesto='explicar'
        className='w-200'
      />
      <h1 className='fs-30 font-extrabold'>{titulo}</h1>
      <p className='fs-18 max-w-600'>{texto}</p>
      {children}
    </main>
  )
}

/** A pessoa saiu do círculo da criança, ou o endereço não existe: tentar de novo não ajuda. */
const semAcesso = (erro: unknown) =>
  erro instanceof FalhaDoServidor && [403, 404].includes(erro.status)

interface Estado {
  falhou: boolean
  erro?: unknown
}

class LimiteDeErro extends Component<Props, Estado> {
  state: Estado = { falhou: false }

  static getDerivedStateFromError(erro: unknown): Estado {
    return { falhou: true, erro }
  }

  componentDidUpdate(antes: Props) {
    if (this.state.falhou && antes.endereco !== this.props.endereco)
      this.tentar()
  }

  tentar = () => {
    this.props.aoTentar()
    this.setState({ falhou: false })
  }

  render() {
    if (!this.state.falhou) return this.props.children
    const { erro } = this.state
    if (versoesDiferentes(erro))
      return (
        <Recado
          titulo='O ConectaTEA está sendo atualizado'
          texto='O app e o servidor estão em versões diferentes. Espere um instante e tente de novo. Seus dados estão salvos.'
        >
          <Botao
            className={botao}
            onClick={this.tentar}
          >
            Tentar de novo
          </Botao>
        </Recado>
      )
    return semAcesso(erro) ? (
      <Recado
        titulo='Esta página não está disponível para você'
        texto='Ela pode ter mudado de lugar, ou você não faz mais parte do círculo de cuidado da criança.'
      >
        <BotaoLink
          to={painelDaArea(this.props.endereco)}
          className={botao}
        >
          Voltar ao início
        </BotaoLink>
      </Recado>
    ) : (
      <Recado
        titulo='Não conseguimos abrir esta tela'
        texto='Pode ter sido a conexão. Nada do que você salvou foi perdido.'
      >
        <Botao
          className={botao}
          onClick={this.tentar}
        >
          Tentar de novo
        </Botao>
      </Recado>
    )
  }
}

/** Único lugar que trata a espera e a falha das telas. Cada tela só cuida do próprio conteúdo. */
export function Fronteira({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  return (
    <QueryErrorResetBoundary>
      {({ reset }) => (
        <LimiteDeErro
          aoTentar={reset}
          endereco={pathname}
        >
          <Suspense fallback={<Espera />}>{children}</Suspense>
        </LimiteDeErro>
      )}
    </QueryErrorResetBoundary>
  )
}

function Espera() {
  return (
    <div
      role='status'
      className='grid min-h-dvh place-content-center bg-[#f3f9ff]'
    >
      <span
        aria-hidden='true'
        className='border-t-primary size-44 animate-spin rounded-full border-4 border-[#cfe1fb]'
      />
      <span className='sr-only'>Carregando</span>
    </div>
  )
}
