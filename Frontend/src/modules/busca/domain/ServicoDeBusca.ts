import type { Perfil } from '~/shared/domain/perfil'
import type { Achado } from './achado'

/** Procura em tudo o que a pessoa pode ver, e em nada além disso. */
export interface ServicoDeBusca {
  buscar(texto: string, perfil: Perfil): Promise<Achado[]>
}
