import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { encerrada, type Sessao } from '../../domain/sessao'
import type { Aba } from './abas'
import { chave, type Ordem } from './ordem'

/** Filtro, ordem e sessão aberta de uma lista de sessões. */
export function useListaDeSessoes(sessoes: Sessao[]) {
  /** Vem da busca ou da ficha, que abrem uma sessão específica. */
  const pedida = useSearchParams()[0].get('sessao')
  const [inicial] = useState(() => sessoes.find((s) => s.id === pedida)?.id)
  const [aberta, setAberta] = useState(inicial !== undefined)
  const [dia, setDia] = useState('')
  const [aba, setAba] = useState<Aba>(inicial ? 'todas' : 'proximas')
  const [selecionada, setSelecionada] = useState(inicial)
  const [ordem, setOrdem] = useState<Ordem>({
    coluna: 'data',
    crescente: true,
  })

  const visiveis = useMemo(() => {
    const lista = sessoes.filter(
      (s) =>
        (aba === 'todas' || (aba === 'concluidas') === encerrada(s)) &&
        (!dia || s.data === dia),
    )
    const valor = chave[ordem.coluna]
    return [...lista].sort(
      (a, b) => valor(a).localeCompare(valor(b)) * (ordem.crescente ? 1 : -1),
    )
  }, [sessoes, aba, dia, ordem])

  const atual = sessoes.find((s) => s.id === selecionada) ?? visiveis[0]

  return {
    atual,
    aberta,
    fechar: () => setAberta(false),
    fixar: setSelecionada,
    filtros: {
      aba,
      /** Das encerradas, a mais recente interessa primeiro. */
      aoMudarAba(nova: Aba) {
        setAba(nova)
        setOrdem({ coluna: 'data', crescente: nova !== 'concluidas' })
      },
      dia,
      aoMudarDia: setDia,
      sessoes,
    },
    tabela: {
      sessoes: visiveis,
      ordem,
      aoOrdenar: setOrdem,
      selecionada: atual?.id,
      aoAbrir(id: string) {
        setSelecionada(id)
        setAberta(true)
      },
    },
  }
}
