import { CircleHelp, Ellipsis, LogOut, Search } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { buscaDe } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import { cx } from '~/shared/lib/cx'
import { ConfortoDeUso } from '~/shared/ui/ConfortoDeUso'
import { Painel } from '~/shared/ui/Painel'
import { useConta } from './conta'
import { ehPainel, extras, menus, principais } from './menus'

/** Menu do celular e do tablet: sempre visível, perto do polegar. */
export function MenuDeBaixo({ perfil }: { perfil: Perfil }) {
  const [mais, setMais] = useState(false)
  const { pathname } = useLocation()
  const { abrirAjuda, sair } = useConta()
  const navegar = useNavigate()
  const fixos = principais[perfil]
  const outros = [
    { para: buscaDe[perfil], rotulo: 'Buscar', icone: Search },
    ...menus[perfil].filter((m) => !fixos.some(([para]) => para === m.para)),
    ...extras[perfil],
  ]
  const ativo = fixos.findIndex(([para]) =>
    ehPainel(para) ? pathname === para : pathname.startsWith(para),
  )
  const posicao = ativo < 0 ? 4 : ativo
  const item =
    'fs-13 relative flex h-62 flex-col items-center justify-center gap-3 font-semibold transition-colors duration-200'

  return (
    <>
      <nav
        aria-label='Menu'
        data-treino='menu'
        className='fixed inset-x-0 bottom-0 z-20 rounded-t-[1.4rem] bg-white/97 px-6 pb-[env(safe-area-inset-bottom)] shadow-[0_-0.25rem_1.5rem_rgb(62_118_214/0.16)] backdrop-blur-sm lg:hidden'
      >
        <div className='relative mx-auto grid max-w-640 grid-cols-5'>
          <span
            aria-hidden='true'
            className='absolute top-6 left-0 grid h-32 w-1/5 place-items-center transition-transform duration-300 ease-out'
            style={{ transform: `translateX(${posicao * 100}%)` }}
          >
            <span className='h-32 w-56 rounded-full bg-[#dcebff]' />
          </span>
          {fixos.map(([para, rotulo], i) => {
            const Icon = menus[perfil].find((m) => m.para === para)!.icone
            return (
              <Link
                key={para}
                to={para}
                aria-current={i === ativo ? 'page' : undefined}
                className={cx(
                  item,
                  i === ativo ? 'text-primary-strong' : 'text-[#4a5296]',
                )}
              >
                <Icon
                  className='size-25'
                  strokeWidth={i === ativo ? 2.4 : 2}
                />
                {rotulo}
              </Link>
            )
          })}
          <button
            type='button'
            aria-haspopup='dialog'
            aria-expanded={mais}
            onClick={() => setMais(true)}
            className={cx(
              item,
              ativo < 0 ? 'text-primary-strong' : 'text-[#4a5296]',
            )}
          >
            <Ellipsis
              aria-hidden='true'
              className='size-25'
              strokeWidth={2.4}
            />
            Mais
          </button>
        </div>
      </nav>
      {mais && (
        <Painel
          titulo='Mais opções'
          aoFechar={() => setMais(false)}
        >
          <ul className='grid grid-cols-2 gap-10 sm:grid-cols-3'>
            {[
              ...outros.map((o) => ({ ...o, acao: () => navegar(o.para) })),
              {
                para: 'ajuda',
                rotulo: 'Ajuda e treino',
                icone: CircleHelp,
                acao: abrirAjuda,
              },
              { para: 'sair', rotulo: 'Sair', icone: LogOut, acao: sair },
            ].map((o, i) => (
              <li
                key={o.para}
                className='animate-surgir'
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <button
                  type='button'
                  aria-current={o.para === pathname ? 'page' : undefined}
                  onClick={() => {
                    setMais(false)
                    o.acao()
                  }}
                  className={cx(
                    'rd-18 fs-16 flex h-full min-h-88 w-full flex-col items-start justify-between gap-8 p-14 text-left font-semibold transition-transform active:scale-97',
                    o.para === pathname
                      ? 'text-primary-strong bg-[#dcebff]'
                      : 'text-navy bg-[#f2f7ff]',
                  )}
                >
                  <o.icone
                    className='text-primary size-27'
                    strokeWidth={2}
                  />
                  {o.rotulo}
                </button>
              </li>
            ))}
          </ul>
          <ConfortoDeUso className='mt-14' />
        </Painel>
      )}
    </>
  )
}
