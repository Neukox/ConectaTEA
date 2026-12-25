import type { ChangeEvent } from 'react'
import { BotaoInterpretar } from '~/modules/interpretador'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Cartao, Seletor, Selo } from '~/shared/ui'
import { BarsIcon } from '~/shared/ui/icones'
import type { Historico, Periodo } from '../../domain/historico'
import { SessoesEProgresso } from './SessoesEProgresso'
import { selecao } from './estilos'

/** Sessões, anotações e progresso no mesmo gráfico. */
export function CartaoDeSessoes({
  className,
  aoExplicar,
  escolher,
  historico,
}: {
  className?: string
  aoExplicar: () => void
  escolher: {
    value: Periodo
    onChange: (e: ChangeEvent<HTMLSelectElement, Element>) => void
  }
  historico: Historico
}) {
  return (
    <Cartao
      className={cx(
        'atraso-4 animate-surgir px-14 pt-9 pb-5 lg:h-185',
        className,
      )}
    >
      <TituloCartao
        className='gap-14'
        tituloClassName='fs-18.25 lg:whitespace-nowrap'
        selo={
          <Selo
            quadrado
            tom='gelo'
            icone={BarsIcon}
            className='size-38'
          />
        }
        titulo='Sessões, anotações e progresso'
        acao={
          <span className='flex items-center gap-8'>
            <BotaoInterpretar
              contexto='Sessões, anotações e progresso'
              className='!px-11 max-lg:hidden lg:h-33'
              onClick={aoExplicar}
            >
              Entender
            </BotaoInterpretar>
            <Seletor
              rotulo='Período da relação'
              {...escolher}
              className='h-33 w-148'
              selectClassName={selecao}
            >
              <option value={3}>Últimos 3 meses</option>
              <option value={6}>Últimos 6 meses</option>
            </Seletor>
          </span>
        }
      />
      <div className='mt-13 lg:pl-4'>
        <SessoesEProgresso historico={historico} />
      </div>
      <BotaoInterpretar
        contexto='Sessões, anotações e progresso'
        className='fs-16 mt-12 h-50 w-full lg:hidden'
        onClick={aoExplicar}
      />
    </Cartao>
  )
}
