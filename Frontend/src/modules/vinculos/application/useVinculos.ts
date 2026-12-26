import {
  useComando,
  useConsulta,
  useConsultaSolta,
  useOcupado,
} from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { Perfil } from '~/shared/domain/perfil'
import type { NovoConvite } from '../domain/circulo'
import { codigoValido, type Aceite } from '../domain/convite'
import type {
  RepositorioDeCirculos,
  ServicoDeVinculos,
} from '../domain/ServicoDeVinculos'

export const portaDeVinculos =
  criarPorta<ServicoDeVinculos>('ServicoDeVinculos')
export const portaDeCirculos = criarPorta<RepositorioDeCirculos>(
  'RepositorioDeCirculos',
)

/** O vínculo muda a lista e a ficha das crianças, que ficam sob a mesma chave. */
const CRIANCAS = ['criancas']

export const useCodigoDeExemplo = () =>
  usePorta(portaDeVinculos).codigoDeExemplo

/** Confere o convite assim que o código fica completo. */
export function useConvite(codigo: string) {
  const servico = usePorta(portaDeVinculos)
  return useConsultaSolta(
    ['convite', codigo],
    () => servico.conferir(codigo),
    codigoValido(codigo),
  )
}

export function useAceitarConvite() {
  const servico = usePorta(portaDeVinculos)
  return {
    ocupado: useOcupado(CRIANCAS),
    aceitar: useComando(CRIANCAS, (aceite: Aceite) => servico.aceitar(aceite)),
  }
}

/** Solta: se os pedidos não abrirem, ainda dá para usar um código. */
export function usePedidosFeitos() {
  const servico = usePorta(portaDeVinculos)
  return useConsultaSolta(
    [...CRIANCAS, 'pedidos-feitos'],
    () => servico.listarPedidosFeitos(),
    true,
  )
}

export function useCirculo(crianca: string, perfil: Perfil) {
  const circulos = usePorta(portaDeCirculos)
  return useConsulta([...CRIANCAS, 'circulo', crianca, perfil], () =>
    circulos.obter(crianca, perfil),
  )
}

export function useMudarCirculo(crianca: string) {
  const circulos = usePorta(portaDeCirculos)
  return {
    ocupado: useOcupado(CRIANCAS),
    convidar: useComando(CRIANCAS, (convite: NovoConvite) =>
      circulos.convidar(crianca, convite),
    ),
    cancelarConvite: useComando(CRIANCAS, (convite: string) =>
      circulos.cancelarConvite(crianca, convite),
    ),
    responderPedido: useComando(
      CRIANCAS,
      ({ pedido, aprovar }: { pedido: string; aprovar: boolean }) =>
        circulos.responderPedido(crianca, pedido, aprovar),
    ),
    remover: useComando(CRIANCAS, (membro: string) =>
      circulos.remover(crianca, membro),
    ),
    passarGestao: useComando(CRIANCAS, (membro: string) =>
      circulos.passarGestao(crianca, membro),
    ),
    sair: useComando<void, void>(CRIANCAS, () => circulos.sair(crianca)),
  }
}
