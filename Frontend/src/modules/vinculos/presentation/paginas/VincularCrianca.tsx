import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiResponsavel } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Botao, BotaoLink, Cartao, Linhas } from '~/shared/ui'
import { Explicacao } from '~/shared/ui/Explicacao'
import { useConvite, useVincular } from '../../application/useVinculos'
import { codigoValido } from '../../domain/convite'
import { ConferirCrianca } from '../componentes/ConferirCrianca'
import { Consentimento } from '../componentes/Consentimento'
import { FormaDeVinculo } from '../componentes/FormaDeVinculo'
import { InformarCodigo } from '../componentes/InformarCodigo'
import { QuemPodeVincular } from '../componentes/QuemPodeVincular'
import { VinculoConfirmado } from '../componentes/VinculoConfirmado'

export function VincularCrianca() {
  const navegar = useNavigate()
  const convite = useConvite()
  const vincular = useVincular()
  const { crianca, profissional } = convite
  const [aba, setAba] = useState<'codigo' | 'qr'>('codigo')
  const [codigo, setCodigo] = useState(convite.codigo)
  const [autorizo, setAutorizo] = useState(false)
  const [tentou, setTentou] = useState(false)
  /** No celular os três passos aparecem um por vez. */
  const [passo, setPasso] = useState(1)
  const [vinculada, setVinculada] = useState(false)
  const valido = codigoValido(codigo)

  function confirmar(e: FormEvent) {
    e.preventDefault()
    setTentou(true)
    if (!valido || !autorizo) return
    vincular(codigo, () => setVinculada(true))
  }

  function continuar() {
    if (passo === 1 && !valido) return setTentou(true)
    setPasso((p) => p + 1)
  }
  const noPasso = (n: number) =>
    cx(passo !== n && 'max-lg:hidden', 'max-lg:animate-surgir')

  return (
    <AppShell
      perfil='responsavel'
      capi={
        <CapiResponsavel
          compacto
          linhas={[
            'Aqui você pode vincular',
            'uma criança à sua conta',
            'com segurança.',
            'Somente pessoas',
            'autorizadas conseguem',
            'realizar o vínculo.',
          ]}
        />
      }
    >
      <div className='lg:pr-24 lg:pl-32'>
        <CabecalhoPagina
          titulo='Vincular criança'
          subtitulo={
            <Linhas>
              {[
                'Informe o código de vínculo ou escaneie o QR Code fornecido pelo profissional',
                'responsável para adicionar a criança à sua conta no ConectaTEA.',
              ]}
            </Linhas>
          }
          tituloClassName='fs-39'
          subtituloClassName='fs-19.75 leading-25'
          className='lg:h-130 lg:pt-18 lg:pl-9'
        />
        <div className='grid gap-15 lg:grid-cols-[870fr_448fr]'>
          <form
            onSubmit={confirmar}
            noValidate
          >
            <Cartao
              aria-label='Vínculo'
              className='animate-surgir px-16 pt-14 pb-10 lg:min-h-745 lg:pr-28 lg:pl-27'
            >
              <div
                aria-hidden='true'
                className='mb-10 flex gap-6 lg:hidden'
              >
                {[1, 2, 3].map((n) => (
                  <span
                    key={n}
                    className='h-6 flex-1 overflow-hidden rounded-full bg-[#e3e9f7]'
                  >
                    <span
                      className={cx(
                        'bg-primary block h-full rounded-full transition-[width] duration-500',
                        n <= passo ? 'w-full' : 'w-0',
                      )}
                    />
                  </span>
                ))}
              </div>
              <FormaDeVinculo
                className={noPasso(1)}
                aba={aba}
                aoMudar={setAba}
              />

              <div className='mt-16 grid gap-20 lg:mt-24'>
                <InformarCodigo
                  aba={aba}
                  className={noPasso(1)}
                  codigo={codigo}
                  aoMudarCodigo={setCodigo}
                  valido={valido}
                />

                <ConferirCrianca
                  className={noPasso(2)}
                  crianca={crianca}
                  profissional={profissional}
                />
                <Consentimento
                  className={noPasso(3)}
                  autorizo={autorizo}
                  aoAutorizar={setAutorizo}
                  tentou={tentou}
                  crianca={crianca}
                />
              </div>
              <div className='mt-18 flex gap-10 lg:hidden'>
                {passo > 1 && (
                  <Botao
                    variante='neutro'
                    aria-label='Voltar um passo'
                    className='rd-15 h-54 w-60 shrink-0'
                    onClick={() => setPasso((p) => p - 1)}
                  >
                    <ArrowLeft
                      aria-hidden='true'
                      className='size-22'
                    />
                  </Botao>
                )}
                {passo < 3 && (
                  <Botao
                    className='fs-17 rd-15 h-54 flex-1 gap-10'
                    onClick={continuar}
                  >
                    {passo === 1 ? 'Conferir a criança' : 'Continuar'}
                    <ArrowRight
                      aria-hidden='true'
                      className='size-20'
                    />
                  </Botao>
                )}
                {passo === 3 && (
                  <Botao
                    type='submit'
                    className='fs-17 rd-15 h-54 flex-1'
                  >
                    Confirmar vínculo
                  </Botao>
                )}
              </div>
              <Botao
                type='submit'
                className='fs-18.5 rd-13 mt-11 h-49 w-full max-lg:hidden'
              >
                Confirmar vínculo
              </Botao>
              <div className='text-center'>
                <BotaoLink
                  to={rotas.resp.criancas}
                  variante='contorno'
                  className='fs-16 rd-10 h-44 border-none !bg-transparent px-16 font-medium hover:underline'
                >
                  Cancelar
                </BotaoLink>
              </div>
            </Cartao>
          </form>

          <Explicacao titulo='Quem pode vincular uma criança?'>
            <QuemPodeVincular />
          </Explicacao>
        </div>
      </div>
      {vinculada && (
        <VinculoConfirmado
          crianca={crianca}
          aoFechar={() => navegar(rotas.resp.criancas)}
        />
      )}
    </AppShell>
  )
}
