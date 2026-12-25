import { cx } from '~/shared/lib/cx'
import { respostas, type Missao } from '../../domain/missao'
import { estiloDaResposta } from './estilos'

/** Os sete dias da semana, com o que a família registrou em cada um. */
export function Trilha({
  missao,
  className,
}: {
  missao: Missao
  className?: string
}) {
  return (
    <ol
      aria-label='Registros da semana'
      className={cx('grid grid-cols-7 gap-4 text-center', className)}
    >
      {missao.dias.map((d, i) => {
        const estilo = d.resposta && estiloDaResposta[d.resposta]
        const hoje = i === missao.hoje
        return (
          <li
            key={d.dia}
            className='grid justify-items-center gap-5'
          >
            <span
              className={cx(
                'fs-14 leading-18',
                hoje ? 'text-navy font-bold' : 'font-medium',
              )}
            >
              {hoje ? 'Hoje' : d.dia}
            </span>
            <span
              key={d.resposta ?? 'vazio'}
              className={cx(
                'grid size-40 place-items-center rounded-full border-2 sm:size-44',
                estilo
                  ? cx('animate-confirmar', estilo.cheio)
                  : hoje
                    ? 'border-primary bg-[#eaf3ff]'
                    : 'border-dashed border-[#c3cfec] bg-white',
              )}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {estilo && (
                <estilo.icone
                  className='size-21'
                  strokeWidth={2.8}
                />
              )}
            </span>
            <span className='sr-only'>
              {d.resposta
                ? respostas[d.resposta]
                : i > missao.hoje
                  ? 'ainda não chegou'
                  : 'sem registro'}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
