import { CalendarDays, Clock, Globe, Settings, Sun } from 'lucide-react'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Cartao, Seletor, Selo, type Icone } from '~/shared/ui'
import { useDemonstracao } from '../../application/useConta'

const preferencias: Array<{ rotulo: string; icone: Icone; opcoes: string[] }> =
  [
    { rotulo: 'Idioma', icone: Globe, opcoes: ['Português (Brasil)'] },
    {
      rotulo: 'Fuso horário',
      icone: Clock,
      opcoes: [
        '(GMT-03:00) Brasília',
        '(GMT-04:00) Manaus',
        '(GMT-05:00) Rio Branco',
      ],
    },
    {
      rotulo: 'Formato de data',
      icone: CalendarDays,
      opcoes: ['DD/MM/AAAA (ex.: 15/05/2025)', 'AAAA-MM-DD (ex.: 2025-05-15)'],
    },
    { rotulo: 'Tema', icone: Sun, opcoes: ['Claro (padrão)'] },
  ]

/** Idioma, fuso, data e tema. */
export function Preferencias({ className }: { className?: string }) {
  // Fora da demonstração, só a opção em uso: as outras ainda não mudam nada.
  const demonstracao = useDemonstracao()
  return (
    <Cartao
      className={cx(
        'atraso-3 animate-surgir px-18 pt-9 pb-14 lg:h-222',
        className,
      )}
    >
      <TituloCartao
        className='gap-17'
        tituloClassName='fs-19.25'
        selo={
          <Selo
            quadrado
            tom='teal'
            icone={Settings}
            className='size-42 lg:w-48'
          />
        }
        titulo='Preferências'
      />
      <ul className='mt-3 grid gap-x-10 gap-y-17 sm:grid-cols-[303fr_321fr]'>
        {preferencias.map((p, i) => (
          <li
            key={p.rotulo}
            className='flex items-end'
          >
            <Selo
              tom='gelo'
              icone={p.icone}
              className='mb-3 size-44'
              iconeClassName='size-24'
            />
            <div className='ml-17 min-w-0 flex-1'>
              <p
                aria-hidden='true'
                className='fs-13.75 mb-3 leading-18 text-[#4d5a9f]'
              >
                {p.rotulo}
              </p>
              <Seletor
                rotulo={p.rotulo}
                className='h-37 w-full'
                selectClassName={cx(
                  'rd-10 !border-[#d5dff3] pl-12',
                  i === 2 ? 'fs-13.75 !pr-26 tracking-[-0.03em]' : 'fs-14.25',
                )}
              >
                {(demonstracao ? p.opcoes : p.opcoes.slice(0, 1)).map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </Seletor>
            </div>
          </li>
        ))}
      </ul>
    </Cartao>
  )
}
