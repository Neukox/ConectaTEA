/** Área do desenvolvimento em que uma meta, uma missão ou uma medição se encaixa. */
export type Tema =
  'comunicacao' | 'rotina' | 'social' | 'atencao' | 'regulacao' | 'motora'

/** Nome da habilidade nos gráficos e nas explicações. */
export const habilidadeDoTema: Record<Tema, string> = {
  comunicacao: 'Comunicação',
  rotina: 'Autonomia',
  social: 'Habilidades sociais',
  atencao: 'Atenção e foco',
  regulacao: 'Regulação emocional',
  motora: 'Coordenação motora',
}
