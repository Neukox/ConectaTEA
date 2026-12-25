import { portaDeAcesso } from '~/modules/autenticacao'
import { AcessoHttp } from '~/modules/autenticacao/infrastructure/http/AcessoHttp'
import { ligar, type Ligacao } from '~/shared/application/portas'
import { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { dependenciasDeDemonstracao } from './demonstracao'

/** Módulos que já usam a API. Os outros continuam com os dados de demonstração. */
function dependenciasDaApi(endereco: string): Ligacao[] {
  const api = new ClienteHttp(endereco)
  return [ligar(portaDeAcesso, new AcessoHttp(api))]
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
