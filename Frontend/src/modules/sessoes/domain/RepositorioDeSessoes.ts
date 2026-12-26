import type { NovaSessao, ProximaSessao, Registro, Sessao } from './sessao'

export interface RepositorioDeSessoes {
  listar(): Promise<Sessao[]>
  /** Todas as de uma criança, desde a primeira, sem as canceladas. */
  listarDaCrianca(crianca: string): Promise<Sessao[]>
  /** As primeiras da agenda, para o painel. */
  listarProximas(): Promise<ProximaSessao[]>
  agendar(sessao: NovaSessao): Promise<Pick<Sessao, 'id'>>
  reagendar(id: string, data: string, hora: string): Promise<void>
  concluir(id: string, registro: Registro): Promise<void>
  cancelar(id: string): Promise<void>
  /** A criança não compareceu. */
  marcarFalta(id: string): Promise<void>
  /** Desfaz um cancelamento ou uma falta. */
  restaurar(id: string): Promise<void>
}
