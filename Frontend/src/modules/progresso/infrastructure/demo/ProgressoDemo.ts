import type { HistoricoMensal, MesAtual } from '../../domain/historico'
import type { RepositorioDeProgresso } from '../../domain/RepositorioDeProgresso'
import { historicoDoLucas, mesDoLucas, resumoDoLucas } from './dados'

const LUCAS = 'lucas-silva'
const semMedicoes = {
  datas: [],
  habilidades: [],
  sessoes: [],
  anotacoes: [],
  geral: [],
}
const semMeses: HistoricoMensal = { ...semMedicoes, passo: 'mes' }
const semDias: MesAtual = { ...semMedicoes, passo: 'dia', avancos: [] }

export class ProgressoDemo implements RepositorioDeProgresso {
  async obterHistorico(crianca: string) {
    return crianca === LUCAS ? historicoDoLucas : semMeses
  }

  async obterMesAtual(crianca: string) {
    return crianca === LUCAS ? mesDoLucas : semDias
  }

  async obterResumo() {
    return resumoDoLucas
  }
}
