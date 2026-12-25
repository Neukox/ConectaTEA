import { Bell, CircleHelp } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router'
import fundoProf from '~/assets/bg/app-prof.webp'
import fundoResp from '~/assets/bg/app-resp.webp'
import lateralProf from '~/assets/bg/side-prof.webp'
import lateralResp from '~/assets/bg/side-resp.webp'
import coracaoProf from '~/assets/decor/coracao-prof.webp'
import coracaoResp from '~/assets/decor/coracao-resp.webp'
import { useSimulacao } from '~/shared/application/simulacao'
import { rotas } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import { cx } from '~/shared/lib/cx'
import { Busca } from './Busca'
import { useConta } from './conta'
import { LinkPular } from './LinkPular'
import { FaixaDaSimulacao } from './FaixaDaSimulacao'
import { linksDoSite } from './linksDoSite'
import { Marca } from './Marca'
import { MenuDeBaixo } from './MenuDeBaixo'
import { ehPainel, menus } from './menus'
import { MenuUsuario } from './MenuUsuario'

/** Estrutura das áreas logadas: cabeçalho, menu lateral com o Capi e conteúdo. */
export function AppShell({
  perfil,
  capi,
  folgado = false,
  mostrarCoracao = true,
  children,
}: {
  perfil: Perfil
  /** Balão e ilustração do rodapé do menu lateral. */
  capi: ReactNode
  /** Menu com mais respiro, usado no detalhe da criança do responsável. */
  folgado?: boolean
  mostrarCoracao?: boolean
  children: ReactNode
}) {
  const prof = perfil === 'profissional'
  const { abrirAjuda, novas } = useConta()
  const { ativa } = useSimulacao()

  return (
    <div
      className={cx(
        ativa ? '[--faixa:2.75rem]' : '[--faixa:0px]',
        'relative min-h-dvh bg-[#f3f9ff] bg-[length:100%_auto] bg-no-repeat lg:bg-fixed',
        !prof &&
          '[--color-body:#6169b4] [--color-ink:#1d1fa0] [--color-navy:#030391]',
      )}
      style={{ backgroundImage: `url(${prof ? fundoProf : fundoResp})` }}
    >
      <LinkPular />
      <FaixaDaSimulacao />

      <header
        className={cx(
          'shadow-header sticky top-(--faixa) z-20 flex h-58 items-center rounded-b-[1.75rem] bg-white/95 px-16 backdrop-blur-sm lg:px-0',
          prof ? 'lg:h-76' : 'lg:h-66',
        )}
      >
        <Link
          to={prof ? rotas.prof.dashboard : rotas.resp.dashboard}
          aria-label='ConectaTEA, ir para o dashboard'
          className={cx(
            'rd-12',
            prof ? 'lg:ml-41' : folgado ? 'lg:ml-37' : 'lg:ml-31',
          )}
        >
          <Marca
            simboloClassName={
              prof ? 'size-38 lg:size-53 lg:-mt-6' : 'size-38 lg:size-46'
            }
            textoClassName={
              prof
                ? 'fs-21 ml-7 max-lg:in-[[data-letra-grande]]:fs-18 lg:fs-34.25 lg:ml-10'
                : 'fs-21 ml-6 max-lg:in-[[data-letra-grande]]:fs-18 lg:fs-28 lg:ml-9'
            }
          />
        </Link>
        {prof ? (
          <>
            <nav
              aria-label='Site'
              className='ml-auto hidden lg:ml-113 lg:block'
            >
              <ul className='fs-16.25 flex gap-x-39 font-normal tracking-[-0.03em] text-[#25278f]'>
                {linksDoSite.map(([rotulo, ancora]) => (
                  <li key={ancora}>
                    <Link
                      to={rotas.home + ancora}
                      className='hover:text-primary rounded-md'
                    >
                      {rotulo}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <Busca
              perfil={perfil}
              placeholder='Buscar crianças, anotações, sessões...'
              className='ml-auto hidden h-46 w-319 lg:block'
            />
          </>
        ) : (
          <Busca
            perfil={perfil}
            placeholder='Buscar crianças, profissionais, sessões, anotações...'
            className='ml-auto hidden h-42 w-594 lg:absolute lg:left-319 lg:block'
          />
        )}
        <div
          className={cx(
            'ml-auto flex items-center',
            prof ? 'lg:mr-34 lg:ml-26' : 'lg:mr-29',
          )}
        >
          <button
            type='button'
            onClick={abrirAjuda}
            aria-label='Ajuda e treinamento'
            className='rd-12 hover:text-primary grid size-44 place-items-center text-[#23278c] lg:-ml-14'
          >
            <CircleHelp
              aria-hidden='true'
              className='size-27'
              strokeWidth={1.9}
            />
          </button>
          <Link
            to={prof ? rotas.prof.notificacoes : rotas.resp.notificacoes}
            className='rd-12 hover:text-primary relative grid size-44 place-items-center text-[#23278c] lg:-mx-8'
          >
            <Bell
              key={novas}
              aria-hidden='true'
              className={cx(
                'size-27 origin-top lg:size-29',
                novas > 0 && 'animate-sino',
              )}
              strokeWidth={1.9}
            />
            {novas > 0 && (
              <span
                key={`n${novas}`}
                aria-hidden='true'
                className='fs-12 animate-confirmar absolute top-1 right-0 grid h-18 min-w-18 place-items-center rounded-full bg-[#d92b45] px-4 font-bold text-white'
              >
                {novas}
              </span>
            )}
            <span className='sr-only'>
              {novas > 0 ? `Notificações: ${novas} novas` : 'Notificações'}
            </span>
          </Link>
          <span
            aria-hidden='true'
            className='bg-line mr-17 ml-25 hidden h-36 w-1 lg:block'
          />
          <MenuUsuario
            perfil={perfil}
            folgado={folgado}
          />
        </div>
      </header>

      <div className='lg:flex'>
        <aside
          id='menu-lateral'
          className={cx(
            'shadow-card hidden overflow-y-auto border-r border-white bg-white/95 bg-[length:100%_auto] bg-bottom bg-no-repeat lg:sticky lg:block lg:shrink-0',
            prof
              ? 'lg:top-[calc(4.75rem+var(--faixa))] lg:h-[calc(100dvh-4.75rem-var(--faixa))] lg:w-259'
              : 'lg:top-[calc(4.125rem+var(--faixa))] lg:h-[calc(100dvh-4.125rem-var(--faixa))] lg:w-284',
          )}
          style={{
            backgroundImage: `url(${prof ? lateralProf : lateralResp})`,
          }}
        >
          <div className='flex min-h-full flex-col'>
            <nav
              aria-label='Principal'
              data-treino='menu'
              className='rd-20 mx-8 mt-20 px-9 pt-10'
            >
              <ul
                className={cx(
                  'grid',
                  prof ? 'gap-5' : folgado ? 'gap-7' : 'gap-6',
                )}
              >
                {menus[perfil].map(({ para, rotulo, icone: Icon }) => (
                  <li key={para}>
                    <NavLink
                      to={para}
                      end={ehPainel(para)}
                      className={({ isActive }) =>
                        cx(
                          'fs-17.5 rd-13 flex items-center pl-18 transition-colors',
                          prof ? 'h-46' : folgado ? 'lg:fs-18 h-49' : 'h-47',
                          isActive
                            ? 'text-primary-strong bg-[linear-gradient(90deg,#e8f4ff,#e0efff)]'
                            : 'text-[#2c338f] hover:bg-[#eef6ff]',
                        )
                      }
                    >
                      <Icon
                        className='mr-24 size-27 shrink-0'
                        strokeWidth={1.9}
                      />
                      {rotulo}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <div className='mt-auto pt-24'>{capi}</div>
          </div>
        </aside>
        <main
          id='conteudo'
          tabIndex={-1}
          className='relative min-w-0 flex-1 px-16 pb-88 outline-none lg:px-0 lg:pb-24'
        >
          {mostrarCoracao && (
            <img
              src={prof ? coracaoProf : coracaoResp}
              alt=''
              className={cx(
                'pointer-events-none absolute hidden lg:block',
                prof ? 'top-16 right-14 w-82' : 'top-20 right-16 w-86',
              )}
            />
          )}
          {children}
        </main>
      </div>
      <MenuDeBaixo perfil={perfil} />
    </div>
  )
}
