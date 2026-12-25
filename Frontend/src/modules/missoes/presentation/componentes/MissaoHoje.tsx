import { HousePlus } from 'lucide-react'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { Cartao, LinkSeta, Selo } from '~/shared/ui'
import { useMissaoAtual } from '../../application/useMissoes'
import type { Missao } from '../../domain/missao'
import { RespostaDeHoje } from './RespostaDeHoje'
import { useResponder } from './useResponder'

/** A missão no painel da família: ler e responder sem abrir outra tela. */
export function MissaoHoje({
  crianca,
  className,
}: {
  /** Id da criança. */
  crianca: string
  className?: string
}) {
  const missao = useMissaoAtual(crianca)
  return (
    missao && (
      <CartaoDaMissao
        missao={missao}
        className={className}
      />
    )
  )
}

function CartaoDaMissao({
  missao,
  className,
}: {
  missao: Missao
  className?: string
}) {
  const responder = useResponder(missao)
  return (
    <Cartao
      aria-labelledby='missao-hoje'
      data-treino='missao-hoje'
      className={cx(
        'animate-surgir bg-[linear-gradient(105deg,#e9f4ff,#e7f9f5)] p-14 lg:flex lg:items-center lg:gap-30 lg:px-20 lg:py-14',
        className,
      )}
    >
      <div className='flex min-w-0 items-start gap-12 lg:flex-1 lg:items-center lg:gap-18'>
        <Selo
          icone={HousePlus}
          tom='teal'
          className='size-48 lg:size-58'
        />
        <div className='min-w-0 flex-1'>
          <p className='fs-14.5 text-teal-strong flex items-center justify-between gap-10 font-semibold'>
            Missão da semana
            <LinkSeta
              to={rotas.resp.missao}
              contexto='da missão'
              className='fs-14.5 min-h-24 lg:mr-10'
            >
              Ver passos
            </LinkSeta>
          </p>
          <h2
            id='missao-hoje'
            className='fs-19 lg:fs-21 leading-25 lg:leading-28'
          >
            {missao.titulo}
          </h2>
          <p className='fs-15 leading-20'>{missao.quando}. Como foi hoje?</p>
        </div>
      </div>
      <RespostaDeHoje
        missao={missao}
        aoResponder={responder}
        className='mt-12 lg:mt-0 lg:w-560 lg:shrink-0 [&_button]:lg:min-h-64 [&_button]:lg:flex-row'
      />
    </Cartao>
  )
}
