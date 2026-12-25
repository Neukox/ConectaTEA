import {
  portaDeAnotacoes,
  portaDeAnotacoesCompartilhadas,
  portaDoHistorico,
} from '~/modules/anotacoes'
import {
  AnotacoesCompartilhadasHttp,
  AnotacoesHttp,
} from '~/modules/anotacoes/infrastructure/http/AnotacoesHttp'
import { portaDeNotificacoes } from '~/modules/notificacoes'
import { criarCaixasHttp } from '~/modules/notificacoes/infrastructure/http/CaixasHttp'
import {
  portaDaConta,
  portaDaContaDaFamilia,
  portaDaEscolhaDeAvisos,
} from '~/modules/configuracoes'
import { AvisosHttp } from '~/modules/configuracoes/infrastructure/http/AvisosHttp'
import { ContaDaFamiliaHttp } from '~/modules/configuracoes/infrastructure/http/ContaDaFamiliaHttp'
import { ContaHttp } from '~/modules/configuracoes/infrastructure/http/ContaHttp'
import { portaDoPainel } from '~/modules/painel'
import { PainelHttp } from '~/modules/painel/infrastructure/http/PainelHttp'
import {
  portaDeLinks,
  portaDePassaporte,
  portaDoLeitorDePassaporte,
} from '~/modules/passaporte'
import {
  LeitorHttp,
  LinksHttp,
  PassaporteHttp,
} from '~/modules/passaporte/infrastructure/http/PassaporteHttp'
import { portaDeSessoes } from '~/modules/sessoes'
import { SessoesHttp } from '~/modules/sessoes/infrastructure/http/SessoesHttp'
import { portaDeAcesso } from '~/modules/autenticacao'
import { AcessoHttp } from '~/modules/autenticacao/infrastructure/http/AcessoHttp'
import {
  portaDeCriancas,
  portaDeCriancasDaFamilia,
  portaDoArquivo,
  portaDoCadastro,
} from '~/modules/criancas'
import {
  ArquivoHttp,
  CadastroHttp,
  CriancasDaFamiliaHttp,
  CriancasHttp,
} from '~/modules/criancas/infrastructure/http/CriancasHttp'
import { portaDaListaDeCriancas } from '~/modules/foco'
import { ListaHttp } from '~/modules/foco/infrastructure/http/ListaHttp'
import { portaDeMetas } from '~/modules/metas'
import { MetasHttp } from '~/modules/metas/infrastructure/http/MetasHttp'
import { portaDeMissoes } from '~/modules/missoes'
import { MissoesHttp } from '~/modules/missoes/infrastructure/http/MissoesHttp'
import { portaDeProgresso } from '~/modules/progresso'
import { ProgressoHttp } from '~/modules/progresso/infrastructure/http/ProgressoHttp'
import { portaDaBusca } from '~/modules/busca'
import { BuscaHttp } from '~/modules/busca/infrastructure/http/BuscaHttp'
import { portaDasConexoes, portaDoDiretorio } from '~/modules/profissionais'
import {
  ConexoesHttp,
  DiretorioHttp,
} from '~/modules/profissionais/infrastructure/http/ProfissionaisHttp'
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
import { rotas } from '~/shared/config/rotas'
import type { Relogio } from '~/shared/domain/relogio'
import { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { diaEHora } from '~/shared/lib/datas'
import { dependenciasDeDemonstracao } from './demonstracao'

const enderecoDoPassaporte = (codigo: string) =>
  `${window.location.origin}${rotas.passaporte}/${codigo}`

const relogio: Relogio = { hoje: () => diaEHora(new Date().toISOString()).dia }

/** Todos os módulos conversam com a mesma API. */
function dependenciasDaApi(endereco: string): Ligacao[] {
  const api = new ClienteHttp(endereco)
  const anotacoes = new AnotacoesHttp(api, relogio)
  return [
    ligar(portaDoRelogio, relogio),
    ligar(portaDeAcesso, new AcessoHttp(api)),
    ligar(portaDeAnotacoes, anotacoes),
    ligar(portaDoHistorico, anotacoes),
    ligar(
      portaDeAnotacoesCompartilhadas,
      new AnotacoesCompartilhadasHttp(api, relogio),
    ),
    ligar(portaDeCirculos, new CirculosHttp(api)),
    ligar(portaDeCriancas, new CriancasHttp(api, relogio)),
    ligar(portaDeCriancasDaFamilia, new CriancasDaFamiliaHttp(api, relogio)),
    ligar(portaDaListaDeCriancas, new ListaHttp(api, relogio)),
    ligar(portaDeMetas, new MetasHttp(api, relogio)),
    ligar(portaDeMissoes, new MissoesHttp(api)),
    ligar(portaDeLinks, new LinksHttp(api, enderecoDoPassaporte)),
    ligar(portaDeNotificacoes, criarCaixasHttp(api, relogio)),
    ligar(portaDePassaporte, new PassaporteHttp(api)),
    ligar(portaDeProgresso, new ProgressoHttp(api)),
    ligar(portaDeVinculos, new VinculosHttp(api)),
    ligar(portaDeSessoes, new SessoesHttp(api, relogio)),
    ligar(portaDoLeitorDePassaporte, new LeitorHttp(api)),
    ligar(portaDaBusca, new BuscaHttp(api, relogio)),
    ligar(portaDoDiretorio, new DiretorioHttp(api)),
    ligar(portaDasConexoes, new ConexoesHttp(api)),
    ligar(portaDaEscolhaDeAvisos, new AvisosHttp(api)),
    ligar(portaDaContaDaFamilia, new ContaDaFamiliaHttp(api)),
    ligar(portaDaConta, new ContaHttp(api)),
    ligar(portaDoPainel, new PainelHttp(api, relogio)),
    ligar(portaDoArquivo, new ArquivoHttp(api, relogio)),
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
