import { portaDeAcesso } from '~/modules/autenticacao'
import { AcessoHttp } from '~/modules/autenticacao/infrastructure/http/AcessoHttp'
import {
  portaDeCriancas,
  portaDeCriancasDaFamilia,
  portaDoCadastro,
} from '~/modules/criancas'
import {
  CadastroHttp,
  CriancasDaFamiliaHttp,
  CriancasHttp,
} from '~/modules/criancas/infrastructure/http/CriancasHttp'
import { portaDeCirculos, portaDeVinculos } from '~/modules/vinculos'
import {
  CirculosHttp,
  VinculosHttp,
} from '~/modules/vinculos/infrastructure/http/VinculosHttp'
import {
  ligar,
  portaDoRelogio,
  type Ligacao,
} from '~/shared/application/portas'
import type { Relogio } from '~/shared/domain/relogio'
import { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { diaEHora } from '~/shared/lib/datas'
import { dependenciasDeDemonstracao } from './demonstracao'

const relogio: Relogio = { hoje: () => diaEHora(new Date().toISOString()).dia }

/** Módulos que já usam a API. Os outros continuam com os dados de demonstração. */
function dependenciasDaApi(endereco: string): Ligacao[] {
  const api = new ClienteHttp(endereco)
  return [
    ligar(portaDoRelogio, relogio),
    ligar(portaDeAcesso, new AcessoHttp(api)),
    ligar(portaDeCirculos, new CirculosHttp(api)),
    ligar(portaDeCriancas, new CriancasHttp(api, relogio)),
    ligar(portaDeCriancasDaFamilia, new CriancasDaFamiliaHttp(api, relogio)),
    ligar(portaDeVinculos, new VinculosHttp(api)),
    ligar(portaDoCadastro, new CadastroHttp(api)),
  ]
}

/** A prévia e os testes nunca dependem de um servidor, mesmo com um `.env` na pasta. */
const enderecoDaApi = ['previa', 'test'].includes(import.meta.env.MODE)
  ? undefined
  : (import.meta.env.VITE_API_URL as string | undefined)

/** Sem o endereço da API, o app inteiro roda como demonstração. */
export const dependencias = (): Ligacao[] => [
  ...dependenciasDeDemonstracao(),
  ...(enderecoDaApi ? dependenciasDaApi(enderecoDaApi) : []),
]
