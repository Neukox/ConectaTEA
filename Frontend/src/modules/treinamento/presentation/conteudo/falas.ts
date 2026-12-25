import type { Perfil } from '~/shared/domain/perfil'
import type { Passo } from './roteiros'

export type IdDaCena =
  'ola' | 'simulacao' | 'nome' | 'conexao' | 'perfil' | 'escolha'

/** Apresentação do Capi, cena por cena. O texto é a legenda exata de cada gravação. */
export const apresentacao: Record<
  Perfil,
  Array<{ id: IdDaCena; fala: string }>
> = (() => {
  const montar = (paraVoce: string) => [
    {
      id: 'ola' as const,
      fala: 'Oi, boas-vindas! Eu sou o Capi, e vou te acompanhar no ConectaTEA.',
    },
    {
      id: 'nome' as const,
      fala: 'O meu nome vem de capivara. É um bicho calmo, que se dá bem com todo mundo. Por isso eu moro aqui.',
    },
    {
      id: 'conexao' as const,
      fala: 'No ConectaTEA, a família e os profissionais cuidam juntos da mesma criança. O que um percebe ajuda o outro.',
    },
    { id: 'perfil' as const, fala: paraVoce },
    {
      id: 'escolha' as const,
      fala: 'Posso te mostrar tudo em uma visita guiada. Ou, se preferir, explore por conta própria.',
    },
  ]
  return {
    profissional: montar(
      'Para você, isso significa registrar uma sessão em poucos toques, acompanhar cada meta e mostrar os avanços para a família.',
    ),
    responsavel: montar(
      'Para você, isso significa ver os avanços de perto, entender o que a equipe contou e participar, mesmo de casa.',
    ),
  }
})()

export const despedida: Record<Perfil, string> = {
  profissional:
    'Prontinho! Agora o ConectaTEA é seu. Se quiser rever alguma parte, toque na interrogação, lá no topo. Bom trabalho!',
  responsavel:
    'Prontinho! Agora o ConectaTEA é seu. Se quiser rever alguma parte, toque na interrogação, lá no topo. Conte comigo no caminho!',
}

/** Vem logo depois do "oi" para quem visita sem ter conta. */
const avisoDeSimulacao = {
  id: 'simulacao' as const,
  fala: 'Este é um tour de simulação. As crianças, as famílias e os números que você vai ver são fictícios, não são de pessoas reais. Pode tocar em tudo, porque nada fica guardado.',
}

export const apresentacaoDaSimulacao = Object.fromEntries(
  Object.entries(apresentacao).map(([perfil, [ola, ...resto]]) => [
    perfil,
    [ola!, avisoDeSimulacao, ...resto],
  ]),
) as typeof apresentacao

export const despedidaDaSimulacao =
  'Prontinho! Esta foi a nossa simulação, com dados fictícios. Quando quiser começar de verdade, crie a sua conta. Espero você lá!'

export const licaoConcluida = 'Muito bem! Mais uma lição concluída.'

/** O título fica só na tela; a fala é uma conversa contínua. Mudar o texto pede uma gravação nova. */
export const textoDoPasso = (p: Passo) =>
  p.faca ? `${p.texto} ${p.faca}.` : p.texto
