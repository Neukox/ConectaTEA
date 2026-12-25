import { ChevronDown, LogOut, Settings } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import { cx } from '~/shared/lib/cx'
import { Avatar } from '~/shared/ui'
import { useConta } from './conta'
import { extras } from './menus'

const item =
  'fs-15.5 rd-10 text-ink flex items-center gap-12 px-12 py-11 font-medium hover:bg-[#eef6ff]'

export function MenuUsuario({
  perfil,
  folgado,
}: {
  perfil: Perfil
  folgado: boolean
}) {
  const [aberto, setAberto] = useState(false)
  const raiz = useRef<HTMLDivElement>(null)
  const { usuario, sair } = useConta()
  const prof = perfil === 'profissional'

  useEffect(() => {
    if (!aberto) return
    const fechar = (e: Event) => {
      if (
        e instanceof KeyboardEvent
          ? e.key === 'Escape'
          : !raiz.current?.contains(e.target as Node)
      )
        setAberto(false)
    }
    document.addEventListener('pointerdown', fechar)
    document.addEventListener('keydown', fechar)
    return () => {
      document.removeEventListener('pointerdown', fechar)
      document.removeEventListener('keydown', fechar)
    }
  }, [aberto])

  return (
    <div
      ref={raiz}
      className='relative'
    >
      <button
        type='button'
        aria-expanded={aberto}
        aria-controls='menu-usuario'
        onClick={() => setAberto((v) => !v)}
        className='rd-14 flex items-center text-left'
      >
        {usuario.foto ? (
          <Avatar
            src={usuario.foto}
            className='size-40 lg:size-52'
          />
        ) : (
          <span
            aria-hidden='true'
            className='fs-20 grid size-43 place-items-center rounded-full bg-[#078f93] font-medium text-white'
          >
            {usuario.nome[0]}
          </span>
        )}
        <span
          className={cx(
            'hidden md:block',
            prof ? 'ml-13 w-150' : folgado ? 'ml-14 w-172' : 'ml-14 w-143',
          )}
        >
          <span className='fs-16.5 block leading-21 font-semibold whitespace-nowrap text-[#10106b]'>
            {usuario.nome}
          </span>
          <span
            className={cx('block leading-20', prof ? 'fs-15.25' : 'fs-15.5')}
          >
            {usuario.papel}
          </span>
        </span>
        <span className='sr-only'>Abrir menu da conta</span>
        <ChevronDown
          aria-hidden='true'
          strokeWidth={2.8}
          className={cx(
            'ml-5 size-19 text-[#10106b] transition-transform',
            !prof && 'lg:ml-9',
            aberto && 'rotate-180',
          )}
        />
      </button>
      {aberto && (
        <div
          id='menu-usuario'
          className='rd-16 animate-surgir border-line shadow-lift absolute top-full right-0 z-30 mt-10 w-230 border bg-white p-8'
        >
          {extras[perfil].map(({ para, rotulo, icone: Icon }) => (
            <Link
              key={para}
              to={para}
              onClick={() => setAberto(false)}
              className={item}
            >
              <Icon
                aria-hidden='true'
                className='size-19'
              />
              {rotulo}
            </Link>
          ))}
          {prof && (
            <Link
              to={rotas.prof.configuracoes}
              onClick={() => setAberto(false)}
              className={item}
            >
              <Settings
                aria-hidden='true'
                className='size-19'
              />
              Configurações
            </Link>
          )}
          <button
            type='button'
            onClick={sair}
            className={cx(item, 'w-full text-left')}
          >
            <LogOut
              aria-hidden='true'
              className='size-19'
            />
            Sair
          </button>
        </div>
      )}
    </div>
  )
}
