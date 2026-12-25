import { Lock, Pencil, Pin, PinOff } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { Avatar, Cartao, Etiqueta } from '~/shared/ui'
import { DuoIcon } from '~/shared/ui/icones'
import type { Anotacao } from '../../domain/anotacao'
import { VersoesAnteriores } from './VersoesAnteriores'

const botaoRedondo =
  'z-1 -mr-6 grid size-44 shrink-0 place-items-center rounded-full transition-colors hover:bg-[#e6f0ff]'

export function CartaoDeAnotacao({
  anotacao,
  nova,
  fixada,
  inteira,
  aoFixar,
  aoAlternar,
  aoEditar,
}: {
  anotacao: Anotacao
  /** Acabou de ser criada: chega com um brilho. */
  nova: boolean
  fixada: boolean
  inteira: boolean
  aoFixar: () => void
  aoAlternar: () => void
  aoEditar: () => void
}) {
  const privada = anotacao.visibilidade === 'Privada'
  return (
    <Cartao
      aria-label={anotacao.titulo}
      className={cx(
        'linha-interativa rd-20 animate-surgir relative py-13 pr-14 pl-18 lg:py-16 lg:pr-18 lg:pl-24',
        nova && 'animate-novo',
      )}
    >
      {/* A faixa lateral deixa anotacao visibilidade clara antes da leitura. */}
      <span
        aria-hidden='true'
        className={cx(
          'absolute inset-y-14 left-0 w-5 rounded-r-full transition-colors duration-500',
          privada ? 'bg-[#a673f2]' : 'bg-[#12a698]',
        )}
      />
      <div className='flex items-center gap-12'>
        <Avatar
          src={anotacao.foto}
          className='size-44 lg:size-50'
        />
        <div className='min-w-0 flex-1'>
          <p className='fs-15.5 text-navy truncate leading-20 font-semibold'>
            {anotacao.autor}
          </p>
          <p className='fs-14 truncate leading-19'>
            <span className='max-sm:hidden'>{anotacao.area} · </span>
            {anotacao.quando.replace(/\s+•\s+/, ', ')}
          </p>
        </div>
        <Etiqueta
          tom={privada ? 'roxo' : 'teal'}
          className='fs-14 h-32 gap-7 px-11 lg:px-14'
        >
          {privada ? (
            <Lock
              aria-hidden='true'
              className='size-15'
              strokeWidth={2.6}
            />
          ) : (
            <DuoIcon className='size-18' />
          )}
          <span className='max-sm:sr-only'>{anotacao.visibilidade}</span>
        </Etiqueta>
        {anotacao.podeEditar && (
          <button
            type='button'
            aria-label={`Editar: ${anotacao.titulo}`}
            onClick={aoEditar}
            className={cx(botaoRedondo, 'text-[#6a73ae]')}
          >
            <Pencil
              aria-hidden='true'
              className='size-19'
            />
          </button>
        )}
        <button
          type='button'
          aria-pressed={fixada}
          aria-label={`Fixar no topo: ${anotacao.titulo}`}
          onClick={aoFixar}
          className={cx(
            botaoRedondo,
            fixada ? 'text-primary' : 'text-[#6a73ae]',
          )}
        >
          {fixada ? (
            <PinOff
              aria-hidden='true'
              className='size-20'
            />
          ) : (
            <Pin
              aria-hidden='true'
              className='size-20'
            />
          )}
        </button>
      </div>
      <h2 className='fs-17.5 mt-9 leading-23'>
        <button
          type='button'
          aria-expanded={inteira}
          onClick={aoAlternar}
          className='text-left after:absolute after:inset-0'
        >
          {anotacao.titulo}
        </button>
      </h2>
      <p
        className={cx(
          'fs-15.5 mt-3 leading-22',
          !inteira && 'line-clamp-2 lg:line-clamp-none',
        )}
      >
        {anotacao.texto.join(' ')}
      </p>
      {!privada && anotacao.alterada && (
        <VersoesAnteriores anotacao={anotacao} />
      )}
      {anotacao.temas.length > 0 && (
        <ul
          aria-label='Temas'
          className={cx(
            'mt-10 flex flex-wrap gap-8',
            !inteira && 'max-lg:hidden',
          )}
        >
          {anotacao.temas.map((t) => (
            <li key={t.nome}>
              <Etiqueta
                tom={t.tom}
                className='fs-14 h-28 px-12'
              >
                {t.nome}
              </Etiqueta>
            </li>
          ))}
        </ul>
      )}
    </Cartao>
  )
}
