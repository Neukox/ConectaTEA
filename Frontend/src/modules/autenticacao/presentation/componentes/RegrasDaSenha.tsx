import { Circle, CircleCheck } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { regrasDeSenha } from '../../domain/validacao'

/** Mostra o que já está certo enquanto a pessoa digita. */
export function RegrasDaSenha({
  senha,
  confirmacao,
}: {
  senha: string
  confirmacao: string
}) {
  if (!senha) return null
  return (
    <ul className='fs-15 animate-surgir mt-8 flex flex-wrap gap-x-18 gap-y-4'>
      {regrasDeSenha(senha, confirmacao).map(([regra, ok]) => (
        <li
          key={regra}
          className={cx(
            'flex items-center gap-6 transition-colors duration-300',
            ok ? 'text-teal-strong font-medium' : 'text-body',
          )}
        >
          {ok ? (
            <CircleCheck
              aria-hidden='true'
              className='animate-confirmar size-18'
            />
          ) : (
            <Circle
              aria-hidden='true'
              className='size-18'
            />
          )}
          {regra}
          <span className='sr-only'>{ok ? ' (pronto)' : ' (falta)'}</span>
        </li>
      ))}
    </ul>
  )
}
