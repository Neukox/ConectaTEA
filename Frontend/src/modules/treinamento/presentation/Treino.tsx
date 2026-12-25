import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useSimulacao } from '~/shared/application/simulacao'
import { painelDe } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import { gravar, ler } from '~/shared/lib/guardar'
import { Apresentacao } from './Apresentacao'
import { Capitulo } from './Capitulo'
import { Ajuda } from './componentes/Ajuda'
import { Conclusao } from './componentes/Conclusao'
import { Guia } from './componentes/guia/Guia'
import type { Licao } from './conteudo/roteiros'
import { fecharPaineis } from './fecharPaineis'
import { perfilDaLicao, perfilDaRota, todas, useLicoes } from './licoes'
import { Contexto } from './useTreino'

const CHAVE_FEITAS = 'conectatea.treino.feitas'
const chaveVisto = (perfil: Perfil) => `conectatea.treino.visto.${perfil}`

export function ProvedorDeTreino({ children }: { children: ReactNode }) {
  const navegar = useNavigate()
  const { pathname } = useLocation()
  const perfil = perfilDaRota(pathname)
  const { ativa: simulando } = useSimulacao()
  const licoes = useLicoes()
  const [feitas, setFeitas] = useState<string[]>(
    () =>
      (simulando ? null : ler(CHAVE_FEITAS))?.split(',').filter(Boolean) ?? [],
  )
  const [licao, setLicao] = useState<Licao | null>(null)
  /** Na visita guiada, as lições seguem sozinhas, com uma passagem entre elas. */
  const [visita, setVisita] = useState(false)
  const [capitulo, setCapitulo] = useState<Licao | null>(null)
  const [concluida, setConcluida] = useState<Licao | null>(null)
  const [ajuda, setAjuda] = useState(false)
  const [boasVindas, setBoasVindas] = useState<Perfil | null>(
    // Quem abre a simulação veio para a visita: o Capi já está à espera.
    () => (simulando ? perfil : null),
  )

  // O convite aparece uma vez por perfil, e só depois de a tela estar pronta.
  useEffect(() => {
    if (!perfil || licao || capitulo || ler(chaveVisto(perfil))) return
    const espera = window.setTimeout(() => setBoasVindas(perfil), 700)
    return () => window.clearTimeout(espera)
  }, [perfil, licao, capitulo])

  const dispensar = useCallback(() => {
    if (boasVindas) gravar(chaveVisto(boasVindas), 'sim')
    setBoasVindas(null)
  }, [boasVindas])

  const limpar = useCallback(() => {
    fecharPaineis()
    setBoasVindas(null)
    setAjuda(false)
    setConcluida(null)
    setCapitulo(null)
    setLicao(null)
    setVisita(false)
  }, [])

  const comecar = useCallback(
    (id: string) => {
      const alvo = todas.find((m) => m.id === id)
      if (!alvo) return
      gravar(chaveVisto(perfilDaLicao(alvo)), 'sim')
      limpar()
      setLicao(alvo)
    },
    [limpar],
  )

  const apresentar = useCallback(
    (quem: Perfil) => {
      limpar()
      navegar(painelDe[quem])
      setBoasVindas(quem)
    },
    [limpar, navegar],
  )

  const visitar = useCallback(
    (quem: Perfil) => {
      gravar(chaveVisto(quem), 'sim')
      limpar()
      setVisita(true)
      setCapitulo(licoes[quem][0]!)
    },
    [limpar, licoes],
  )

  const entrarNaLicao = useCallback(() => {
    setLicao(capitulo)
    setCapitulo(null)
  }, [capitulo])

  const receberContaNova = useCallback(
    (novo: Perfil) => {
      gravar(chaveVisto(novo), '')
      setFeitas((f) => {
        const outras = f.filter((id) => !licoes[novo].some((l) => l.id === id))
        gravar(CHAVE_FEITAS, outras.join(','))
        return outras
      })
    },
    [licoes],
  )

  const terminar = useCallback(() => {
    if (!licao) return
    fecharPaineis()
    setFeitas((f) => {
      const novas = f.includes(licao.id) ? f : [...f, licao.id]
      gravar(CHAVE_FEITAS, novas.join(','))
      return novas
    })
    setLicao(null)
    const lista = licoes[perfilDaLicao(licao)]
    const seguinte = visita ? lista[lista.indexOf(licao) + 1] : undefined
    if (seguinte) setCapitulo(seguinte)
    else setConcluida(licao)
  }, [licao, visita, licoes])

  const valor = useMemo(
    () => ({
      feitas,
      comecar,
      apresentar,
      receberContaNova,
      abrirAjuda: () => setAjuda(true),
    }),
    [feitas, comecar, apresentar, receberContaNova],
  )

  return (
    <Contexto value={valor}>
      {children}
      {boasVindas && !licao && (
        <Apresentacao
          perfil={boasVindas}
          aoVisitar={() => visitar(boasVindas)}
          aoFechar={dispensar}
        />
      )}
      {capitulo && (
        <Capitulo
          key={capitulo.id}
          licao={capitulo}
          numero={licoes[perfilDaLicao(capitulo)].indexOf(capitulo) + 1}
          total={licoes[perfilDaLicao(capitulo)].length}
          aoSeguir={entrarNaLicao}
          aoSair={limpar}
        />
      )}
      {ajuda && perfil && (
        <Ajuda
          perfil={perfil}
          pathname={pathname}
          feitas={feitas}
          aoComecar={comecar}
          aoApresentar={() => apresentar(perfil)}
          aoFechar={() => setAjuda(false)}
        />
      )}
      {licao && (
        <Guia
          key={licao.id}
          licao={licao}
          aoTerminar={terminar}
          aoSair={limpar}
        />
      )}
      {concluida && (
        <Conclusao
          licao={concluida}
          visita={visita}
          feitas={feitas}
          aoComecar={comecar}
          aoFechar={() => {
            setConcluida(null)
            setVisita(false)
          }}
        />
      )}
    </Contexto>
  )
}
