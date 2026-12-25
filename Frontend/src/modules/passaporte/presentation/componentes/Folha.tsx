import { cx } from '~/shared/lib/cx'
import { Selo } from '~/shared/ui'
import type { IdSecao, SecaoDoPassaporte } from '../../domain/passaporte'
import { secoes } from './secoes'

/** Para quem acabou de conhecer a criança, o que fazer vem antes das preferências. */
const leitura: IdSecao[] = [
  'comunico',
  'ajudar',
  'incomoda',
  'acalma',
  'gosto',
  'saude',
]

/** O passaporte como outra pessoa lê: fora da equipe, só com o que a família liberou. */
export function Folha({
  passaporte,
  equipe = false,
  className,
}: {
  passaporte: SecaoDoPassaporte[]
  /** A equipe da criança também lê as partes que não aparecem no link. */
  equipe?: boolean
  className?: string
}) {
  const abertas = leitura.flatMap((id) => {
    const s = passaporte.find((x) => x.id === id)
    return s && (equipe || s.visivel) && s.itens.length ? [s] : []
  })
  if (!abertas.length)
    return (
      <p className='fs-16 py-30 text-center leading-22'>
        Nenhuma parte do passaporte está liberada no momento.
      </p>
    )
  return (
    <div className={cx('grid gap-12 sm:grid-cols-2', className)}>
      {abertas.map((s, i) => {
        const { titulo, icone, tom, fundo } = secoes[s.id]
        return (
          <section
            key={s.id}
            aria-labelledby={`folha-${s.id}`}
            className={cx(
              'rd-20 animate-surgir px-16 pt-14 pb-16 sm:last:odd:col-span-2',
              fundo,
            )}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <h2
              id={`folha-${s.id}`}
              className='fs-19 flex items-center gap-12 leading-24'
            >
              <Selo
                icone={icone}
                tom={tom}
                className='size-42 !bg-white'
              />
              {titulo}
            </h2>
            <ul className='mt-10 grid gap-6'>
              {s.itens.map((t) => (
                <li
                  key={t}
                  className='fs-17 text-ink flex gap-10 leading-23'
                >
                  <span
                    aria-hidden='true'
                    className='mt-9 size-7 shrink-0 rounded-full bg-[#7c8ac4]'
                  />
                  <span className='min-w-0 break-words'>{t}</span>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
