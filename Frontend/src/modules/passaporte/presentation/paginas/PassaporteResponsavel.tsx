import { IdCard, Send } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import {
  ComCriancaEmFoco,
  retratoNa,
  TrocarCrianca,
  type CriancaEmFoco,
} from '~/modules/foco'
import { rotas } from '~/shared/config/rotas'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Avatar, Botao, Cartao } from '~/shared/ui'
import { AbasMoveis } from '~/shared/ui/AbasMoveis'
import { useAbas } from '~/shared/ui/useAbas'
import { usePassaporte } from '../../application/usePassaporte'
import { Compartilhar } from '../componentes/Compartilhar'
import { Secao } from '../componentes/EditarSecao'
import { QuemTemAcesso } from '../componentes/QuemTemAcesso'

export function PassaporteResponsavel() {
  return (
    <ComCriancaEmFoco
      perfil='responsavel'
      titulo='Passaporte'
    >
      {(crianca) => <PassaporteDaCrianca crianca={crianca} />}
    </ComCriancaEmFoco>
  )
}

function PassaporteDaCrianca({ crianca }: { crianca: CriancaEmFoco }) {
  const passaporte = usePassaporte(crianca.id)
  const navegar = useNavigate()
  const abas = useAbas<'montar' | 'enviar'>('montar')
  const [enviando, setEnviando] = useState(false)
  const abrir = (codigo: string) =>
    navegar(`${rotas.passaporte}/${codigo}`, { state: { previa: true } })

  return (
    <AppShell
      perfil='responsavel'
      capi={
        <CapiDoMenu
          perfil='responsavel'
          linhas={[
            'Você escolhe o que',
            'aparece e pode encerrar',
            'o acesso quando quiser.',
          ]}
        />
      }
    >
      <div className='lg:pr-26 lg:pl-22'>
        <CabecalhoPagina
          titulo={`Passaporte ${crianca.do}`}
          subtitulo='O que a escola ou um novo profissional precisa saber para cuidar bem.'
          tituloClassName='fs-37.75'
          subtituloClassName='fs-18.75'
          className='lg:h-116 lg:pt-18 lg:pl-14'
        />
        <TrocarCrianca />
        <AbasMoveis
          rotulo='Partes do passaporte'
          className='mb-10'
          abas={abas}
          itens={[
            { id: 'montar', rotulo: 'Montar', icone: IdCard },
            { id: 'enviar', rotulo: 'Enviar', icone: Send },
          ]}
        />
        <div className='grid grid-cols-1 gap-12 lg:grid-cols-[900fr_427fr] lg:gap-14'>
          <div
            data-treino='montar-passaporte'
            className={cx(
              'grid grid-cols-1 content-start gap-12 sm:grid-cols-2',
              abas.em('montar'),
            )}
          >
            {passaporte.map((s) => (
              <Secao
                key={s.id}
                crianca={crianca.id}
                secao={s}
              />
            ))}
          </div>
          <Botao
            data-treino='enviar-passaporte'
            onClick={() => setEnviando(true)}
            className={cx(
              'fs-17 rd-15 h-54 w-full gap-11 lg:hidden',
              abas.em('montar'),
            )}
          >
            <Send
              aria-hidden='true'
              className='size-21'
            />
            Criar link para enviar
          </Botao>
          <div
            className={cx(
              'grid grid-cols-1 content-start gap-12 lg:gap-14',
              abas.em('enviar'),
            )}
          >
            <Cartao className='atraso-1 animate-surgir bg-[linear-gradient(125deg,#e6f2ff,#e5f8f4)] px-18 py-18 text-center'>
              <Avatar
                src={retratoNa(crianca, 'passaporte')}
                className='mx-auto size-96'
              />
              <h2 className='fs-20 mt-10 leading-26'>
                Pronto para apresentar {crianca.o}
              </h2>
              <p className='fs-15.5 text-ink mt-4 leading-21'>
                Quem recebe vê o primeiro nome, a idade e as partes que você
                liberou. Não precisa ter conta.
              </p>
              <Botao
                data-treino='enviar-passaporte'
                onClick={() => setEnviando(true)}
                className='fs-17 rd-15 mt-14 h-54 w-full gap-11'
              >
                <Send
                  aria-hidden='true'
                  className='size-21'
                />
                Criar link para enviar
              </Botao>
            </Cartao>
            <QuemTemAcesso
              crianca={crianca.id}
              abrir={abrir}
            />
          </div>
        </div>
      </div>
      {enviando && (
        <Compartilhar
          crianca={crianca.id}
          aoFechar={() => setEnviando(false)}
          aoAbrir={abrir}
        />
      )}
    </AppShell>
  )
}
