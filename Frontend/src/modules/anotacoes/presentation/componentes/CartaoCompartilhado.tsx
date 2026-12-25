import { cx } from '~/shared/lib/cx'
import { noDia } from '~/shared/lib/datas'
import { Avatar, Etiqueta, Linhas, SetaCircular } from '~/shared/ui'
import { BotaoOuvir } from '~/shared/ui/BotaoOuvir'
import type { useVoz } from '~/shared/voz'
import {
  textoDaAnotacao,
  type AnotacaoCompartilhada,
} from '../../domain/anotacao'
import { VersoesAnteriores } from './VersoesAnteriores'

const alturas = [
  'lg:min-h-106',
  'lg:min-h-112',
  'lg:min-h-111',
  'lg:min-h-104',
  'lg:min-h-108',
]

/** O que a família lê, com opção de ouvir o texto. */
export function CartaoCompartilhado({
  anotacao,
  posicao,
  aberta,
  aoAlternar,
  voz,
}: {
  anotacao: AnotacaoCompartilhada
  /** Lugar na lista. */
  posicao: number
  aberta: boolean
  aoAlternar: () => void
  voz: ReturnType<typeof useVoz>
}) {
  return (
    <article
      data-treino={posicao === 0 ? 'anotacao' : undefined}
      className={cx(
        'group cartao rd-20 hover:shadow-lift relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-12 gap-y-6 p-14 transition-shadow lg:flex lg:flex-nowrap lg:gap-0 lg:py-0 lg:pr-18 lg:pl-18',
        aberta ? 'lg:pb-16' : alturas[posicao % alturas.length],
      )}
    >
      <Avatar
        src={anotacao.foto}
        className='size-46 lg:mt-11 lg:size-74'
      />
      <div className='lg:mt-25 lg:ml-25 lg:w-238'>
        <p className='fs-17 text-navy leading-23 font-semibold'>
          {anotacao.autor}
        </p>
        <p className='fs-15.25 leading-20'>{anotacao.area}</p>
      </div>
      <div className='lg:border-line col-span-3 min-w-0 max-lg:order-3 lg:mt-13 lg:min-h-78 lg:flex-1 lg:border-l lg:pl-21'>
        <h2 className='fs-17.25 leading-20 lg:-mt-5'>
          <button
            type='button'
            aria-expanded={aberta}
            onClick={aoAlternar}
            className='text-left after:absolute after:inset-0'
          >
            {anotacao.titulo}
          </button>
        </h2>
        <p
          className={cx(
            'fs-15.5 lg:fs-15 mt-2 leading-21 lg:mt-1 lg:leading-18.5',
            !aberta && 'line-clamp-2',
          )}
        >
          <Linhas>{anotacao.texto}</Linhas>
        </p>
        {aberta && (
          <p className='fs-15 animate-surgir mt-8 leading-22'>
            Compartilhada por {anotacao.autor} ({anotacao.area}){' '}
            {noDia(anotacao.dia)}, às {anotacao.hora}.
          </p>
        )}
        {aberta && anotacao.alterada && (
          <VersoesAnteriores anotacao={anotacao} />
        )}
        {aberta && (
          <BotaoOuvir
            voz={voz}
            texto={textoDaAnotacao(anotacao)}
            data-treino='ouvir'
            className='fs-15.5 text-primary-strong relative z-1 mt-10 h-46 rounded-full bg-[#e2efff] px-18 hover:bg-[#cfe2ff]'
          />
        )}
        <ul
          aria-label='Temas'
          className={cx(
            'mt-8 flex flex-wrap gap-8 lg:mt-3',
            !aberta && 'max-lg:hidden',
          )}
        >
          {anotacao.temas.map((t) => (
            <li key={t.nome}>
              <Etiqueta
                tom={t.tom}
                className='fs-13.25 h-27 px-15'
              >
                {t.nome}
              </Etiqueta>
            </li>
          ))}
        </ul>
      </div>
      <p className='fs-14.5 lg:fs-15 leading-22 lg:mt-13 lg:mr-19'>
        {anotacao.dia}
        <span
          aria-hidden='true'
          className='mx-9'
        >
          •
        </span>
        {anotacao.hora}
      </p>
      <SetaCircular
        className={cx(
          'ml-auto size-43 border-none !bg-[#e4f0fe] transition-transform duration-300 max-lg:hidden lg:mt-28',
          aberta && 'rotate-90',
        )}
      />
    </article>
  )
}
