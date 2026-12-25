import camila from '~/assets/avatar/camila-topo.webp'
import {
  portaDeAnotacoes,
  portaDeAnotacoesCompartilhadas,
  portaDoHistorico,
} from '~/modules/anotacoes'
import {
  AnotacoesCompartilhadasDemo,
  AnotacoesDemo,
} from '~/modules/anotacoes/infrastructure/demo/AnotacoesDemo'
import { portaDeAcesso } from '~/modules/autenticacao'
import { AcessoDemo } from '~/modules/autenticacao/infrastructure/demo/AcessoDemo'
import {
  portaDeCriancas,
  portaDeCriancasDaFamilia,
  portaDoArquivo,
  portaDoCadastro,
} from '~/modules/criancas'
import { ArquivoDemo } from '~/modules/criancas/infrastructure/demo/ArquivoDemo'
import {
  CadastroDemo,
  CriancasDaFamiliaDemo,
  CriancasDemo,
} from '~/modules/criancas/infrastructure/demo/CriancasDemo'
import { portaDaListaDeCriancas } from '~/modules/foco'
import { ListaDemo } from '~/modules/foco/infrastructure/demo/ListaDemo'
import { portaDeMetas } from '~/modules/metas'
import { MetasDemo } from '~/modules/metas/infrastructure/demo/MetasDemo'
import { portaDeMissoes } from '~/modules/missoes'
import { MissoesDemo } from '~/modules/missoes/infrastructure/demo/MissoesDemo'
import { portaDeNotificacoes } from '~/modules/notificacoes'
import { criarCaixasDemo } from '~/modules/notificacoes/infrastructure/demo/CaixaDemo'
import { portaDoPainel } from '~/modules/painel'
import { PainelDemo } from '~/modules/painel/infrastructure/demo/PainelDemo'
import {
  portaDaConta,
  portaDaContaDaFamilia,
  portaDaEscolhaDeAvisos,
} from '~/modules/configuracoes'
import { AvisosDemo } from '~/modules/configuracoes/infrastructure/demo/AvisosDemo'
import { ContaDaFamiliaDemo } from '~/modules/configuracoes/infrastructure/demo/ContaDaFamiliaDemo'
import { ContaDemo } from '~/modules/configuracoes/infrastructure/demo/ContaDemo'
import {
  portaDeLinks,
  portaDePassaporte,
  portaDoLeitorDePassaporte,
} from '~/modules/passaporte'
import { LeitorDemo } from '~/modules/passaporte/infrastructure/demo/LeitorDemo'
import { LinksDemo } from '~/modules/passaporte/infrastructure/demo/LinksDemo'
import { PassaporteDemo } from '~/modules/passaporte/infrastructure/demo/PassaporteDemo'
import { portaDeProgresso } from '~/modules/progresso'
import { ProgressoDemo } from '~/modules/progresso/infrastructure/demo/ProgressoDemo'
import { portaDeSessoes } from '~/modules/sessoes'
import { SessoesDemo } from '~/modules/sessoes/infrastructure/demo/SessoesDemo'
import { portaDaBusca } from '~/modules/busca'
import { BuscaDemo } from '~/modules/busca/infrastructure/demo/BuscaDemo'
import { portaDasConexoes, portaDoDiretorio } from '~/modules/profissionais'
import {
  ConexoesDemo,
  DiretorioDemo,
} from '~/modules/profissionais/infrastructure/demo/ProfissionaisDemo'
import { portaDeCirculos, portaDeVinculos } from '~/modules/vinculos'
import {
  CirculosDemo,
  VinculosDemo,
} from '~/modules/vinculos/infrastructure/demo/VinculosDemo'
import {
  ligar,
  portaDoRelogio,
  type Ligacao,
} from '~/shared/application/portas'
import type { Relogio } from '~/shared/domain/relogio'

/** Dia mostrado como "hoje" em toda a demonstração. */
const relogio: Relogio = { hoje: () => '2025-05-15' }
const profissional = {
  nome: 'Dra. Camila Rocha',
  area: 'Psicóloga',
  foto: camila,
}

/**
 * Liga cada porta a dados fictícios, guardados só enquanto a página está aberta. Para usar a API,
 * basta trocar aqui o adaptador de um módulo: nenhuma tela muda.
 */
export function dependenciasDeDemonstracao(): Ligacao[] {
  const arquivo = new ArquivoDemo()
  const cadastro = new CadastroDemo(relogio)
  const links = new LinksDemo(relogio)
  const passaporte = new PassaporteDemo()
  const fontes = {
    criancas: new CriancasDemo(relogio, cadastro, arquivo),
    criancasDaFamilia: new CriancasDaFamiliaDemo(cadastro, arquivo),
    sessoes: new SessoesDemo(relogio, profissional),
    anotacoes: new AnotacoesDemo(profissional),
    compartilhadas: new AnotacoesCompartilhadasDemo(),
    metas: new MetasDemo(),
    profissionais: new DiretorioDemo(),
  }
  return [
    ligar(portaDoRelogio, relogio),
    ligar(portaDeAcesso, new AcessoDemo()),
    ligar(portaDeAnotacoes, fontes.anotacoes),
    ligar(portaDoHistorico, fontes.anotacoes),
    ligar(portaDeAnotacoesCompartilhadas, fontes.compartilhadas),
    ligar(portaDeCirculos, new CirculosDemo()),
    ligar(portaDeCriancas, fontes.criancas),
    ligar(portaDeCriancasDaFamilia, fontes.criancasDaFamilia),
    ligar(portaDeLinks, links),
    ligar(portaDeMetas, fontes.metas),
    ligar(portaDeMissoes, new MissoesDemo(profissional.nome)),
    ligar(portaDeNotificacoes, criarCaixasDemo()),
    ligar(portaDePassaporte, passaporte),
    ligar(portaDeProgresso, new ProgressoDemo()),
    ligar(portaDeSessoes, fontes.sessoes),
    ligar(portaDeVinculos, new VinculosDemo()),
    ligar(portaDaListaDeCriancas, new ListaDemo()),
    ligar(portaDoArquivo, arquivo),
    ligar(portaDoCadastro, cadastro),
    ligar(portaDoLeitorDePassaporte, new LeitorDemo(links, passaporte)),
    ligar(portaDaBusca, new BuscaDemo(fontes)),
    ligar(portaDoDiretorio, fontes.profissionais),
    ligar(portaDasConexoes, new ConexoesDemo()),
    ligar(portaDaEscolhaDeAvisos, new AvisosDemo()),
    ligar(portaDaContaDaFamilia, new ContaDaFamiliaDemo()),
    ligar(portaDaConta, new ContaDemo()),
    ligar(portaDoPainel, new PainelDemo()),
  ]
}
