import {
  MutationCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { useState, type ReactNode } from 'react'
import { ProvedorDeTreino } from '~/modules/treinamento'
import { FalhaDoServidor } from '~/shared/application/FalhaDoServidor'
import { ProvedorDePortas } from '~/shared/application/ProvedorDePortas'
import { ProvedorDeAvisos } from '~/shared/ui/ProvedorDeAvisos'
import { useAviso } from '~/shared/ui/useAviso'
import { dependenciasDeDemonstracao } from './demonstracao'
import { dependencias } from './dependencias'

const UM_MINUTO = 60_000

const criarCliente = (avisarFalha: (mensagem: string) => void) =>
  new QueryClient({
    defaultOptions: { queries: { staleTime: UM_MINUTO, retry: 1 } },
    mutationCache: new MutationCache({
      onError: (erro) =>
        avisarFalha(
          erro instanceof FalhaDoServidor
            ? erro.message
            : 'Não deu para salvar agora. Confira a conexão e tente de novo.',
        ),
    }),
  })

function Dados({
  simulando,
  children,
}: {
  simulando: boolean
  children: ReactNode
}) {
  const avisar = useAviso()
  const [cliente] = useState(() =>
    criarCliente((falha) => avisar(falha, undefined, 'falha')),
  )
  const [ligacoes] = useState(
    simulando ? dependenciasDeDemonstracao : dependencias,
  )
  return (
    <QueryClientProvider client={cliente}>
      <ProvedorDePortas ligacoes={ligacoes}>{children}</ProvedorDePortas>
    </QueryClientProvider>
  )
}

/** Tudo o que envolve as telas, de fora para dentro: avisos, dados e treinamento. */
export function Provedores({
  simulando,
  children,
}: {
  simulando: boolean
  children: ReactNode
}) {
  return (
    <ProvedorDeAvisos>
      <Dados simulando={simulando}>
        <ProvedorDeTreino>{children}</ProvedorDeTreino>
      </Dados>
    </ProvedorDeAvisos>
  )
}
