import { Bell, Check, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Capi } from '~/shared/capi/Capi'
import { contar } from '~/shared/lib/texto'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { DataDeHoje } from '~/shared/layout/DataDeHoje'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { comTransicao } from '~/shared/lib/transicao'
import { Botao, Cartao, EstadoVazio } from '~/shared/ui'
import { Explicacao } from '~/shared/ui/Explicacao'
import { LightbulbIcon } from '~/shared/ui/icones'
import { useAviso } from '~/shared/ui/useAviso'
import { useNotificacoesDaEquipe } from '../../application/useNotificacoes'
import { contarNaoLidas } from '../../domain/notificacao'
import { ItemDeNotificacao } from '../componentes/ItemDeNotificacao'
import { TiposDeNotificacao } from '../componentes/TiposDeNotificacao'
import { useAbrir } from '../componentes/useAbrir'

type Aba = 'todas' | 'naoLidas' | 'lidas'

export function NotificacoesProfissional() {
  const abrir = useAbrir('profissional')
  const avisar = useAviso()
  const caixa = useNotificacoesDaEquipe()
  const { lista, marcarComoLida, marcarTodas, limparLidas, restaurar } = caixa
  const [aba, setAba] = useState<Aba>('todas')
  const [antigas, setAntigas] = useState(caixa.antigas)
  const naoLidas = contarNaoLidas(lista)
  const lidas = lista.length - naoLidas + antigas

  const abas: Array<{
    id: Aba
    rotulo: string
    total: number
    largura: string
  }> = [
    {
      id: 'todas',
      rotulo: 'Todas',
      total: naoLidas + lidas,
      largura: 'lg:w-226',
    },
    {
      id: 'naoLidas',
      rotulo: 'Não lidas',
      total: naoLidas,
      largura: 'lg:w-233',
    },
    { id: 'lidas', rotulo: 'Lidas', total: lidas, largura: 'lg:w-203' },
  ]
  const visiveis = lista.filter(
    (n) => aba === 'todas' || (aba === 'lidas') === n.lida,
  )

  return (
    <AppShell
      perfil='profissional'
      capi={
        <CapiDoMenu
          perfil='profissional'
          icone='lampada'
          linhas={[
            'Eu te aviso quando',
            'outros profissionais',
            'compartilharem anotações',
            'importantes por aqui!',
          ]}
        />
      }
    >
      <div className='lg:pr-34 lg:pl-22'>
        <CabecalhoPagina
          titulo='Notificações'
          subtitulo='Fique por dentro das novidades da sua equipe no ConectaTEA.'
          tituloClassName='fs-41'
          subtituloClassName='fs-21.5'
          className='lg:h-116 lg:pt-22 lg:pl-7'
        />
        <DataDeHoje className='mb-16 w-fit max-lg:hidden lg:absolute lg:top-45 lg:right-109 lg:mb-0 lg:w-306' />

        <Cartao
          aria-label='Central de notificações'
          className='p-14 lg:pt-16 lg:pr-15 lg:pl-15'
        >
          <div className='flex flex-wrap items-center gap-10 lg:gap-15'>
            <div
              role='group'
              aria-label='Filtrar notificações'
              className='grid w-full grid-cols-3 gap-6 lg:flex lg:w-auto lg:gap-15'
            >
              {abas.map((a) => {
                const ativa = a.id === aba
                return (
                  <button
                    key={a.id}
                    type='button'
                    aria-pressed={ativa}
                    onClick={() => comTransicao(() => setAba(a.id))}
                    className={cx(
                      'fs-15.5 lg:fs-17 rd-15 flex h-46 items-center justify-center gap-6 border px-6 whitespace-nowrap transition-colors lg:h-54 lg:justify-start lg:gap-17 lg:pr-20 lg:pl-26',
                      a.largura,
                      ativa
                        ? 'border-transparent bg-[linear-gradient(100deg,#cfe4fe,#deecff)] text-[#0a50e0]'
                        : 'border-line text-ink bg-white/80 hover:bg-[#f2f8ff]',
                    )}
                  >
                    <Bell
                      aria-hidden='true'
                      className='size-28 max-lg:hidden'
                      strokeWidth={1.9}
                    />
                    {a.rotulo}
                    <span
                      className={cx(
                        'fs-14.5 lg:fs-16 rd-11 grid h-26 min-w-26 place-items-center font-semibold lg:ml-auto lg:h-30 lg:w-35',
                        ativa
                          ? 'bg-primary text-white'
                          : 'text-primary-strong bg-[#e2efff]',
                      )}
                    >
                      {a.total}
                    </span>
                  </button>
                )
              })}
            </div>
            <div className='flex w-full gap-8 lg:ml-auto lg:w-auto lg:gap-15'>
              <Botao
                variante='neutro'
                disabled={naoLidas === 0}
                className='fs-15.25 rd-15 h-46 flex-1 gap-8 px-10 font-medium text-[#1552e0] lg:h-51 lg:w-237 lg:flex-none lg:gap-15'
                onClick={() =>
                  marcarTodas(undefined, () =>
                    avisar('Tudo em dia! Avisos marcados como lidos.', () =>
                      restaurar(lista),
                    ),
                  )
                }
              >
                <Check
                  aria-hidden='true'
                  className='size-21'
                  strokeWidth={2.6}
                />
                <span className='lg:hidden'>Ler todas</span>
                <span className='max-lg:hidden'>Marcar todas como lidas</span>
              </Botao>
              <Botao
                variante='neutro'
                disabled={lidas === 0}
                className='fs-15.25 rd-15 h-46 gap-8 px-12 font-medium lg:h-51 lg:w-156 lg:gap-14'
                onClick={() =>
                  limparLidas(undefined, () => {
                    setAntigas(0)
                    avisar('Avisos lidos removidos.', () => {
                      restaurar(lista)
                      setAntigas(antigas)
                    })
                  })
                }
              >
                <Trash2
                  aria-hidden='true'
                  className='size-22'
                />
                Limpar lidas
              </Botao>
            </div>
          </div>

          <div className='mt-12 grid gap-13 lg:mt-16 lg:grid-cols-[847fr_466fr]'>
            <div className='min-w-0'>
              <p
                className='sr-only'
                role='status'
              >
                {contar(visiveis.length, 'notificação', 'notificações')} na
                lista
              </p>
              <ul data-treino='avisos-da-equipe'>
                {visiveis.map((n, i) => (
                  <ItemDeNotificacao
                    key={n.id}
                    notificacao={n}
                    posicao={i}
                    ultima={i === visiveis.length - 1}
                    aoAbrir={() => {
                      marcarComoLida(n.id)
                      abrir(n)
                    }}
                  />
                ))}
              </ul>
              {visiveis.length === 0 && (
                <EstadoVazio>
                  Tudo em dia por aqui. Nenhuma notificação nesta lista.
                </EstadoVazio>
              )}
            </div>

            <Explicacao
              titulo='O que significa cada aviso?'
              className='lg:grid lg:content-start lg:gap-12'
            >
              <section
                aria-label='Sobre as notificações'
                className='rd-18 relative overflow-hidden bg-[linear-gradient(120deg,#e6f0ff,#eaf4ff)] p-14 max-lg:hidden lg:h-236 lg:p-0'
              >
                <Capi
                  gesto='explicar'
                  className='absolute top-60 left-0 hidden w-142 sm:block'
                />
                <LightbulbIcon className='absolute top-20 left-113 hidden size-39 sm:block' />
                <div className='rd-18 shadow-card bg-white/95 px-22 pt-16 pb-12 sm:ml-150 lg:absolute lg:top-17 lg:right-13 lg:ml-0 lg:h-205 lg:w-290'>
                  <h2 className='fs-17.25 leading-25 whitespace-nowrap lg:-ml-2'>
                    O Capi te mantém informado!
                  </h2>
                  <p className='fs-14.75 mt-4 leading-19.25 text-[#5a61b0]'>
                    Aqui você recebe notificações sobre anotações compartilhadas
                    e outras ações importantes da sua equipe.
                  </p>
                  <p className='fs-14.75 mt-12 leading-19.25 text-[#5a61b0]'>
                    Você não recebe notificações das suas próprias ações, apenas
                    do que os outros profissionais compartilham com você.
                  </p>
                </div>
              </section>
              <TiposDeNotificacao />
            </Explicacao>
          </div>
        </Cartao>
      </div>
    </AppShell>
  )
}
