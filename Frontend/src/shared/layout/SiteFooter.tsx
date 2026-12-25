import { Link } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from '~/shared/ui/icones'
import { useAviso } from '~/shared/ui/useAviso'
import { Marca } from './Marca'
import { linksDoSite } from './linksDoSite'

const redes = [
  ['Instagram', InstagramIcon],
  ['YouTube', YoutubeIcon],
  ['LinkedIn', LinkedinIcon],
] as const

export function RedesSociais({
  className,
  iconeClassName,
}: {
  className?: string
  iconeClassName: string
}) {
  const avisar = useAviso()
  return (
    <ul className={cx('flex', className)}>
      {redes.map(([nome, Icon]) => (
        <li key={nome}>
          <button
            type='button'
            aria-label={`${nome} do ConectaTEA`}
            onClick={() =>
              avisar(
                `O endereço do ${nome} será ligado quando o perfil existir.`,
              )
            }
            className='rd-10 hover:text-primary grid size-44 place-items-center text-[#3c479f] transition-colors'
          >
            <Icon className={iconeClassName} />
          </button>
        </li>
      ))}
    </ul>
  )
}

/** Rodapé compacto da recuperação de senha. */
export function SiteFooterCompacto() {
  return (
    <footer className='rounded-t-[3rem] bg-white/95'>
      <div className='mx-auto flex flex-col items-center gap-16 px-16 py-24 lg:h-117 lg:w-1448 lg:flex-row lg:gap-0 lg:pt-0 lg:pr-56 lg:pb-20 lg:pl-60'>
        <Link
          to={rotas.home}
          aria-label='ConectaTEA, página inicial'
          className='rd-10'
        >
          <Marca
            simboloClassName='size-47'
            textoClassName='fs-31 ml-11'
          />
        </Link>
        <nav
          aria-label='Rodapé'
          className='lg:ml-117'
        >
          <ul className='fs-16.75 flex flex-wrap justify-center gap-x-42 text-[#1f219c] lg:tracking-[-0.02em]'>
            {[
              ...linksDoSite,
              ['Blog', '#recursos'],
              ['Contato', '#contato'],
            ].map(([r, a]) => (
              <li key={r}>
                <Link
                  to={rotas.home + a}
                  className='hover:text-primary flex min-h-44 items-center'
                >
                  {r}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <RedesSociais
          className='gap-15 lg:ml-auto'
          iconeClassName='size-31'
        />
      </div>
    </footer>
  )
}
