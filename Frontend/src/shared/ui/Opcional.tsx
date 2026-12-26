import { Component, type ReactNode } from 'react'

/** Uma parte complementar da tela. Se ela falhar, só ela some, e o resto continua funcionando. */
export class Opcional extends Component<
  { children: ReactNode },
  { falhou: boolean }
> {
  state = { falhou: false }

  static getDerivedStateFromError() {
    return { falhou: true }
  }

  render() {
    return this.state.falhou ? null : this.props.children
  }
}
