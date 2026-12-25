import { ChevronLeft, ChevronRight, List, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { cx } from '~/shared/lib/cx'
import { grupos, telaDaRota, telas } from './telas'

const botao =
  'grid size-44 shrink-0 place-items-center rounded-full transition-colors hover:bg-white/15 disabled:opacity-40'

/** Navegação da prévia: percorre as telas. */
export function BarraDeRevisao() {
  const { pathname, hash } = useLocation()
  const irPara = useNavigate()
  const [listaAberta, setListaAberta] = useState(false)
  // No celular começa recolhida, para não disputar espaço com o menu do aplicativo.
  const [recolhida, setRecolhida] = useState(() => window.innerWidth < 1312)
  const atual = telaDaRota(pathname, hash)
  const indice = atual ? telas.indexOf(atual) : -1

  // Endereço da página acompanha a tela, para compartilhar e usar o botão voltar.
  useEffect(() => {
    if (atual && window.location.hash !== `#${atual.ancora}`) {
      try {
        window.history.pushState(null, '', `#${atual.ancora}`)
      } catch {
        // Alguns visualizadores bloqueiam o histórico; a navegação segue sem ele.
      }
    }
  }, [atual])
  useEffect(() => {
    const aoMudar = () => {
      const alvo = telas.find((t) => `#${t.ancora}` === window.location.hash)
      if (alvo) irPara(alvo.rota)
    }
    window.addEventListener('popstate', aoMudar)
    return () => window.removeEventListener('popstate', aoMudar)
  }, [irPara])
  useEffect(() => {
    if (!listaAberta) return
    const fechar = (e: KeyboardEvent) =>
      e.key === 'Escape' && setListaAberta(false)
    window.addEventListener('keydown', fechar)
    return () => window.removeEventListener('keydown', fechar)
  }, [listaAberta])

  const mover = (passo: number) => {
    const alvo = telas[(indice + passo + telas.length) % telas.length]!
    irPara(alvo.rota)
  }

  if (recolhida) {
    return (
      <button
        type='button'
        onClick={() => setRecolhida(false)}
        aria-label='Telas: mostrar a barra de revisão'
        data-barra-revisao=''
        className='fs-14 shadow-lift fixed bottom-80 left-10 z-30 flex h-40 items-center gap-7 rounded-full bg-[#0b0f4a]/92 pr-14 pl-12 font-medium text-white lg:bottom-14 lg:left-14'
      >
        <List
          aria-hidden='true'
          className='size-18'
        />
        Telas
      </button>
    )
  }

  return (
    <nav
      data-barra-revisao=''
      aria-label='Revisão da prévia'
      className='fixed bottom-78 left-1/2 z-60 w-max max-w-[calc(100vw-1.25rem)] -translate-x-1/2 lg:bottom-12'
    >
      {listaAberta && (
        <div
          id='lista-de-telas'
          className='rd-22 text-ink shadow-lift ring-line absolute bottom-full left-1/2 mb-10 max-h-[70dvh] w-[min(58rem,calc(100vw-1.25rem))] -translate-x-1/2 overflow-y-auto bg-white p-20 ring-1'
        >
          <div className='grid gap-20 sm:grid-cols-2 lg:grid-cols-5'>
            {grupos.map((grupo) => (
              <div key={grupo}>
                <p className='fs-15 text-navy mb-6 px-10 font-bold'>{grupo}</p>
                <ul>
                  {telas
                    .filter((t) => t.grupo === grupo)
                    .map((t) => (
                      <li key={t.ancora}>
                        <button
                          type='button'
                          aria-current={t === atual ? 'page' : undefined}
                          onClick={() => {
                            irPara(t.rota)
                            setListaAberta(false)
                          }}
                          className={cx(
                            'fs-15 rd-10 min-h-38 w-full px-10 py-7 text-left hover:bg-[#eef5ff]',
                            t === atual &&
                              'text-primary-strong bg-[#e3efff] font-semibold',
                          )}
                        >
                          {telas.indexOf(t) + 1}. {t.nome}
                        </button>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className='shadow-lift flex items-center gap-2 rounded-full bg-[#0b0f4a]/95 p-5 text-white'>
        <button
          type='button'
          className={botao}
          onClick={() => mover(-1)}
          aria-label='Tela anterior'
        >
          <ChevronLeft
            aria-hidden='true'
            className='size-22'
          />
        </button>
        <button
          type='button'
          aria-expanded={listaAberta}
          aria-controls='lista-de-telas'
          onClick={() => setListaAberta((v) => !v)}
          className='fs-15 flex h-44 min-w-0 items-center gap-9 rounded-full px-8 font-medium transition-colors hover:bg-white/15 sm:min-w-250 sm:justify-center sm:px-12'
        >
          <List
            aria-hidden='true'
            className='size-18 shrink-0'
          />
          <span
            className='truncate'
            aria-live='polite'
          >
            {atual
              ? `${indice + 1}/${telas.length} ${atual.nome}`
              : 'Escolher tela'}
          </span>
        </button>
        <button
          type='button'
          className={botao}
          onClick={() => mover(1)}
          aria-label='Próxima tela'
        >
          <ChevronRight
            aria-hidden='true'
            className='size-22'
          />
        </button>
        <button
          type='button'
          className={botao}
          onClick={() => setRecolhida(true)}
          aria-label='Recolher a barra de revisão'
        >
          <X
            aria-hidden='true'
            className='size-19'
          />
        </button>
      </div>
    </nav>
  )
}
