import { Check, CirclePlay, RotateCcw } from 'lucide-react'
import { Capi } from '~/shared/capi/Capi'
import type { Perfil } from '~/shared/domain/perfil'
import { cx } from '~/shared/lib/cx'
import { Botao } from '~/shared/ui'
import { ConfortoDeUso } from '~/shared/ui/ConfortoDeUso'
import { Painel } from '~/shared/ui/Painel'
import { explicacoes } from '../conteudo/roteiros'
import { useLicoes } from '../licoes'
import { Estrelas } from './Estrelas'

export function Ajuda({
  perfil,
  pathname,
  feitas,
  aoComecar,
  aoApresentar,
  aoFechar,
}: {
  perfil: Perfil
  pathname: string
  feitas: string[]
  aoComecar: (id: string) => void
  aoApresentar: () => void
  aoFechar: () => void
}) {
  const tela = explicacoes[pathname]
  const lista = useLicoes()[perfil]
  const prontas = lista.filter((m) => feitas.includes(m.id)).length
  return (
    <Painel
      titulo='Ajuda do Capi'
      aoFechar={aoFechar}
    >
      {tela && (
        <section className='rd-18 flex items-center gap-14 bg-[linear-gradient(110deg,#e6f2ff,#e4f8f5)] py-12 pr-16 pl-12'>
          <Capi
            gesto='acenar'
            className='w-84 shrink-0'
          />
          <div>
            <p className='fs-14 text-teal-strong font-semibold'>Você está em</p>
            <h3 className='fs-18 leading-23'>{tela.titulo}</h3>
            <p className='fs-15.5 text-ink mt-3 leading-21'>{tela.texto}</p>
            {tela.licao && (
              <button
                type='button'
                onClick={() => aoComecar(tela.licao!)}
                className='fs-15.5 text-primary-strong mt-4 inline-flex min-h-44 items-center gap-8 font-semibold underline underline-offset-3'
              >
                <CirclePlay
                  aria-hidden='true'
                  className='size-20'
                />
                Me mostre na prática
              </button>
            )}
          </div>
        </section>
      )}
      <div className='mt-18 flex items-center gap-12'>
        <h3 className='fs-18 flex-1'>Treinamento</h3>
        <span className='fs-14.5 text-teal-strong font-semibold'>
          {prontas} de {lista.length} lições
        </span>
      </div>
      <Estrelas
        total={lista.length}
        feitas={prontas}
      />
      <Botao
        variante='suave'
        className='fs-16 rd-15 mt-12 h-52 w-full gap-10'
        onClick={aoApresentar}
      >
        <CirclePlay
          aria-hidden='true'
          className='size-22'
        />
        Fazer a visita guiada com o Capi
      </Botao>
      <ul className='mt-10 grid gap-8'>
        {lista.map((m) => {
          const feita = feitas.includes(m.id)
          return (
            <li key={m.id}>
              <button
                type='button'
                onClick={() => aoComecar(m.id)}
                className='linha-interativa rd-16 border-line flex w-full items-center gap-14 border px-14 py-11 text-left'
              >
                <span
                  aria-hidden='true'
                  className={cx(
                    'grid size-40 shrink-0 place-items-center rounded-full',
                    feita
                      ? 'bg-[#0b8a7f] text-white'
                      : 'text-primary bg-[#e2efff]',
                  )}
                >
                  {feita ? (
                    <Check
                      className='size-22'
                      strokeWidth={3}
                    />
                  ) : (
                    <CirclePlay className='size-23' />
                  )}
                </span>
                <span className='min-w-0 flex-1'>
                  <span className='fs-16.5 text-navy block leading-22 font-semibold'>
                    {m.titulo}
                  </span>
                  <span className='fs-14.5 block leading-20'>{m.resumo}</span>
                </span>
                {feita && (
                  <span className='fs-14 text-primary-strong inline-flex items-center gap-6 font-medium'>
                    <RotateCcw
                      aria-hidden='true'
                      className='size-16'
                    />
                    Rever
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ul>
      <ConfortoDeUso className='mt-18' />
    </Painel>
  )
}
