import { Check } from 'lucide-react'
import { useState } from 'react'
import { useCriancaEmFoco } from '~/modules/foco'
import { contar } from '~/shared/lib/texto'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { comTransicao } from '~/shared/lib/transicao'
import { Botao, Cartao, EstadoVazio } from '~/shared/ui'
import { Explicacao } from '~/shared/ui/Explicacao'
import { useAviso } from '~/shared/ui/useAviso'
import { useAvisosDaFamilia } from '../../application/useNotificacoes'
import { contarNaoLidas } from '../../domain/notificacao'
import { ItemDeAviso } from '../componentes/ItemDeAviso'
import { TiposDeAviso } from '../componentes/TiposDeAviso'
import { useAbrir } from '../componentes/useAbrir'

export function NotificacoesResponsavel() {
  const abrir = useAbrir('responsavel')
  const { criancas } = useCriancaEmFoco()
  const [unica] = criancas
  const daCrianca =
    criancas.length === 1 && unica ? unica.do : 'das suas crianças'
  const avisar = useAviso()
  const { lista, marcarComoLida, marcarTodas, restaurar } = useAvisosDaFamilia()
  const [aba, setAba] = useState<'todas' | 'naoLidas' | 'lidas'>('todas')
  const naoLidas = contarNaoLidas(lista)
  const visiveis = lista.filter(
    (n) => aba === 'todas' || (aba === 'lidas') === n.lida,
  )

  return (
    <AppShell
      perfil='responsavel'
      capi={
        <CapiDoMenu
          perfil='responsavel'
          linhas={[
            'Aqui você acompanha',
            'todas as novidades',
            'sobre as anotações',
            `compartilhadas ${daCrianca}`,
            'e fica sempre por dentro',
            'do que está acontecendo!',
          ]}
        />
      }
    >
      <div className='lg:pr-20 lg:pl-18'>
        <CabecalhoPagina
          titulo='Notificações'
          subtitulo={`Acompanhe as novidades sobre as anotações compartilhadas ${daCrianca}.`}
          tituloClassName='fs-45'
          subtituloClassName='fs-22'
          className='lg:h-120 lg:pt-23 lg:pl-18'
        />
        <div className='grid gap-11 lg:grid-cols-[927fr_413fr]'>
          <Cartao
            aria-label='Central de notificações'
            className='animate-surgir p-14 lg:min-h-755 lg:px-16 lg:pt-17'
          >
            <div className='flex flex-wrap items-center gap-11'>
              <div
                role='group'
                aria-label='Filtrar notificações'
                className='grid w-full grid-cols-3 gap-6 lg:flex lg:w-auto lg:gap-11'
              >
                {(
                  [
                    ['todas', 'Todas', lista.length, 'lg:w-158'],
                    ['naoLidas', 'Não lidas', naoLidas, 'lg:w-160'],
                    ['lidas', 'Lidas', lista.length - naoLidas, 'lg:w-126'],
                  ] as const
                ).map(([id, rotulo, total, largura]) => (
                  <button
                    key={id}
                    type='button'
                    aria-pressed={aba === id}
                    onClick={() => comTransicao(() => setAba(id))}
                    className={cx(
                      'fs-15.5 lg:fs-18 relative h-46 rounded-full whitespace-nowrap transition-colors lg:h-57',
                      largura,
                      aba === id
                        ? 'bg-primary shadow-lift font-medium text-white'
                        : 'border-line text-ink hover:border-line-strong border bg-white',
                    )}
                  >
                    {rotulo} ({total})
                    {id === 'naoLidas' && naoLidas > 0 && (
                      <span
                        aria-hidden='true'
                        className='animate-confirmar absolute top-0 right-6 size-12 rounded-full border-2 border-white bg-[#ff5f74] lg:top-10 lg:right-15'
                      />
                    )}
                  </button>
                ))}
              </div>
              <Botao
                variante='contorno'
                disabled={naoLidas === 0}
                data-treino='marcar-lidas'
                onClick={() =>
                  marcarTodas(undefined, () =>
                    avisar('Tudo em dia! Avisos marcados como lidos.', () =>
                      restaurar(lista),
                    ),
                  )
                }
                className='fs-15.5 lg:fs-17.25 rd-13 h-46 w-full px-19 font-medium lg:ml-auto lg:h-50 lg:w-261 lg:gap-14 lg:px-0'
              >
                <Check
                  aria-hidden='true'
                  className='mr-6 size-24 lg:mr-0'
                />
                Marcar todas como lidas
              </Botao>
            </div>
            <p
              className='sr-only'
              role='status'
            >
              {contar(visiveis.length, 'notificação', 'notificações')} na lista
            </p>
            <ul className='mt-12 grid gap-8 lg:mt-24 lg:mr-0 lg:ml-2 lg:gap-14'>
              {visiveis.map((n, i) => (
                <ItemDeAviso
                  key={n.id}
                  aviso={n}
                  posicao={i}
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
          </Cartao>

          <Explicacao titulo='O que significa cada aviso?'>
            <TiposDeAviso />
          </Explicacao>
        </div>
      </div>
    </AppShell>
  )
}
