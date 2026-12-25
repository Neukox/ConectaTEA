import { ChartSpline } from 'lucide-react'
import type { ChangeEvent } from 'react'
import { BotaoInterpretar } from '~/modules/interpretador'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Cartao, EstadoVazio, Seletor, Selo } from '~/shared/ui'
import type { Historico, Periodo } from '../../domain/historico'
import { EvolucaoHabilidades } from './EvolucaoHabilidades'
import { selecao } from './estilos'

/** Gráfico de evolução, com período e interpretação. */
export function CartaoDeHabilidades({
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
        'atraso-2 animate-surgir px-15 pt-11 pb-14 lg:h-288',
        className,
      )}
    >
      <TituloCartao
        className='gap-16'
        tituloClassName='fs-16.5 lg:fs-18.25'
        selo={
          <Selo
            quadrado
            tom='gelo'
            icone={ChartSpline}
            className='size-38 max-lg:hidden'
          />
        }
        titulo='Evolução geral nas habilidades'
        acao={
          <span className='flex items-center gap-8'>
            <BotaoInterpretar
              contexto='Evolução geral nas habilidades'
              className='max-lg:hidden lg:h-34'
              data-treino='interpretar'
              onClick={aoExplicar}
            />
            <Seletor
              rotulo='Período das habilidades'
              {...escolher}
              className='h-34 w-163'
              selectClassName={selecao}
            >
              <option value={3}>Últimos 3 meses</option>
              <option value={6}>Últimos 6 meses</option>
            </Seletor>
          </span>
        }
      />
      <div
        data-treino='grafico-evolucao'
        className='mt-14 lg:mt-24'
      >
        {historico.habilidades.length ? (
          <EvolucaoHabilidades historico={historico} />
        ) : (
          <EstadoVazio>
            A evolução aparece aqui depois da primeira meta.
          </EstadoVazio>
        )}
      </div>
      <BotaoInterpretar
        contexto='Evolução geral nas habilidades'
        className='fs-16 mt-12 h-50 w-full lg:hidden'
        data-treino='interpretar'
        onClick={aoExplicar}
      />
    </Cartao>
  )
}
