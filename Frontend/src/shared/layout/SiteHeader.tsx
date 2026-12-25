import { Menu, Search, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { BotaoLink } from '~/shared/ui'
import { useAviso } from '~/shared/ui/useAviso'
import { Marca } from './Marca'
import { linksDoSite } from './linksDoSite'

/** Medidas do cabeçalho em cada quadro do design. */
const medidas = {
  home: {
    barra: 'lg:h-95 rounded-b-[2.6rem]',
    interno: 'lg:pl-77 lg:pr-54',
    marca: ['lg:size-67', 'lg:fs-45'],
    nav: 'lg:ml-92 lg:fs-19 lg:gap-x-49',
    busca: 'lg:mr-24',
    botoes: 'lg:h-53 lg:fs-19.5 lg:rounded-[1rem]',
    entrar: 'lg:w-139',
    criar: 'lg:w-173',
  },
  ampliada: {
    barra: 'lg:h-158 rounded-b-[4rem]',
    interno: 'lg:pl-73 lg:pr-54 lg:pt-51',
    marca: ['lg:size-76', 'lg:fs-50.5'],
    nav: 'lg:ml-109 lg:mt-10 lg:fs-19.25 lg:gap-x-52',
    busca: 'lg:mr-29',
    botoes: 'lg:h-64 lg:fs-20.5 lg:rounded-[1.4rem]',
    entrar: 'lg:w-138',
    criar: 'lg:w-173',
  },
  registro: {
    barra: 'lg:h-74 rounded-b-[2rem]',
    interno: 'lg:pl-67 lg:pr-35',
    marca: ['lg:size-54', 'lg:fs-36.5'],
    nav: 'lg:ml-105 lg:fs-15.5 lg:gap-x-38',
    busca: 'lg:mr-12',
    botoes: 'lg:h-44 lg:fs-16 lg:rounded-[.7rem]',
    entrar: 'lg:w-91',
    criar: 'lg:w-136',
  },
  recuperar: {
    barra: 'lg:h-86 rounded-b-[2.6rem]',
    interno: 'lg:pl-66 lg:pr-46 lg:pt-4',
    marca: ['lg:size-59', 'lg:fs-39'],
    nav: 'lg:ml-84 lg:fs-17 lg:gap-x-44',
    busca: 'lg:mr-19',
    botoes: 'lg:h-48 lg:fs-17 lg:rounded-[.95rem]',
    entrar: 'lg:w-124',
    criar: 'lg:w-148',
  },
} as const

export function SiteHeader({
  quadro,
  blog = false,
  larguraClassName = 'lg:w-1672',
}: {
  quadro: keyof typeof medidas
  blog?: boolean
  larguraClassName?: string
}) {
  const [aberto, setAberto] = useState(false)
  const avisar = useAviso()
  const m = medidas[quadro]
  const links = blog
    ? [...linksDoSite, ['Blog', '#recursos'] as const]
    : linksDoSite

  return (
    <header
      className={cx(
        'shadow-header sticky top-0 z-30 bg-white/95 backdrop-blur-sm lg:relative',
        m.barra,
      )}
    >
      <div
        className={cx(
          'mx-auto flex h-72 items-center px-16 lg:h-full',
          larguraClassName,
          m.interno,
        )}
      >
        <Link
          to={rotas.home}
          aria-label='ConectaTEA, página inicial'
          className='rd-12'
        >
          <Marca
            simboloClassName={cx('size-46', m.marca[0])}
            textoClassName={cx('fs-25 ml-9 lg:mt-7', m.marca[1])}
          />
        </Link>
        <nav
          id='menu-do-site'
          aria-label='Site'
          className={cx(
            'border-line shadow-lift absolute inset-x-0 top-full border-t bg-white p-16 lg:static lg:block lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none',
            !aberto && 'hidden',
          )}
        >
          <ul
            className={cx(
              'fs-17 grid text-[#1f219c] lg:flex lg:tracking-[-0.02em]',
              m.nav,
            )}
          >
            {links.map(([rotulo, ancora]) => (
              <li key={rotulo}>
                <Link
                  to={rotas.home + ancora}
                  onClick={() => setAberto(false)}
                  className='hover:text-primary block rounded-md py-11 whitespace-nowrap transition-colors lg:py-4'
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
          className={cx(
            'rd-12 hover:text-primary ml-auto hidden size-44 place-items-center text-[#1f219c] transition-colors hover:bg-[#eef5ff] lg:grid',
            m.busca,
          )}
        >
          <Search
            aria-hidden='true'
            className='size-24'
          />
        </button>
        <div className='ml-auto flex gap-8 lg:ml-0 lg:gap-14'>
          <BotaoLink
            to={rotas.login}
            variante='contorno'
            className={cx(
              'fs-15.5 rd-12 border-primary h-44 px-14 sm:px-20 lg:px-0',
              m.botoes,
              m.entrar,
            )}
          >
            Entrar
          </BotaoLink>
          <BotaoLink
            to={rotas.registro}
            variante='teal'
            className={cx(
              'fs-15.5 rd-12 h-44 !bg-[linear-gradient(100deg,#00a89d,#00968c)] px-18 !font-medium max-sm:hidden lg:px-0',
              m.botoes,
              m.criar,
            )}
          >
            Criar conta
          </BotaoLink>
        </div>
        <button
          type='button'
          aria-expanded={aberto}
          aria-controls='menu-do-site'
          onClick={() => setAberto((v) => !v)}
          className='rd-12 text-navy ml-4 grid size-44 place-items-center lg:hidden'
        >
          {aberto ? <X className='size-24' /> : <Menu className='size-24' />}
          <span className='sr-only'>
            {aberto ? 'Fechar menu' : 'Abrir menu'}
          </span>
        </button>
      </div>
    </header>
  )
}
