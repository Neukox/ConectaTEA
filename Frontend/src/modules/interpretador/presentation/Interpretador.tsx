import { MessageCircleQuestion, ShieldCheck } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Capi } from '~/shared/capi/Capi'
import { cx } from '~/shared/lib/cx'
import { Botao } from '~/shared/ui'
import { BotaoOuvir } from '~/shared/ui/BotaoOuvir'
import { Painel } from '~/shared/ui/Painel'
import { useVoz } from '~/shared/voz'
import { textoDaLeitura, type Foco, type Leitura } from '../domain/leitura'

/** Botão que abre a explicação de um gráfico. */
export function BotaoInterpretar({
  contexto,
  className,
  children = 'O que isso significa?',
  ...props
}: {
  /** Nome do gráfico, lido por leitores de tela. */
  contexto: string
  className?: string
  children?: ReactNode
  onClick: () => void
  'data-treino'?: string
}) {
  return (
    <Botao
      variante='suave'
      aria-haspopup='dialog'
      className={cx('fs-14.5 rd-12 h-44 gap-8 px-14', className)}
      {...props}
    >
      <MessageCircleQuestion
        aria-hidden='true'
        className='size-19 shrink-0'
      />
      {children}
      <span className='sr-only'> {contexto}</span>
    </Botao>
  )
}

/**
 * O Capi explica o gráfico em frases curtas. Cada frase acende, no próprio desenho, o trecho de que
 * está falando.
 */
export function Interpretador({
  titulo,
  subtitulo,
  leituras,
  grafico,
  aoFechar,
}: {
  titulo: string
  subtitulo?: string
  leituras: Leitura[]
  grafico: (foco: Foco) => ReactNode
  aoFechar: () => void
}) {
  const [aberta, setAberta] = useState(leituras[0]!.id)
  const [indice, setIndice] = useState(0)
  const voz = useVoz()
  const leitura = leituras.find((l) => l.id === aberta) ?? leituras[0]!
  const texto = textoDaLeitura(leitura)
  const lendo = voz.falando === texto

  function perguntar(id: string) {
    voz.parar()
    setAberta(id)
    setIndice(0)
  }

  return (
    <Painel
      titulo={titulo}
      subtitulo={subtitulo}
      aoFechar={aoFechar}
      largura='sm:max-w-940'
    >
      <div className='grid gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-24'>
        <div className='rd-18 border-line self-start border px-12 pt-14 pb-8'>
          {grafico(leitura.frases[indice]?.foco ?? {})}
        </div>
        <div className='min-w-0'>
          <div
            role='group'
            aria-label='Perguntas'
            className='flex gap-8 max-sm:-mx-20 max-sm:[scrollbar-width:none] max-sm:overflow-x-auto max-sm:px-20 sm:flex-wrap'
          >
            {leituras.map((l) => (
              <button
                key={l.id}
                type='button'
                aria-pressed={l.id === aberta}
                onClick={() => perguntar(l.id)}
                className={cx(
                  'fs-15 min-h-44 shrink-0 rounded-full border px-15 font-medium transition-colors',
                  l.id === aberta
                    ? 'border-primary bg-primary text-white'
                    : 'border-line text-ink hover:border-line-strong bg-white hover:bg-[#f2f8ff]',
                )}
              >
                {l.pergunta}
              </button>
            ))}
          </div>
          <div
            className='mt-14 flex items-start gap-10'
            data-treino='leitura'
          >
            <Capi
              fala={lendo}
              gesto={lendo ? 'explicar' : 'calmo'}
              className='w-72 shrink-0 max-sm:hidden'
            />
            <ol
              key={aberta}
              aria-label={leitura.pergunta}
              className='grid min-w-0 flex-1 gap-7'
              aria-live='polite'
            >
              {leitura.frases.map((f, i) => (
                <li
                  key={f.texto}
                  className='animate-surgir'
                  style={{ animationDelay: `${i * 140}ms` }}
                >
                  <button
                    type='button'
                    aria-pressed={i === indice}
                    onClick={() => setIndice(i)}
                    className={cx(
                      'fs-16.5 rd-15 text-ink w-full border-l-4 px-14 py-10 text-left leading-23 transition-colors duration-200',
                      i === indice
                        ? 'border-[#12a698] bg-[#e4f8f4]'
                        : 'border-transparent bg-[#f4f8ff] hover:bg-[#eaf3ff]',
                    )}
                  >
                    {f.texto}
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className='mt-10 flex flex-wrap items-center gap-x-14 gap-y-4 sm:pl-82'>
            <BotaoOuvir
              voz={voz}
              texto={texto}
              className='rd-12 text-primary-strong h-44 px-10 hover:bg-[#eef5ff]'
            />
            <p className='fs-14 leading-19'>
              Toque em uma frase para ver no gráfico.
            </p>
          </div>
        </div>
      </div>
      <p className='fs-14 border-line mt-16 flex items-start gap-9 border-t pt-14 leading-20'>
        <ShieldCheck
          aria-hidden='true'
          className='text-teal-strong size-20 shrink-0'
        />
        Esta leitura descreve os números registrados pela equipe. Ela não é um
        diagnóstico e não substitui a conversa com o profissional.
      </p>
    </Painel>
  )
}
