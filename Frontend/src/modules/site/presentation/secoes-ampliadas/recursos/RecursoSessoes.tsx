import { Link } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { Linhas, Seletor } from '~/shared/ui'
import { CalendarSolidIcon } from '~/shared/ui/icones'
import { painel } from './estilos'
import { Cabecalho, Cartao, Seta } from './pecas'

const sessoes = [
  [
    '15',
    ['Sessão com', 'Dra. Camila Rocha'],
    '10:00 - 11:00',
    'bg-[#e3f0ff] text-primary-strong',
    '',
  ],
  [
    '16',
    ['Terapia ocupacional', 'com João Pereira'],
    '14:00 - 15:00',
    'bg-[#f0eafe] text-[#7a3cf0]',
    'lg:border-l lg:border-line lg:pl-9',
  ],
  [
    '17',
    ['Sessão com', 'Dra. Camila Rocha'],
    '10:00 - 11:00',
    'bg-[#f0eafe] text-[#7a3cf0]',
    'lg:col-span-2 lg:border-t lg:border-line',
  ],
] as const

export function RecursoSessoes() {
  return (
    <Cartao estilo='bg-[linear-gradient(130deg,#f6f0fe,#f0eafe_60%,#e9e6fe)]'>
      <svg
        aria-hidden='true'
        viewBox='0 0 106 76'
        className='absolute top-86 right-33 hidden w-106 fill-[#c5d6fd] lg:block'
      >
        <ellipse
          cx='14'
          cy='55'
          rx='8'
          ry='17'
          transform='rotate(-14 14 55)'
        />
        <ellipse
          cx='60'
          cy='29'
          rx='16'
          ry='30'
          transform='rotate(28 60 29)'
        />
        <ellipse
          cx='92'
          cy='54'
          rx='8'
          ry='18'
          transform='rotate(50 92 54)'
        />
      </svg>
      <Cabecalho
        icone={CalendarSolidIcon}
        tom='roxo'
        titulo='Sessões'
        texto={[
          'Planeje e acompanhe',
          'as sessões, com',
          'registros e evolução',
          'do progresso.',
        ]}
        className='gap-23 lg:pt-17 lg:pl-20'
        textoClassName='fs-19.75 leading-24'
      />
      <div
        className={cx(
          painel,
          'mt-16 p-12 lg:absolute lg:top-174 lg:left-23 lg:mt-0 lg:h-243 lg:w-473 lg:px-14 lg:pt-8',
        )}
      >
        <div className='mb-9 flex items-center justify-between lg:pl-8'>
          <h4 className='fs-17 text-navy font-semibold lg:mt-4'>
            Próximas sessões
          </h4>
          <Seletor
            rotulo='Período das sessões'
            className='h-34 w-178'
            selectClassName='fs-14.5 rd-11 pl-13'
          >
            <option>Últimos 6 meses</option>
            <option>Últimos 3 meses</option>
          </Seletor>
        </div>
        <ul className='rd-14 grid border border-[#eaf1fc] lg:grid-cols-[222fr_223fr]'>
          {sessoes.map(([dia, texto, hora, cor, borda]) => (
            <li
              key={dia}
              className={cx(
                'group max-lg:border-line relative flex items-center gap-12 px-5 py-9 max-lg:border-b max-lg:last:border-0 lg:h-93',
                borda,
              )}
            >
              <span
                className={cx(
                  'rd-10 grid h-71 w-61 shrink-0 content-center text-center',
                  cor,
                )}
              >
                <span className='fs-27 leading-28 font-bold'>{dia}</span>
                <span className='fs-16.5 leading-22 font-semibold'>Mai</span>
              </span>
              <p className='fs-15 leading-19.5 lg:tracking-[-0.035em] lg:whitespace-nowrap'>
                <Link
                  to={rotas.prof.sessoes}
                  className='block text-[#14198f] after:absolute after:inset-0'
                >
                  <Linhas>{[...texto]}</Linhas>
                </Link>
                {hora}
              </p>
              <Seta className='lg:absolute lg:right-7' />
            </li>
          ))}
        </ul>
      </div>
    </Cartao>
  )
}
