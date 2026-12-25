import camila from '~/assets/avatar/camila-topo.webp'
import {
  portaDeAnotacoes,
  portaDeAnotacoesCompartilhadas,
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
  portaDoCadastro,
} from '~/modules/criancas'
import {
  CadastroDemo,
  CriancasDaFamiliaDemo,
  CriancasDemo,
} from '~/modules/criancas/infrastructure/demo/CriancasDemo'
import { portaDeMetas } from '~/modules/metas'
import { MetasDemo } from '~/modules/metas/infrastructure/demo/MetasDemo'
import { portaDeMissoes } from '~/modules/missoes'
import { MissoesDemo } from '~/modules/missoes/infrastructure/demo/MissoesDemo'
import { portaDeNotificacoes } from '~/modules/notificacoes'
import { criarCaixasDemo } from '~/modules/notificacoes/infrastructure/demo/CaixaDemo'
import { portaDoPainel } from '~/modules/painel'
import { PainelDemo } from '~/modules/painel/infrastructure/demo/PainelDemo'
import { portaDeLinks, portaDePassaporte } from '~/modules/passaporte'
import { LinksDemo } from '~/modules/passaporte/infrastructure/demo/LinksDemo'
import { PassaporteDemo } from '~/modules/passaporte/infrastructure/demo/PassaporteDemo'
import { portaDeProgresso } from '~/modules/progresso'
import { ProgressoDemo } from '~/modules/progresso/infrastructure/demo/ProgressoDemo'
import { portaDeSessoes } from '~/modules/sessoes'
import { SessoesDemo } from '~/modules/sessoes/infrastructure/demo/SessoesDemo'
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
  const cadastro = new CadastroDemo(relogio)
  return [
    ligar(portaDoRelogio, relogio),
    ligar(portaDeAcesso, new AcessoDemo()),
    ligar(portaDeAnotacoes, new AnotacoesDemo(profissional)),
    ligar(portaDeAnotacoesCompartilhadas, new AnotacoesCompartilhadasDemo()),
    ligar(portaDeCirculos, new CirculosDemo()),
    ligar(portaDeCriancas, new CriancasDemo(relogio, cadastro)),
    ligar(portaDeCriancasDaFamilia, new CriancasDaFamiliaDemo(cadastro)),
    ligar(portaDeLinks, new LinksDemo(relogio)),
    ligar(portaDeMetas, new MetasDemo()),
    ligar(portaDeMissoes, new MissoesDemo(profissional.nome)),
    ligar(portaDeNotificacoes, criarCaixasDemo()),
    ligar(portaDePassaporte, new PassaporteDemo()),
    ligar(portaDeProgresso, new ProgressoDemo()),
    ligar(portaDeSessoes, new SessoesDemo(relogio, profissional)),
    ligar(portaDeVinculos, new VinculosDemo()),
    ligar(portaDoCadastro, cadastro),
    ligar(portaDoPainel, new PainelDemo()),
  ]
}
