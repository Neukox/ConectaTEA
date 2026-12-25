/** Criança guardada fora da lista. Nada se perde: a ficha continua aberta para leitura. */
export interface CriancaArquivada {
  id: string
  nome: string
  idade: string
  foto: string
}

/** Guarda e traz de volta. O motivo fica no histórico da criança. */
export interface Arquivo {
  listar(): Promise<CriancaArquivada[]>
  arquivar(id: string, motivo: string): Promise<void>
  reativar(id: string, motivo: string): Promise<void>
}
