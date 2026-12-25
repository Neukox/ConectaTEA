import { paraIso } from '~/shared/lib/datas'
import type { Sessao } from '../../domain/sessao'
import { tipos } from './estilos'

export type Coluna = 'data' | 'hora' | 'profissional' | 'tipo' | 'status'
export const colunas: Array<{ id?: Coluna; rotulo: string }> = [
  { rotulo: 'Criança' },
  { id: 'data', rotulo: 'Data' },
  { id: 'hora', rotulo: 'Horário' },
  { id: 'profissional', rotulo: 'Profissional' },
  { id: 'tipo', rotulo: 'Tipo' },
  { id: 'status', rotulo: 'Status' },
]

export const chave: Record<Coluna, (s: Sessao) => string> = {
  data: (s) => paraIso(s.data) + s.hora,
  hora: (s) => s.hora,
  profissional: (s) => s.prof.nome,
  tipo: (s) => tipos[s.tipo].linhas.join(' '),
  status: (s) => s.status,
}

export interface Ordem {
  coluna: Coluna
  crescente: boolean
}
