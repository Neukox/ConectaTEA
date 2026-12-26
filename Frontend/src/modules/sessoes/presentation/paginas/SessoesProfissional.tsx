import { CalendarPlus } from 'lucide-react'
import { useState } from 'react'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { Botao } from '~/shared/ui'
import { useAviso } from '~/shared/ui/useAviso'
import { useDesmarcarSessao, useSessoes } from '../../application/useSessoes'
import { AcoesDaSessao } from '../componentes/AcoesDaSessao'
import { ListaComDetalhe } from '../componentes/ListaComDetalhe'
import { NovaSessao } from '../componentes/NovaSessao'
import { Reagendar } from '../componentes/Reagendar'
import { RegistrarSessao } from '../componentes/RegistrarSessao'
import { useListaDeSessoes } from '../componentes/useListaDeSessoes'
import type { Pedido } from '../componentes/pedido'

export function SessoesProfissional() {
  const avisar = useAviso()
  const { cancelar, marcarFalta, restaurar } = useDesmarcarSessao()
  const lista = useListaDeSessoes(useSessoes())
  const { atual } = lista
  const [pedido, setPedido] = useState<Pedido | null>(null)

  function pedir(p: Pedido) {
    if (!atual) return
    // Fixa a sessão: depois do registro ela muda de aba, mas continua aberta.
    lista.fixar(atual.id)
    if (p !== 'cancelar') return setPedido(p)
    lista.fechar()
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

        <ListaComDetalhe
          lista={lista}
          perfil='profissional'
          acoes={
            atual && (
              <AcoesDaSessao
                sessao={atual}
                aoPedir={pedir}
              />
            )
          }
        />
      </div>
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
