import type { StatusMeta } from '../../domain/meta'

export const filtros: Array<{
  rotulo: string
  status?: StatusMeta
  largura: string
}> = [
  { rotulo: 'Todas', largura: 'lg:w-133' },
  { rotulo: 'Em andamento', status: 'Em andamento', largura: 'lg:w-181' },
  { rotulo: 'Concluídas', status: 'Concluída', largura: 'lg:w-157' },
  { rotulo: 'Pausadas', status: 'Pausada', largura: 'lg:w-147' },
]
