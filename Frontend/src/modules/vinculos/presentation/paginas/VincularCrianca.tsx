import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { useUsuario } from '~/modules/autenticacao'
import { rotas } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import { FalhaDoServidor } from '~/shared/application/FalhaDoServidor'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Botao, BotaoLink, Cartao, Linhas } from '~/shared/ui'
import { Explicacao } from '~/shared/ui/Explicacao'
import {
  useAceitarConvite,
  useCodigoDeExemplo,
  useConvite,
} from '../../application/useVinculos'
import {
  codigoValido,
  limparCodigo,
  type ResultadoDoVinculo,
} from '../../domain/convite'
import { ConferirCrianca } from '../componentes/ConferirCrianca'
import { Consentimento } from '../componentes/Consentimento'
import { FormaDeVinculo } from '../componentes/FormaDeVinculo'
import {
  InformarCodigo,
  type SituacaoDoCodigo,
} from '../componentes/InformarCodigo'
import { PedidosFeitos } from '../componentes/PedidosFeitos'
import { QuemPodeVincular } from '../componentes/QuemPodeVincular'
import { VinculoConfirmado } from '../componentes/VinculoConfirmado'

const FORMATO_DO_CODIGO = 'Use o formato CTEA-0000-0000, como está no convite.'

const faltaConfirmarEmail = (falha: Error | null) =>
  falha instanceof FalhaDoServidor && falha.codigo === 'EMAIL_NOT_CONFIRMED'

function situacaoDe(
  codigo: string,
  { dado, falha }: { dado: unknown; falha: Error | null },
): SituacaoDoCodigo {
  if (!codigoValido(codigo))
    return { tipo: codigo ? 'falha' : 'espera', texto: FORMATO_DO_CODIGO }
  if (faltaConfirmarEmail(falha)) return { tipo: 'emailPendente' }
  if (falha)
    return {
      tipo: 'falha',
      texto:
        falha instanceof FalhaDoServidor
          ? falha.message
          : 'Não deu para conferir agora. Confira a conexão e tente de novo.',
    }
  return dado
    ? { tipo: 'encontrado' }
    : { tipo: 'espera', texto: 'Conferindo o código…' }
}

function VincularCrianca({ perfil }: { perfil: Perfil }) {
  const navegar = useNavigate()
  const usuario = useUsuario(perfil)
  const [parametros] = useSearchParams()
  const exemplo = useCodigoDeExemplo()
  const [aba, setAba] = useState<'codigo' | 'qr'>('codigo')
  const [codigo, setCodigo] = useState(
    limparCodigo(parametros.get('codigo') ?? exemplo),
  )
  const conferencia = useConvite(codigo)
  const convite = conferencia.dado
  const { aceitar, ocupado } = useAceitarConvite()
  const [parentesco, setParentesco] = useState('')
  const [autorizo, setAutorizo] = useState(false)
  const [tentou, setTentou] = useState(false)
  /** No celular os três passos aparecem um por vez. */
  const [passo, setPasso] = useState(1)
  const [resultado, setResultado] = useState<ResultadoDoVinculo | null>(null)
  const daFamilia = perfil === 'responsavel'
  const lista = daFamilia ? rotas.resp.criancas : rotas.prof.criancas

  function confirmar(e: FormEvent) {
    e.preventDefault()
    setTentou(true)
    if (!convite || !autorizo || ocupado) return
    aceitar(
      { codigo, parentesco, responsavelLegal: convite.papel === 'gestor' },
      setResultado,
    )
  }

  function continuar() {
    if (passo === 1 && !convite) return
    setPasso((p) => p + 1)
  }
  const noPasso = (n: number) =>
    cx(passo !== n && 'max-lg:hidden', 'max-lg:animate-surgir')

  return (
    <AppShell
      perfil={perfil}
      capi={
        daFamilia ? (
          <CapiDoMenu
            perfil='responsavel'
            linhas={[
              'Aqui você pode vincular',
              'uma criança à sua conta',
              'com segurança.',
              'Somente pessoas',
              'autorizadas conseguem',
              'realizar o vínculo.',
            ]}
          />
        ) : (
          <CapiDoMenu
            perfil='profissional'
            linhas={[
              'Com o código do convite,',
              'você entra no círculo',
              'de cuidado da criança.',
            ]}
          />
        )
      }
    >
      <div className='lg:pr-24 lg:pl-32'>
        <CabecalhoPagina
          titulo='Vincular criança'
          subtitulo={
            <Linhas>
              {daFamilia
                ? [
                    'Informe o código de vínculo ou escaneie o QR Code fornecido pelo profissional',
                    'responsável para adicionar a criança à sua conta no ConectaTEA.',
                  ]
                : ['Informe o código que você recebeu no convite.']}
            </Linhas>
          }
          tituloClassName='fs-39'
          subtituloClassName='fs-19.75 leading-25'
          className='lg:h-130 lg:pt-18 lg:pl-9'
        />
        <div className='grid gap-15 lg:grid-cols-[870fr_448fr]'>
          <div>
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
                    perfil={perfil}
                    aba={aba}
                    className={noPasso(1)}
                    codigo={codigo}
                    aoMudarCodigo={setCodigo}
                    aoLerQr={(lido) => {
                      setCodigo(lido)
                      // Volta ao campo, que conta se o convite vale.
                      setAba('codigo')
                    }}
                    situacao={situacaoDe(codigo, conferencia)}
                    conferindo={conferencia.buscando}
                    aoConferirDeNovo={conferencia.tentarDeNovo}
                  />

                  <ConferirCrianca
                    className={noPasso(2)}
                    convite={convite}
                    parentesco={parentesco}
                    aoMudarParentesco={setParentesco}
                  />
                  <Consentimento
                    className={noPasso(3)}
                    autorizo={autorizo}
                    aoAutorizar={setAutorizo}
                    tentou={tentou}
                    convite={convite}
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
                      disabled={!convite}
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
                      disabled={ocupado}
                      className='fs-17 rd-15 h-54 flex-1'
                    >
                      Confirmar vínculo
                    </Botao>
                  )}
                </div>
                <Botao
                  type='submit'
                  disabled={!convite || ocupado}
                  className='fs-18.5 rd-13 mt-11 h-49 w-full max-lg:hidden'
                >
                  Confirmar vínculo
                </Botao>
                <div className='text-center'>
                  <BotaoLink
                    to={lista}
                    variante='contorno'
                    className='fs-16 rd-10 h-44 border-none !bg-transparent px-16 font-medium hover:underline'
                  >
                    Cancelar
                  </BotaoLink>
                </div>
              </Cartao>
            </form>
            <PedidosFeitos />
          </div>

          <Explicacao titulo='Quem pode vincular uma criança?'>
            <QuemPodeVincular crianca={convite?.crianca.nome.split(' ')[0]} />
          </Explicacao>
        </div>
      </div>
      {resultado && convite && (
        <VinculoConfirmado
          crianca={convite.crianca}
          usuario={usuario}
          resultado={resultado}
          aoFechar={() => navegar(lista)}
        />
      )}
    </AppShell>
  )
}

export const VincularComoFamilia = () => (
  <VincularCrianca perfil='responsavel' />
)
export const VincularComoProfissional = () => (
  <VincularCrianca perfil='profissional' />
)
