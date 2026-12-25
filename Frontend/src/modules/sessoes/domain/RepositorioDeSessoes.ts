import type { NovaSessao, Sessao, SessaoDeHoje } from './sessao'

export interface RepositorioDeSessoes {
  listar(): Promise<Sessao[]>
  listarDeHoje(): Promise<SessaoDeHoje[]>
  agendar(sessao: NovaSessao): Promise<Sessao>
  reagendar(id: number, data: string, hora: string): Promise<void>
  concluir(id: number): Promise<void>
  cancelar(id: number): Promise<void>
  /** Desfaz um cancelamento. */
  restaurar(id: number): Promise<void>
}
