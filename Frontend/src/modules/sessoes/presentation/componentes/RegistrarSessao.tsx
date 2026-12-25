import {
  ArrowLeft,
  ArrowRight,
  Check,
  Frown,
  Laugh,
  Meh,
  Smile,
} from 'lucide-react'
import { useState } from 'react'
import {
  MINIMO_DE_LETRAS,
  QuemVe,
  useCriarAnotacao,
  type Visibilidade,
} from '~/modules/anotacoes'
import { Capi } from '~/shared/capi/Capi'
import { cx } from '~/shared/lib/cx'
import { destacar } from '~/shared/lib/destaque'
import { Botao, type Icone } from '~/shared/ui'
import { campo, Rotulado } from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { useConcluirSessao } from '../../application/useSessoes'
import type { Sessao } from '../../domain/sessao'

const humores: Array<{ rotulo: string; icone: Icone; cor: string }> = [
  { rotulo: 'Muito bem', icone: Laugh, cor: 'text-[#0b8a7f]' },
  { rotulo: 'Bem', icone: Smile, cor: 'text-primary' },
  { rotulo: 'Oscilou', icone: Meh, cor: 'text-[#a85800]' },
  { rotulo: 'Foi difícil', icone: Frown, cor: 'text-[#b8325e]' },
]
const etapas = ['Como foi?', 'O que foi trabalhado?', 'Quer anotar algo?']

