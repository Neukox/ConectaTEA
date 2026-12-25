import { habilidadeDoTema, type Tema } from '~/shared/domain/tema'
import type { Habilidade } from './historico'

const noTexto: Record<Tema, Pick<Habilidade, 'comArtigo' | 'plural'>> = {
  comunicacao: { comArtigo: 'a comunicação' },
  rotina: { comArtigo: 'a autonomia' },
  social: { comArtigo: 'as habilidades sociais', plural: true },
  atencao: { comArtigo: 'a atenção' },
  regulacao: { comArtigo: 'a regulação emocional' },
  motora: { comArtigo: 'a coordenação motora' },
}

export const habilidade = (
  tema: Tema,
  valores: Habilidade['valores'],
): Habilidade => ({ nome: habilidadeDoTema[tema], ...noTexto[tema], valores })
