import {
  useIsMutating,
  useMutation,
  useQuery,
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

/** Leitura que não segura a tela: a pessoa continua digitando enquanto a resposta não chega. */
export function useConsultaSolta<T>(
  chave: QueryKey,
  buscar: () => Promise<T>,
  pronta: boolean,
) {
  const { data, error, isFetching } = useQuery({
    queryKey: chave,
    queryFn: buscar,
    enabled: pronta,
    retry: false,
  })
  return { dado: data, falha: error, buscando: isFetching }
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
    mutationKey: chave,
    mutationFn: ({ entrada }: Pedido<Entrada, Saida>) => executar(entrada),
    onSuccess: async (saida, { aoConcluir }) => {
      await cliente.invalidateQueries({ queryKey: chave })
      aoConcluir?.(saida)
    },
  })
  return (entrada: Entrada, aoConcluir?: (saida: Saida) => void) =>
    mutate({ entrada, aoConcluir })
}

/** Verdadeiro enquanto um comando da `chave` espera a resposta, para não enviar duas vezes. */
export const useOcupado = (chave: QueryKey) =>
  useIsMutating({ mutationKey: chave }) > 0

/** Descarta o que foi lido por quem usava antes. As consultas da tela atual continuam. */
export function useEsquecerConsultas() {
  const cliente = useQueryClient()
  return () => cliente.removeQueries({ type: 'inactive' })
}
