import { useComando, useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { Perfil } from '~/shared/domain/perfil'
import type {
  CaixaDeNotificacoes,
  CaixasDeNotificacoes,
} from '../domain/CaixaDeNotificacoes'
import { contarNaoLidas, type Notificacao } from '../domain/notificacao'

export const portaDeNotificacoes = criarPorta<CaixasDeNotificacoes>(
  'CaixasDeNotificacoes',
)

const chaveDe = (perfil: Perfil) => ['notificacoes', perfil]

function useCaixa<N extends Notificacao>(
  perfil: Perfil,
  caixa: CaixaDeNotificacoes<N>,
) {
  const chave = chaveDe(perfil)
  return {
    antigas: caixa.antigas,
    lista: useConsulta(chave, () => caixa.listar()),
    marcarComoLida: useComando(chave, (id: string) => caixa.marcarComoLida(id)),
    marcarTodas: useComando<void, void>(chave, () =>
      caixa.marcarTodasComoLidas(),
    ),
    limparLidas: useComando<void, void>(chave, () => caixa.limparLidas()),
    restaurar: useComando(chave, (lista: N[]) => caixa.restaurar(lista)),
  }
}

export function useNotificacoesDaEquipe() {
  return useCaixa('profissional', usePorta(portaDeNotificacoes).profissional)
}

export function useAvisosDaFamilia() {
  return useCaixa('responsavel', usePorta(portaDeNotificacoes).responsavel)
}

export function useNaoLidas(perfil: Perfil) {
  const caixa: CaixaDeNotificacoes<Notificacao> =
    usePorta(portaDeNotificacoes)[perfil]
  return contarNaoLidas(useConsulta(chaveDe(perfil), () => caixa.listar()))
}
