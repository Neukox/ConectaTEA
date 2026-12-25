import { useEffect, useSyncExternalStore } from 'react'
import { useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import { gravar, ler } from '~/shared/lib/guardar'
import { escolher } from '../domain/crianca'
import type { ListaDeCriancas } from '../domain/ListaDeCriancas'

export const portaDaListaDeCriancas =
  criarPorta<ListaDeCriancas>('ListaDeCriancas')

const CHAVE = 'conectatea-crianca'
const ouvintes = new Set<() => void>()

/** Guarda a escolha neste navegador, para a pessoa voltar à mesma criança. */
export function focar(id: string) {
  gravar(CHAVE, id)
  ouvintes.forEach((avisar) => avisar())
}

/** A ficha aberta passa a ser a criança das outras telas. */
export function useFocar(id: string) {
  useEffect(() => focar(id), [id])
}

function ouvir(ouvinte: () => void) {
  ouvintes.add(ouvinte)
  return () => ouvintes.delete(ouvinte)
}

/** `crianca` só falta quando a pessoa ainda não acompanha ninguém. */
export function useCriancaEmFoco() {
  const lista = usePorta(portaDaListaDeCriancas)
  const criancas = useConsulta(['criancas', 'foco'], () => lista.listar())
  const escolhida = useSyncExternalStore(ouvir, () => ler(CHAVE))
  return { criancas, crianca: escolher(criancas, escolhida) }
}
