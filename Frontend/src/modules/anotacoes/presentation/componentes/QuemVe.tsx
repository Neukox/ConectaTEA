import { Check, Lock, UsersRound } from 'lucide-react'
import camila from '~/assets/avatar/camila-topo.webp'
import juliana from '~/assets/avatar/juliana.webp'
import mariana from '~/assets/avatar/mariana.webp'
import rafael from '~/assets/avatar/rafael.webp'
import { cx } from '~/shared/lib/cx'
import { Avatar } from '~/shared/ui'
import type { Visibilidade } from '../../domain/anotacao'

const leitores = [
  { nome: 'Você', foto: camila },
  { nome: 'Mariana, mãe', foto: mariana },
  { nome: 'Rafael, T.O.', foto: rafael },
  { nome: 'Juliana, fono', foto: juliana },
]

/** Escolha de visibilidade que mostra, com fotos, quem vai conseguir ler. */
export function QuemVe({
  valor,
  aoMudar,
}: {
  valor: Visibilidade
  aoMudar: (v: Visibilidade) => void
}) {
  const aberta = valor === 'Compartilhada'
  return (
    <fieldset data-treino='quem-ve'>
      <legend className='fs-15.5 text-navy font-semibold'>Quem pode ler</legend>
      <div className='rd-15 relative mt-6 grid grid-cols-2 bg-[#e9f1fe] p-4'>
        <span
          aria-hidden='true'
          className={cx(
            'rd-13 shadow-card absolute inset-y-4 left-4 w-[calc(50%-0.25rem)] bg-white transition-transform duration-300 ease-out',
            aberta && 'translate-x-full',
          )}
        />
        {(['Privada', 'Compartilhada'] as const).map((v) => (
          <label
            key={v}
            className={cx(
              'fs-16 rd-13 has-focus-visible:outline-primary relative flex min-h-48 items-center justify-center gap-8 font-semibold transition-colors has-focus-visible:outline-3',
              v === valor ? 'text-primary-strong' : 'text-ink',
            )}
          >
            <input
              type='radio'
              name='visibilidade'
              value={v}
              checked={v === valor}
              onChange={() => aoMudar(v)}
              className='sr-only'
            />
            {v === 'Privada' ? (
              <Lock
                aria-hidden='true'
                className='size-19'
              />
            ) : (
              <UsersRound
                aria-hidden='true'
                className='size-20'
              />
            )}
            {v}
          </label>
        ))}
      </div>
      <ul
        className='mt-12 grid grid-cols-4 gap-6'
        aria-hidden='true'
      >
        {leitores.map((l, i) => {
          const le = aberta || i === 0
          return (
            <li
              key={l.nome}
              className='grid justify-items-center gap-5 text-center'
            >
              <span className='relative'>
                <Avatar
                  src={l.foto}
                  className={cx(
                    'size-54 transition duration-500',
                    le ? 'scale-100' : 'scale-86 opacity-35 grayscale',
                  )}
                />
                <span
                  key={String(le)}
                  className={cx(
                    'animate-confirmar absolute -right-3 -bottom-2 grid size-23 place-items-center rounded-full border-2 border-white text-white',
                    le ? 'bg-[#0b8a7f]' : 'bg-[#7a83b5]',
                  )}
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  {le ? (
                    <Check
                      className='size-13'
                      strokeWidth={3.5}
                    />
                  ) : (
                    <Lock
                      className='size-11'
                      strokeWidth={3}
                    />
                  )}
                </span>
              </span>
              <span className='fs-13.5 text-ink leading-17'>{l.nome}</span>
            </li>
          )
        })}
      </ul>
      <p
        role='status'
        className='fs-14.5 mt-8 text-center leading-19'
      >
        {aberta
          ? 'A família e os profissionais desta criança vão ler.'
          : 'Só você consegue ler esta anotação.'}
      </p>
    </fieldset>
  )
}
