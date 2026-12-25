import {
  ChevronRight,
  FileText,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { Link } from 'react-router'
import frase from '~/assets/art/hero-alt-frase.webp'
import arte from '~/assets/art/hero-alt.webp'
import fundo from '~/assets/bg/hero-alt.webp'
import { rotas } from '~/shared/config/rotas'
import { LinkPular } from '~/shared/layout/LinkPular'
import { cx } from '~/shared/lib/cx'
import { useTitulo } from '~/shared/lib/useTitulo'
import { Linhas, type Icone } from '~/shared/ui'
import { BarsIcon, GroupIcon, HeartIcon, PersonIcon } from '~/shared/ui/icones'
import { useAviso } from '~/shared/ui/useAviso'

const links = [
  ['Soluções', '#para-quem-e'],
  ['Para quem é', '#para-quem-e'],
  ['Recursos', '#recursos'],
  ['Sobre nós', '#beneficios'],
  ['Conteúdos', '#recursos'],
] as const

const perfis: Array<{
  icone: Icone
  rotulo: string
  texto: string[]
  para: string
  cor: string
  largura: string
}> = [
  {
    icone: PersonIcon,
    rotulo: 'Sou Profissional',
    texto: [
      'Acompanhe, planeje e potencialize',
      'resultados com seus pacientes.',
    ],
    para: rotas.prof.dashboard,
    cor: 'bg-[linear-gradient(100deg,#16907a,#1a9c82)]',
    largura: 'lg:w-270',
  },
  {
    icone: GroupIcon,
    rotulo: 'Sou Responsável',
    texto: [
      'Organize a rotina, acompanhe as',
      'evoluções e se sinta mais seguro(a).',
    ],
    para: rotas.resp.dashboard,
    cor: 'bg-[linear-gradient(100deg,#e8605c,#ee6b66)]',
    largura: 'lg:w-276',
  },
]

const beneficios: Array<{
  icone: Icone
  cor: string
  titulo: string[]
  texto: string[]
  x: string
}> = [
  {
    icone: BarsIcon,
    cor: 'bg-[#d8f3ec] text-[#168a74]',
    titulo: ['Acompanhamento', 'em tempo real'],
    texto: ['Evolução mais visível', 'e significativa.'],
    x: 'lg:left-41 lg:gap-23',
  },
  {
    icone: Users,
    cor: 'bg-[#ffe6e3] text-[#f0706a]',
    titulo: ['Comunicação integrada'],
    texto: ['Família e profissionais', 'sempre conectados.'],
    x: 'lg:left-394 lg:gap-28',
  },
  {
    icone: FileText,
    cor: 'bg-[#ece6fd] text-[#7c5ce8]',
    titulo: ['Planos personalizados'],
    texto: ['Com base nas necessidades', 'de cada criança.'],
    x: 'lg:left-764 lg:gap-24',
  },
  {
    icone: ShieldCheck,
    cor: 'bg-[#d8f3ec] text-[#168a74]',
    titulo: ['Mais segurança', 'e tranquilidade'],
    texto: ['Em todas as etapas da jornada.'],
    x: 'lg:left-1159 lg:gap-24',
  },
]

/** Marca em verde e coral, usada só neste estudo de hero. */
function MarcaAlternativa() {
  return (
    <span className='inline-flex items-center gap-14'>
      <svg
        aria-hidden='true'
        viewBox='0 0 52 44'
        fill='none'
        strokeWidth='4.2'
        strokeLinecap='round'
        className='w-42 lg:w-53'
      >
        <path
          d='M27 41C10 31 2 23 2 14 2 7 7 2 13 2c9 0 14 9 14 17 0 5-3 9-7 9'
          stroke='#1a9f83'
        />
        <path
          d='M27 41c15-9 23-17 23-27 0-7-5-12-11-12-6 0-12 5-12 12 0 6 4 10 9 12'
          stroke='#f0706a'
        />
      </svg>
      <span className='fs-25 lg:fs-37.5 leading-none font-semibold tracking-[-0.03em] text-[#04202c]'>
        Conecta<span className='text-[#168a74] lg:text-[#1a9f83]'>TEA</span>
      </span>
    </span>
  )
}

export function HeroAlternativo() {
  useTitulo('Uma rede de possibilidades')
  const avisar = useAviso()
  return (
    <div
      className='relative bg-[#fdfefe] lg:min-h-941 lg:overflow-hidden lg:bg-[image:var(--fundo)] lg:bg-[length:100%_auto] lg:bg-no-repeat'
      style={{ '--fundo': `url(${fundo})` } as React.CSSProperties}
    >
      <LinkPular />
      <header className='relative mx-auto flex h-76 items-center px-18 lg:h-83 lg:w-1672 lg:pr-91 lg:pl-95'>
        <Link
          to={rotas.home}
          aria-label='ConectaTEA, página inicial'
          className='rd-10'
        >
          <MarcaAlternativa />
        </Link>
        <nav
          aria-label='Site'
          className='ml-79 hidden lg:-mt-1 lg:block'
        >
          <ul className='fs-16.75 flex gap-45 tracking-[-0.02em] text-[#41535f]'>
            {links.map(([rotulo, ancora]) => (
              <li key={rotulo}>
                <Link
                  to={rotas.homeAmpliada + ancora}
                  className='block py-10 whitespace-nowrap hover:text-[#0f7f6b]'
                >
                  {rotulo}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type='button'
          aria-label='Buscar no site'
          onClick={() =>
            avisar('A busca do site entra junto com a central de conteúdos.')
          }
          className='mr-23 ml-auto hidden size-44 place-items-center rounded-full text-[#41535f] hover:bg-[#eaf6f3] lg:grid'
        >
          <Search
            aria-hidden='true'
            className='size-26'
            strokeWidth={1.8}
          />
        </button>
        <Link
          to={rotas.login}
          className='fs-16 rd-14 shadow-card ml-auto flex h-44 items-center justify-center bg-white px-16 text-[#04202c] transition-colors hover:text-[#0f7f6b] lg:ml-0 lg:h-51 lg:w-114 lg:px-0'
        >
          Entrar
        </Link>
        <Link
          to={rotas.registro}
          className='fs-16 rd-14 hover:shadow-lift ml-10 hidden h-51 w-163 items-center justify-center bg-[linear-gradient(100deg,#128570,#1a9c82)] font-semibold text-white transition hover:brightness-92 sm:flex'
        >
          Criar conta
        </Link>
      </header>

      <main
        id='conteudo'
        tabIndex={-1}
        className='relative mx-auto px-18 outline-none lg:h-858 lg:w-1672 lg:px-97'
      >
        <section
          aria-labelledby='titulo-alt'
          className='animate-surgir pt-20 lg:pt-54'
        >
          <p className='fs-14.5 inline-flex min-h-39 items-center gap-11 rounded-full bg-[#e2edfc] px-15 text-[#2f6178] lg:tracking-[-0.02em]'>
            <HeartIcon className='size-21 shrink-0 text-[#4b9fb4]' />
            Mais que uma plataforma, uma rede de possibilidades
          </p>
          <h1
            id='titulo-alt'
            className='fs-37 lg:fs-62 mt-18 leading-[1.06] font-extrabold tracking-[-0.03em] text-[#04202c] lg:mt-22 lg:leading-62.25'
          >
            <Linhas>
              {[
                'Conectando cuidado,',
                'evolução e acolhimento',
                'no acompanhamento',
              ]}
            </Linhas>{' '}
            <span className='lg:block'>
              do <span className='text-[#168a74] lg:text-[#22ab8c]'>TEA</span>
            </span>
          </h1>
          <p className='fs-18.5 lg:fs-20.25 mt-18 leading-[1.45] text-[#4a5b67] lg:mt-20 lg:leading-29.5'>
            <Linhas>
              {[
                'Uma plataforma completa para unir famílias e profissionais',
                'em uma jornada de desenvolvimento mais leve, organizada',
                'e com mais possibilidades.',
              ]}
            </Linhas>
          </p>
          <ul className='mt-26 grid gap-20 sm:grid-cols-2 lg:mt-35 lg:flex lg:gap-21'>
            {perfis.map((p) => (
              <li
                key={p.rotulo}
                className={p.largura}
              >
                <Link
                  to={p.para}
                  className={cx(
                    'group fs-18.75 rd-18 hover:shadow-lift flex h-71 items-center justify-center gap-16 font-semibold text-white transition duration-200 hover:brightness-95 lg:tracking-[-0.02em]',
                    p.cor,
                  )}
                >
                  <p.icone className='size-34' />
                  {p.rotulo}
                  <ChevronRight
                    aria-hidden='true'
                    className='ml-3 size-24 transition-transform group-hover:translate-x-3'
                  />
                </Link>
                <p className='fs-15.5 mt-10 leading-21 text-[#51626d] lg:tracking-[-0.015em]'>
                  <Linhas>{p.texto}</Linhas>
                </p>
              </li>
            ))}
          </ul>
        </section>
        <img
          src={arte}
          alt='Mãe, criança e profissional olham juntos para um notebook. Atrás, o painel do ConectaTEA mostra a evolução por área, a rotina da semana e o plano do dia.'
          className='rd-24 mt-28 w-full lg:sr-only'
        />
        <section
          aria-label='Benefícios'
          className='rd-26 shadow-card relative z-1 my-24 bg-white p-22 lg:absolute lg:top-715 lg:left-79 lg:my-0 lg:h-143 lg:w-1514 lg:p-0'
        >
          <ul className='grid gap-22 sm:grid-cols-2 lg:block'>
            {beneficios.map((b) => (
              <li
                key={b.titulo[0]}
                className={cx(
                  'flex items-start gap-16 lg:absolute lg:top-21',
                  b.x,
                )}
              >
                <span
                  aria-hidden='true'
                  className={cx(
                    'grid size-60 shrink-0 place-items-center rounded-full lg:size-69',
                    b.cor,
                  )}
                >
                  <b.icone
                    className='size-[56%]'
                    strokeWidth={2}
                  />
                </span>
                <div
                  className={
                    b.titulo.length + b.texto.length > 3
                      ? 'lg:pt-6'
                      : 'lg:pt-14'
                  }
                >
                  <h2 className='fs-18.25 leading-21.5 font-bold tracking-[-0.025em] text-[#04202c]'>
                    <Linhas>{b.titulo}</Linhas>
                  </h2>
                  <p className='fs-15.5 mt-6 leading-20.5 text-[#51626d]'>
                    <Linhas>{b.texto}</Linhas>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <img
          src={frase}
          alt='Juntos por mais conquistas'
          className='hidden lg:absolute lg:top-609 lg:left-1470 lg:z-2 lg:block lg:w-185 lg:max-w-none'
        />
      </main>
    </div>
  )
}
