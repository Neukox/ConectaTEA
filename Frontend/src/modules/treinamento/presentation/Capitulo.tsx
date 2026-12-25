import { ArrowRight } from 'lucide-react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { Capi } from '~/shared/capi/Capi'
import { cx } from '~/shared/lib/cx'
import { usePreferencias } from '~/shared/lib/preferencias'
import { Botao } from '~/shared/ui'
import { useNarracao } from '~/shared/voz/useNarracao'
import { Cena } from './Cena'
import { SeloDeSimulacao } from './componentes/SeloDeSimulacao'
import type { Licao } from './conteudo/roteiros'
import { BotaoVoz, ControlesDaFala, Legenda } from './partes'

/** Passagem entre as partes da visita: o Capi conta para onde vai, e a próxima tela chega atrás. */
export function Capitulo({
  licao,
  numero,
  total,
  aoSeguir,
  aoSair,
}: {
  licao: Licao
  numero: number
  total: number
  aoSeguir: () => void
  aoSair: () => void
}) {
  const navegar = useNavigate()
  const { vozDoCapi } = usePreferencias()
  const narracao = useNarracao(licao.abertura, {
    ligada: vozDoCapi,
    espera: 500,
  })
  const { estado, palavras } = narracao
  const rota = licao.passos[0]!.rota

  useEffect(() => {
    navegar(rota)
  }, [navegar, rota])

  useEffect(() => {
    if (estado !== 'fim') return
    const seguir = window.setTimeout(aoSeguir, 500)
    return () => window.clearTimeout(seguir)
  }, [estado, aoSeguir])

  return (
    <Cena
      rotulo={`Parte ${numero} de ${total}: ${licao.titulo}`}
      aoSair={aoSair}
      className='bg-[linear-gradient(165deg,rgb(10_14_86/0.9),rgb(9_74_126/0.86))] backdrop-blur-sm'
    >
      <div className='flex items-center gap-4 px-14 pt-12 sm:px-28 sm:pt-20'>
        <SeloDeSimulacao className='mr-auto max-sm:hidden' />
        <span className='ml-auto' />
        <BotaoVoz clara />
        <button
          type='button'
          onClick={aoSair}
          className='fs-15 h-44 rounded-full px-14 font-semibold text-white hover:bg-white/15'
        >
          Encerrar visita
        </button>
      </div>
      <div className='mx-auto flex w-full max-w-900 flex-1 flex-col items-center justify-center gap-14 px-20 pb-30 sm:flex-row sm:gap-40'>
        <Capi
          fala
          gesto='explicar'
          className='animate-subir w-220 shrink-0 sm:w-330'
        />
        <div className='min-w-0 text-center sm:text-left'>
          <p className='fs-16 font-semibold text-[#8be8da]'>
            Parte {numero} de {total}
          </p>
          <h2 className='fs-32 sm:fs-46 animate-surgir mt-4 leading-[1.15] font-extrabold text-white'>
            {licao.titulo}
          </h2>
          <p
            className='fs-18.5 sm:fs-22 mt-12 leading-[1.45] font-medium'
            aria-live='polite'
          >
            <Legenda
              clara
              texto={licao.abertura}
              palavras={palavras}
            />
          </p>
          <span
            aria-hidden='true'
            className='mt-18 flex justify-center gap-6 sm:justify-start'
          >
            {Array.from({ length: total }, (_, i) => (
              <span
                key={i}
                className={cx(
                  'h-7 w-34 rounded-full',
                  i < numero - 1
                    ? 'bg-[#5fe3d3]'
                    : i === numero - 1
                      ? 'bg-white'
                      : 'bg-white/25',
                )}
              />
            ))}
          </span>
          <div className='mt-20 flex flex-wrap items-center justify-center gap-6 sm:justify-start'>
            <Botao
              variante='neutro'
              className='fs-16.5 rd-15 text-primary-strong h-52 gap-10 px-24'
              onClick={aoSeguir}
            >
              Vamos
              <ArrowRight
                aria-hidden='true'
                className='size-20'
              />
            </Botao>
            <ControlesDaFala
              clara
              narracao={narracao}
            />
          </div>
        </div>
      </div>
    </Cena>
  )
}
