import type { ReactNode } from 'react'
import type { Perfil } from '~/shared/domain/perfil'
import { useTelaPequena } from '~/shared/lib/useTelaPequena'
import { Cartao } from '~/shared/ui'
import { Painel } from '~/shared/ui/Painel'
import { DetalheSessao } from './DetalheSessao'
import { nomeDoTipo } from './estilos'
import { FiltrosDeSessoes } from './FiltrosDeSessoes'
import { Situacao } from './Situacao'
import { TabelaDeSessoes } from './TabelaDeSessoes'
import type { useListaDeSessoes } from './useListaDeSessoes'

/** A lista à esquerda e a sessão aberta ao lado; no celular, ela abre por cima. */
export function ListaComDetalhe({
  lista: { atual, aberta, fechar, filtros, tabela },
  perfil,
  acoes,
}: {
  lista: ReturnType<typeof useListaDeSessoes>
  perfil: Perfil
  /** O que dá para fazer com a sessão aberta. */
  acoes?: ReactNode
}) {
  const pequena = useTelaPequena()
  const detalhe = atual && (
    <DetalheSessao
      sessao={atual}
      perfil={perfil}
    >
      {acoes}
    </DetalheSessao>
  )
  return (
    <>
      <div className='grid gap-15 lg:grid-cols-[925fr_420fr]'>
        <div className='grid min-w-0 content-start gap-15'>
          <FiltrosDeSessoes {...filtros} />
          <TabelaDeSessoes {...tabela} />
        </div>

        {atual && !pequena && (
          <Cartao
            key={atual.id}
            aria-label='Detalhes da sessão'
            className='animate-surgir self-start px-20 pt-20 pb-20 lg:min-h-726'
          >
            <div className='flex items-center justify-between'>
              <h2 className='fs-21.5 whitespace-nowrap'>Detalhes da sessão</h2>
              <Situacao
                sessao={atual}
                className='fs-14.25 h-36 px-15'
              />
            </div>
            {detalhe}
          </Cartao>
        )}
      </div>
      {aberta && pequena && atual && (
        <Painel
          titulo={`${atual.dia}, ${atual.hora}`}
          subtitulo={nomeDoTipo(atual.tipo)}
          aoFechar={fechar}
        >
          <Situacao
            sessao={atual}
            className='fs-14.25 mb-8 h-32 px-13'
          />
          {detalhe}
        </Painel>
      )}
    </>
  )
}
