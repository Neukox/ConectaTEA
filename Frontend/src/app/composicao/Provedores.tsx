import {
  MutationCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { useState, type ReactNode } from 'react'
import { ProvedorDeTreino } from '~/modules/treinamento'
import { ProvedorDePortas } from '~/shared/application/ProvedorDePortas'
import { ProvedorDeAvisos } from '~/shared/ui/ProvedorDeAvisos'
import { useAviso } from '~/shared/ui/useAviso'
import { dependenciasDeDemonstracao } from './demonstracao'

const UM_MINUTO = 60_000

const criarCliente = (avisar: (mensagem: string) => void) =>
  new QueryClient({
    defaultOptions: { queries: { staleTime: UM_MINUTO, retry: 1 } },
    mutationCache: new MutationCache({
      onError: () =>
        avisar('Não deu para salvar agora. Confira a conexão e tente de novo.'),
    }),
  })

function Dados({ children }: { children: ReactNode }) {
  const avisar = useAviso()
  const [cliente] = useState(() => criarCliente(avisar))
  const [ligacoes] = useState(dependenciasDeDemonstracao)
  return (
    <QueryClientProvider client={cliente}>
      <ProvedorDePortas ligacoes={ligacoes}>{children}</ProvedorDePortas>
    </QueryClientProvider>
  )
}

/** Tudo o que envolve as telas, de fora para dentro: avisos, dados e treinamento. */
export function Provedores({ children }: { children: ReactNode }) {
  return (
    <ProvedorDeAvisos>
      <Dados>
        <ProvedorDeTreino>{children}</ProvedorDeTreino>
      </Dados>
    </ProvedorDeAvisos>
  )
}
