import type { Perfil } from '~/shared/domain/perfil'
import type { Circulo, ConviteCriado, NovoConvite } from './circulo'
import type {
  Aceite,
  Convite,
  PedidoFeito,
  ResultadoDoVinculo,
} from './convite'

/** Entrada no círculo de uma criança com o código do convite. */
export interface ServicoDeVinculos {
  /** Código que já aparece preenchido. Só a demonstração tem um. */
  readonly codigoDeExemplo: string
  conferir(codigo: string): Promise<Convite>
  aceitar(aceite: Aceite): Promise<ResultadoDoVinculo>
  /** Do mais novo ao mais antigo. */
  listarPedidosFeitos(): Promise<PedidoFeito[]>
}

/** Gestão do círculo de cuidado de uma criança. */
export interface RepositorioDeCirculos {
  /** A API reconhece a pessoa pela sessão; a demonstração usa o perfil da área. */
  obter(crianca: string, perfil: Perfil): Promise<Circulo>
  convidar(crianca: string, convite: NovoConvite): Promise<ConviteCriado>
  cancelarConvite(crianca: string, convite: string): Promise<void>
  responderPedido(
    crianca: string,
    pedido: string,
    aprovar: boolean,
  ): Promise<void>
  remover(crianca: string, membro: string): Promise<void>
  passarGestao(crianca: string, membro: string): Promise<void>
  sair(crianca: string): Promise<void>
}
