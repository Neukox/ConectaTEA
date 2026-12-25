import {
  useMutation,
  useQueryClient,
  useSuspenseQuery,
  type QueryKey,
} from '@tanstack/react-query'

/**
 * Leitura de dados. O componente recebe o valor pronto: a espera e a falha são tratadas uma única
 * vez, em `app/Fronteira`.
 */
export function useConsulta<T>(chave: QueryKey, buscar: () => Promise<T>): T {
  return useSuspenseQuery({ queryKey: chave, queryFn: buscar }).data
}

interface Pedido<Entrada, Saida> {
  entrada: Entrada
  aoConcluir?: (saida: Saida) => void
}

/**
 * Mudança de dados. Ao terminar, atualiza as consultas da `chave` e só então chama `aoConcluir`.
 * Uma falha avisa a pessoa em `app/composicao/cliente` e `aoConcluir` não é chamado.
 */
export function useComando<Entrada, Saida>(
  chave: QueryKey,
  executar: (entrada: Entrada) => Promise<Saida>,
) {
  const cliente = useQueryClient()
  const { mutate } = useMutation({
    mutationFn: ({ entrada }: Pedido<Entrada, Saida>) => executar(entrada),
    onSuccess: async (saida, { aoConcluir }) => {
      await cliente.invalidateQueries({ queryKey: chave })
      aoConcluir?.(saida)
    },
  })
  return (entrada: Entrada, aoConcluir?: (saida: Saida) => void) =>
    mutate({ entrada, aoConcluir })
}
