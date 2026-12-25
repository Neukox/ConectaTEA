import { Avatar } from '~/shared/ui'
import { PARENTESCOS, type Convite } from '../../domain/convite'
import { Passo } from './Passo'

/** Profissional com jaleco, como na tela de referência. */
function ProfissionalIcon() {
  return (
    <svg
      viewBox='0 0 56 56'
      aria-hidden='true'
      className='size-57 shrink-0'
    >
      <circle
        cx='28'
        cy='28'
        r='28'
        fill='#cfe5fd'
      />
      <g
        fill='#fff'
        stroke='#0b2fc4'
        strokeWidth='2.6'
        strokeLinecap='round'
        strokeLinejoin='round'
      >
        <path d='M13 46c0-9 5-13 11-14h8c6 1 11 5 11 14' />
        <circle
          cx='28'
          cy='21'
          r='8.5'
        />
        <path
          d='M19.5 21c-1-9 4-12 8.5-12s9.5 3 8.5 12c-5 0-8-2-10-5-1 3-4 5-7 5Z'
          fill='#2f6df0'
        />
        <path d='M23 32l5 6 5-6M20 46v-5M36 46v-5' />
      </g>
    </svg>
  )
}

export function ConferirCrianca({
  className,
  convite,
  parentesco,
  aoMudarParentesco,
}: {
  className?: string
  convite: Convite | undefined
  parentesco: string
  aoMudarParentesco: (valor: string) => void
}) {
  if (!convite)
    return (
      <div className={className}>
        <Passo
          numero={2}
          titulo='Confira as informações da criança'
        >
          <p className='rd-16 fs-16.5 mt-11 border-2 border-dashed border-[#cfdcf5] px-20 py-26 text-center leading-24 max-lg:-ml-52'>
            A criança aparece aqui quando o código estiver completo.
          </p>
        </Passo>
      </div>
    )
  const { papel, crianca, profissional } = convite
  return (
    <div className={className}>
      <Passo
        numero={2}
        titulo='Confira as informações da criança'
      >
        <div className='rd-16 border-line mt-11 flex items-start gap-14 border p-14 max-lg:-ml-52 lg:min-h-195 lg:gap-20 lg:pt-16 lg:pr-40 lg:pl-28'>
          <Avatar
            src={crianca.foto}
            className='size-64 lg:size-119'
          />
          <div className='min-w-0 flex-1 lg:mt-2'>
            <h3 className='fs-23.5 leading-32'>{crianca.nome}</h3>
            <div className='border-line flex flex-wrap items-center gap-x-14 gap-y-6 border-b pb-14 lg:gap-x-64'>
              <p className='fs-18'>
                {crianca.anos} {crianca.anos === 1 ? 'ano' : 'anos'}
              </p>
              <p className='fs-14.5 text-primary-strong h-29 rounded-full bg-[#e2effe] px-18 leading-29 font-medium whitespace-nowrap'>
                Vínculo a ser adicionado
              </p>
            </div>
            <div className='mt-10 flex flex-wrap items-center gap-14'>
              {profissional.foto ? (
                <Avatar
                  src={profissional.foto}
                  className='size-57'
                />
              ) : (
                <ProfissionalIcon />
              )}
              <div>
                <p className='fs-15.5 leading-22'>
                  {papel === 'gestor'
                    ? 'Profissional responsável'
                    : 'Quem convidou'}
                </p>
                <p className='fs-18 text-navy leading-23 font-medium'>
                  {profissional.nome}
                </p>
                <p className='fs-15.75 leading-22'>
                  {[profissional.area, profissional.registro]
                    .filter(Boolean)
                    .join('\u00a0 •\u00a0 ')}
                </p>
              </div>
              {papel !== 'profissional' && (
                <label className='fs-15 leading-20 lg:ml-auto'>
                  Você é (opcional)
                  <select
                    value={parentesco}
                    onChange={(e) => aoMudarParentesco(e.target.value)}
                    className='fs-16 rd-11 text-ink mt-3 block h-42 w-176 border border-[#c3cfec] bg-white px-10'
                  >
                    <option value=''>Escolha</option>
                    {PARENTESCOS.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </label>
              )}
            </div>
          </div>
        </div>
      </Passo>
    </div>
  )
}
