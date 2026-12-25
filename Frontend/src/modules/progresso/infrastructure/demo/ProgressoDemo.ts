import type { Historico } from '../../domain/historico'
import type { RepositorioDeProgresso } from '../../domain/RepositorioDeProgresso'
import { historicoDoLucas, resumoDoLucas } from './dados'

const LUCAS = 'lucas-silva'
const semMedicoes: Historico = {
  meses: [],
  habilidades: [],
  sessoes: [],
  anotacoes: [],
  geral: [],
}

export class ProgressoDemo implements RepositorioDeProgresso {
  async obterHistorico(crianca: string) {
    return crianca === LUCAS ? historicoDoLucas : semMedicoes
  }

  async obterResumo() {
    return resumoDoLucas
  }
}
