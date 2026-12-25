import lucas from '~/assets/avatar/lucas-vinculo.webp'
import type { Convite } from '../../domain/convite'
import type { ServicoDeVinculos } from '../../domain/ServicoDeVinculos'

const convite: Convite = {
  codigo: 'CTEA-7F3K-9D2M',
  crianca: { nome: 'Lucas Silva', anos: 8, foto: lucas },
  profissional: {
    nome: 'Dra. Camila Rocha',
    area: 'Psicologia',
    registro: 'CRP 06/123456',
  },
}

export class VinculosDemo implements ServicoDeVinculos {
  async obterConvite() {
    return convite
  }

  async vincular() {}
}
