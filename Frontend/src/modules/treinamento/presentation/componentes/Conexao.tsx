import camila from '~/assets/avatar/camila-ciclo.webp'
import juliana from '~/assets/avatar/juliana.webp'
import lucas from '~/assets/avatar/lucas.webp'
import mariana from '~/assets/avatar/mariana.webp'
import rafael from '~/assets/avatar/rafael.webp'
import { Avatar } from '~/shared/ui'

const pessoas = [
  { foto: mariana, nome: 'Família', x: 18, y: 24 },
  { foto: camila, nome: 'Psicologia', x: 82, y: 24 },
  { foto: juliana, nome: 'Fonoaudiologia', x: 18, y: 78 },
  { foto: rafael, nome: 'Terapia ocupacional', x: 82, y: 78 },
]

/** A criança no centro e as linhas chegando de cada pessoa que cuida dela. */
export function Conexao() {
  return (
    <div className='baixa:h-215 relative mx-auto h-250 w-full max-w-440 sm:h-320 sm:max-w-540'>
      <svg
        aria-hidden='true'
        viewBox='0 0 540 320'
        preserveAspectRatio='none'
        className='absolute inset-0 size-full'
      >
        {pessoas.map((p, i) => (
          <path
            key={p.nome}
            d={`M${p.x * 5.4} ${p.y * 3.2}Q270 ${p.y * 3.2} 270 160`}
            pathLength={1}
            fill='none'
            stroke={['#ff9db0', '#7fb6ff', '#ffcf7a', '#5fd6c8'][i]}
            strokeWidth='4'
            strokeLinecap='round'
            strokeDasharray='1'
            className='animate-tracar'
            style={{ animationDelay: `${500 + i * 350}ms` }}
          />
        ))}
      </svg>
      <span className='absolute top-1/2 left-1/2 -translate-1/2'>
        <Avatar
          src={lucas}
          className='animate-confirmar shadow-lift size-104 border-5 border-white sm:size-138'
        />
      </span>
      {pessoas.map((p, i) => (
        <span
          key={p.nome}
          className='absolute -translate-1/2 text-center'
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        >
          <span
            className='animate-confirmar grid justify-items-center'
            style={{ animationDelay: `${350 + i * 350}ms` }}
          >
            <Avatar
              src={p.foto}
              className='shadow-lift size-68 border-4 border-white sm:size-86'
            />
            <span className='fs-14 sm:fs-15.5 text-navy shadow-card mt-5 rounded-full bg-white px-10 py-3 leading-18 font-semibold whitespace-nowrap'>
              {p.nome}
            </span>
          </span>
        </span>
      ))}
    </div>
  )
}
