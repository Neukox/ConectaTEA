import { CalendarPlus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { useTelaPequena } from '~/shared/lib/useTelaPequena'
import { Botao, Cartao } from '~/shared/ui'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useDesmarcarSessao, useSessoes } from '../../application/useSessoes'
import { DetalheSessao } from '../componentes/DetalheSessao'
import { FiltrosDeSessoes } from '../componentes/FiltrosDeSessoes'
import { NovaSessao } from '../componentes/NovaSessao'
import { Reagendar } from '../componentes/Reagendar'
import { RegistrarSessao } from '../componentes/RegistrarSessao'
import { Situacao } from '../componentes/Situacao'
import { TabelaDeSessoes } from '../componentes/TabelaDeSessoes'
import { encerrada } from '../../domain/sessao'
import type { Aba } from '../componentes/abas'
import { nomeDoTipo } from '../componentes/estilos'
import { chave, type Ordem } from '../componentes/ordem'
import type { Pedido } from '../componentes/pedido'

export function SessoesProfissional() {
  const avisar = useAviso()
  const pequena = useTelaPequena()
  const sessoes = useSessoes()
  const { cancelar, marcarFalta, restaurar } = useDesmarcarSessao()
  /** Vem da busca, que abre uma sessão específica. */
  const pedida = useSearchParams()[0].get('sessao') ?? ''
  const [aberta, setAberta] = useState(pedida !== '')
  const [pedido, setPedido] = useState<Pedido | null>(null)
  const [dia, setDia] = useState('')
  const [aba, setAba] = useState<Aba>(pedida ? 'todas' : 'proximas')
  const [selecionada, setSelecionada] = useState(pedida)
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

  /** Das encerradas, a mais recente interessa primeiro. */
  function mudarAba(nova: Aba) {
    setAba(nova)
    setOrdem({ coluna: 'data', crescente: nova !== 'concluidas' })
  }

  function abrir(id: string) {
    setSelecionada(id)
    setAberta(true)
  }

  function pedir(p: Pedido) {
    if (!atual) return
    // Fixa a sessão: depois do registro ela muda de aba, mas continua aberta.
    setSelecionada(atual.id)
    if (p !== 'cancelar') return setPedido(p)
    setAberta(false)
    const { id, crianca } = atual
    cancelar(id, () =>
      avisar(`Sessão de ${crianca} cancelada.`, () => restaurar(id)),
    )
  }

  function faltou() {
    if (!atual) return
    setPedido(null)
    const { id, crianca } = atual
    marcarFalta(id, () =>
      avisar(`Falta de ${crianca} registrada.`, () => restaurar(id)),
    )
  }

  return (
    <AppShell
      perfil='profissional'
      capi={
        <CapiDoMenu
          perfil='profissional'
          linhas={[
            'Estou aqui para',
            'apoiar o seu dia a dia',
            'no ConectaTEA.',
          ]}
        />
      }
    >
      <div className='lg:pr-30 lg:pl-22'>
        <CabecalhoPagina
          titulo='Sessões'
          subtitulo='Gerencie os atendimentos, acompanhe o progresso e registre as sessões das crianças.'
          tituloClassName='fs-40'
          subtituloClassName='fs-21.5'
          className='lg:h-115 lg:pt-20 lg:pl-3'
        />
        <Botao
          className='fs-16.5 lg:fs-18.75 rd-15 max-lg:shadow-lift h-48 gap-10 px-18 max-lg:fixed max-lg:right-16 max-lg:bottom-78 max-lg:z-15 lg:absolute lg:top-35 lg:right-104 lg:h-54 lg:w-214 lg:gap-22'
          onClick={() => setPedido('nova')}
        >
          <CalendarPlus
            aria-hidden='true'
            className='size-26'
          />
          Nova sessão
        </Botao>

        <div className='grid gap-15 lg:grid-cols-[925fr_420fr]'>
          <div className='grid min-w-0 content-start gap-15'>
            <FiltrosDeSessoes
              aba={aba}
              aoMudarAba={mudarAba}
              dia={dia}
              aoMudarDia={setDia}
              sessoes={sessoes}
            />

            <TabelaDeSessoes
              sessoes={visiveis}
              ordem={ordem}
              aoOrdenar={setOrdem}
              selecionada={atual?.id}
              aoAbrir={abrir}
            />
          </div>

          {atual && !pequena && (
            <Cartao
              key={atual.id}
              aria-label='Detalhes da sessão'
              className='animate-surgir self-start px-20 pt-20 pb-20 lg:min-h-726'
            >
              <div className='flex items-center justify-between'>
                <h2 className='fs-21.5 whitespace-nowrap'>
                  Detalhes da sessão
                </h2>
                <Situacao
                  sessao={atual}
                  className='fs-14.25 h-36 px-15'
                />
              </div>
              <DetalheSessao
                sessao={atual}
                aoPedir={pedir}
              />
            </Cartao>
          )}
        </div>
      </div>
      {aberta && pequena && atual && (
        <Painel
          titulo={`${atual.dia}, ${atual.hora}`}
          subtitulo={nomeDoTipo(atual.tipo)}
          aoFechar={() => setAberta(false)}
        >
          <Situacao
            sessao={atual}
            className='fs-14.25 mb-8 h-32 px-13'
          />
          <DetalheSessao
            sessao={atual}
            aoPedir={pedir}
          />
        </Painel>
      )}
      {pedido === 'nova' && <NovaSessao aoFechar={() => setPedido(null)} />}
      {pedido === 'registrar' && atual && (
        <RegistrarSessao
          sessao={atual}
          aoFaltar={faltou}
          aoFechar={() => setPedido(null)}
        />
      )}
      {pedido === 'reagendar' && atual && (
        <Reagendar
          sessao={atual}
          aoFechar={() => setPedido(null)}
        />
      )}
    </AppShell>
  )
}
