import {
  useIsMutating,
  useMutation,
  useQuery,
  useQueryClient,
  useSuspenseQuery,
  type QueryKey,
} from '@tanstack/react-query'
import { useState } from 'react'

/**
 * Leitura de dados. O componente recebe o valor pronto: a espera e a falha são tratadas uma única
 * vez, em `app/Fronteira`.
 *
 * Com `aCadaSegundos`, a leitura se repete enquanto a tela está visível.
 */
export function useConsulta<T>(
  chave: QueryKey,
  buscar: () => Promise<T>,
  { aCadaSegundos }: { aCadaSegundos?: number } = {},
): T {
  return useSuspenseQuery({
    queryKey: chave,
    queryFn: buscar,
    refetchInterval: aCadaSegundos ? aCadaSegundos * 1000 : false,
  }).data
}

/** Leitura que não segura a tela: a pessoa continua digitando enquanto a resposta não chega. */
export function useConsultaSolta<T>(
  chave: QueryKey,
  buscar: () => Promise<T>,
  pronta: boolean,
) {
  const { data, error, isFetching, refetch } = useQuery({
    queryKey: chave,
    queryFn: buscar,
    enabled: pronta,
    retry: false,
  })
  // A nova tentativa apaga o erro da consulta; sem isto, o recado some e volta na tela.
  const [falhaAnterior, setFalhaAnterior] = useState<Error | null>(null)
  return {
    dado: data,
    falha: error ?? falhaAnterior,
    buscando: isFetching,
    tentarDeNovo: () => {
      setFalhaAnterior(error)
      void refetch().finally(() => setFalhaAnterior(null))
    },
  }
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
      // A mudança pode aparecer em outros módulos, como um número do painel: eles releem ao abrir.
      await cliente.invalidateQueries({ refetchType: 'none' })
      await cliente.invalidateQueries({ queryKey: chave })
      aoConcluir?.(saida)
    },
    // Uma parte da mudança pode ter dado certo antes da falha.
    onError: () => cliente.invalidateQueries({ queryKey: chave }),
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
