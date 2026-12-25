import { cx } from '~/shared/lib/cx'
import {
  respostaDeHoje,
  respostas,
  type Missao,
  type Resposta,
} from '../../domain/missao'
import { estiloDaResposta, ordem } from './estilos'

/** Três respostas de um toque para o dia de hoje. */
export function RespostaDeHoje({
  missao,
  aoResponder,
  className,
}: {
  missao: Missao
  aoResponder: (r: Resposta) => void
  className?: string
}) {
  const atual = respostaDeHoje(missao)
  return (
    <div
      role='group'
      aria-label='Como foi hoje?'
      data-treino='responder-missao'
      className={cx('grid grid-cols-3 gap-8', className)}
    >
      {ordem.map((r) => {
        const { icone: Icon, cheio, suave } = estiloDaResposta[r]
        const marcada = atual === r
        return (
          <button
            key={r}
            type='button'
            aria-pressed={marcada}
            onClick={() => aoResponder(r)}
            className={cx(
              'fs-15.5 rd-17 flex min-h-84 flex-col items-center justify-center gap-7 border-2 px-6 leading-19 font-semibold transition duration-200 active:scale-97',
              marcada
                ? cheio
                : 'border-line text-navy bg-white hover:border-[#a9c5f3]',
            )}
          >
            <Icon
              className={cx('size-29', marcada ? 'animate-confirmar' : suave)}
              strokeWidth={2.4}
            />
            {respostas[r]}
          </button>
        )
      })}
    </div>
  )
}
