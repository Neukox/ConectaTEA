import type { RepositorioDeProgresso } from '../../domain/RepositorioDeProgresso'
import { historicoDoLucas, resumoDoLucas } from './dados'

export class ProgressoDemo implements RepositorioDeProgresso {
  async obterHistorico() {
    return historicoDoLucas
  }

  async obterResumo() {
    return resumoDoLucas
  }
}
