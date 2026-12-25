import {
  useComando,
  useConsulta,
  useConsultaSolta,
  useOcupado,
} from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { FiltroDeProfissionais } from '../domain/profissional'
import type {
  DiretorioDeProfissionais,
  RedeDeConexoes,
} from '../domain/RedeDeProfissionais'

export const portaDoDiretorio = criarPorta<DiretorioDeProfissionais>(
  'DiretorioDeProfissionais',
)
export const portaDasConexoes = criarPorta<RedeDeConexoes>('RedeDeConexoes')

const DIRETORIO = ['profissionais']
const CONEXOES = ['conexoes']

export function useAreas() {
  const diretorio = usePorta(portaDoDiretorio)
  return useConsulta([...DIRETORIO, 'areas'], () => diretorio.listarAreas())
}

export function useProfissionais(
  filtro: FiltroDeProfissionais,
  pagina: number,
) {
  const diretorio = usePorta(portaDoDiretorio)
  return useConsultaSolta(
    [...DIRETORIO, filtro.texto, filtro.area, pagina],
    () => diretorio.buscar(filtro, pagina),
    true,
  )
}

export function useConexoes() {
  const conexoes = usePorta(portaDasConexoes)
  return useConsulta(CONEXOES, () => conexoes.listar())
}

export function useMudarConexoes() {
  const conexoes = usePorta(portaDasConexoes)
  return {
    pedir: useComando(CONEXOES, (profissional: string) =>
      conexoes.pedir(profissional),
    ),
    responder: useComando(
      CONEXOES,
      ({ id, aceitar }: { id: string; aceitar: boolean }) =>
        conexoes.responder(id, aceitar),
    ),
    desfazer: useComando(CONEXOES, (id: string) => conexoes.desfazer(id)),
    ocupado: useOcupado(CONEXOES),
  }
}