/** Registro da sessão em três perguntas, uma por vez. */
export function RegistrarSessao({
  sessao: aberta,
  aoFaltar,
  aoFechar,
}: {
  sessao: Sessao
  aoFaltar: () => void
  aoFechar: () => void
}) {
  // Ao concluir, a lista muda; esta janela continua falando da sessão que abriu.
  const [sessao] = useState(aberta)
  const { objetivos } = sessao
  const concluir = useConcluirSessao()
  const anotar = useCriarAnotacao()
  const [etapa, setEtapa] = useState(0)
  const [humor, setHumor] = useState('')
  const [feitos, setFeitos] = useState<string[]>([])
  const [texto, setTexto] = useState('')
  const [visibilidade, setVisibilidade] = useState<Visibilidade>('Privada')
  const pronto = etapa === 3
  const letras = texto.trim().length
  const curto = letras > 0 && letras < MINIMO_DE_LETRAS

  function salvar() {
    concluir({ id: sessao.id, comoFoi: humor, objetivos: feitos }, () => {
      destacar(`sessao-${sessao.id}`)
      if (texto.trim())
        anotar({
          crianca: sessao.criancaId,
          sessao: sessao.id,
          titulo: `Sessão de ${sessao.crianca}: ${humor.toLowerCase()}`,
          conteudo: texto.trim(),
          visibilidade,
        })
      setEtapa(3)
    })
  }

  return (
    <Painel
      titulo={pronto ? 'Sessão registrada!' : etapas[etapa]!}
      subtitulo={
        pronto
          ? `${sessao.crianca}, ${sessao.data} às ${sessao.hora}`
          : `${sessao.crianca} · passo ${etapa + 1} de 3`
      }
      aoFechar={aoFechar}
      largura='sm:max-w-520'
      rodape={
        pronto ? (
          <Botao
            className='fs-17 rd-15 h-54 w-full'
            onClick={aoFechar}
          >
            Voltar às sessões
          </Botao>
        ) : (
          <div className='flex gap-10'>
            {etapa > 0 && (
              <Botao
                variante='neutro'
                aria-label='Voltar um passo'
                className='rd-15 h-54 w-60 shrink-0'
                onClick={() => setEtapa((e) => e - 1)}
              >
                <ArrowLeft
                  aria-hidden='true'
                  className='size-22'
                />
              </Botao>
            )}
            <Botao
              className='fs-17 rd-15 h-54 flex-1 gap-10'
              disabled={(etapa === 0 && !humor) || (etapa === 2 && curto)}
              onClick={() => (etapa < 2 ? setEtapa((e) => e + 1) : salvar())}
            >
              {etapa < 2 ? 'Continuar' : 'Concluir registro'}
              {etapa < 2 ? (
                <ArrowRight
                  aria-hidden='true'
                  className='size-20'
                />
              ) : (
                <Check
                  aria-hidden='true'
                  className='size-21'
                />
              )}
            </Botao>
          </div>
        )
      }
    >
      <div data-treino='registro'>
        {!pronto && (
          <div
            aria-hidden='true'
            className='mb-16 flex gap-6'
          >
            {etapas.map((e, i) => (
              <span
                key={e}
                className='h-6 flex-1 overflow-hidden rounded-full bg-[#e3e9f7]'
              >
                <span
                  className={cx(
                    'bg-primary block h-full rounded-full transition-[width] duration-500',
                    i <= etapa ? 'w-full' : 'w-0',
                  )}
                />
              </span>
            ))}
          </div>
        )}
        <div
          key={etapa}
          className='animate-surgir'
        >
          {etapa === 0 && (
            <div
              role='group'
              aria-label='Como foi a sessão'
              data-treino='como-foi'
              className='grid grid-cols-2 gap-10'
            >
              {humores.map((h) => (
                <button
                  key={h.rotulo}
                  type='button'
                  aria-pressed={humor === h.rotulo}
                  onClick={() => setHumor(h.rotulo)}
                  className={cx(
                    'rd-18 fs-16.5 text-navy grid min-h-112 place-content-center justify-items-center gap-8 border-2 font-semibold transition duration-200 active:scale-97',
                    humor === h.rotulo
                      ? 'border-primary bg-[#eaf3ff]'
                      : 'border-line hover:border-[#a9c5f3]',
                  )}
                >
                  <h.icone
                    className={cx(
                      'size-42 transition-transform duration-300',
                      h.cor,
                      humor === h.rotulo && 'scale-116',
                    )}
                    strokeWidth={1.9}
                  />
                  {h.rotulo}
                </button>
              ))}
              <button
                type='button'
                onClick={aoFaltar}
                className='fs-15.5 rd-14 text-primary-strong col-span-2 min-h-48 font-medium hover:bg-[#f2f8ff]'
              >
                A criança não veio
              </button>
            </div>
          )}
          {etapa === 1 && (
            <div
              role='group'
              aria-label='Objetivos trabalhados'
              className='grid gap-10'
            >
              {objetivos.length === 0 && (
                <p className='fs-16 py-20 text-center leading-22'>
                  Esta criança ainda não tem metas em andamento. Pode continuar.
                </p>
              )}
              {objetivos.map((o) => {
                const feito = feitos.includes(o)
                return (
                  <button
                    key={o}
                    type='button'
                    aria-pressed={feito}
                    onClick={() =>
                      setFeitos((f) =>
                        feito ? f.filter((x) => x !== o) : [...f, o],
                      )
                    }
                    className={cx(
                      'rd-16 fs-16.5 text-navy flex min-h-64 items-center gap-14 border-2 px-14 py-10 text-left font-medium transition-colors duration-200',
                      feito
                        ? 'border-[#12a698] bg-[#e8faf6]'
                        : 'border-line hover:border-[#a9c5f3]',
                    )}
                  >
                    <span
                      aria-hidden='true'
                      className={cx(
                        'grid size-30 shrink-0 place-items-center rounded-full border-2 text-white transition-colors',
                        feito
                          ? 'border-[#0b8a7f] bg-[#0b8a7f]'
                          : 'border-[#b6c3e6]',
                      )}
                    >
                      {feito && (
                        <Check
                          className='animate-confirmar size-18'
                          strokeWidth={3.4}
                        />
                      )}
                    </span>
                    {o}
                  </button>
                )
              })}
            </div>
          )}
          {etapa === 2 && (
            <div className='grid gap-14'>
              <Rotulado rotulo='Anotação (opcional)'>
                {(id) => (
                  <textarea
                    id={id}
                    value={texto}
                    maxLength={2000}
                    onChange={(e) => setTexto(e.target.value)}
                    className={cx(campo, 'h-96 resize-y py-11 leading-23')}
                  />
                )}
              </Rotulado>
              {curto && (
                <p
                  role='status'
                  className='fs-14.5 leading-19'
                >
                  Escreva um pouco mais: pelo menos {MINIMO_DE_LETRAS} letras.
                </p>
              )}
              <QuemVe
                crianca={sessao.criancaId}
                valor={visibilidade}
                aoMudar={setVisibilidade}
              />
            </div>
          )}
          {pronto && (
            <div className='grid justify-items-center gap-14 py-10 text-center'>
              <Capi
                gesto='festa'
                className='w-150'
              />
              <p className='fs-17 text-ink leading-24'>
                Como foi:{' '}
                <strong className='text-navy font-semibold'>{humor}</strong>
                {objetivos.length > 0 && (
                  <>
                    <br />
                    {feitos.length} de {objetivos.length} objetivos trabalhados
                  </>
                )}
              </p>
            </div>
          )}
        </div>
      </div>
    </Painel>
  )
}
