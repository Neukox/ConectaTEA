import { QueryErrorResetBoundary } from '@tanstack/react-query'
import { Component, Suspense, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { Capi } from '~/shared/capi/Capi'
import { Botao } from '~/shared/ui'

interface Props {
  /** Limpa as consultas que falharam antes de tentar de novo. */
  aoTentar: () => void
  /** Endereço atual: sair da tela que falhou também limpa o erro. */
  endereco: string
  children: ReactNode
}

class LimiteDeErro extends Component<Props, { falhou: boolean }> {
  state = { falhou: false }

  static getDerivedStateFromError() {
    return { falhou: true }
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
    return (
      <main
        id='conteudo'
        className='grid min-h-dvh place-content-center justify-items-center gap-14 p-24 text-center'
      >
        <Capi
          gesto='explicar'
          className='w-200'
        />
        <h1 className='fs-30 font-extrabold'>
          Não conseguimos abrir esta tela
        </h1>
        <p className='fs-18'>
          Pode ter sido a conexão. Nada do que você salvou foi perdido.
        </p>
        <Botao
          className='fs-17 rd-15 mt-8 h-54 px-30'
          onClick={this.tentar}
        >
          Tentar de novo
        </Botao>
      </main>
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
