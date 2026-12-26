import { HousePlus, MessageCircleHeart, Plus } from 'lucide-react'
import { useState } from 'react'
import {
  ComCriancaEmFoco,
  retratoNa,
  TrocarCrianca,
  type CriancaEmFoco,
} from '~/modules/foco'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina, TituloCartao } from '~/shared/layout/Pagina'
import { contar } from '~/shared/lib/texto'
import { cx } from '~/shared/lib/cx'
import { useDestaque } from '~/shared/lib/destaque'
import {
  Avatar,
  Barra,
  Botao,
  Cartao,
  EstadoVazio,
  Etiqueta,
  Selo,
} from '~/shared/ui'
import { Numero } from '~/shared/ui/Numero'
import {
  useMissaoAtual,
  useMissoesAnteriores,
} from '../../application/useMissoes'
import { lerMissao } from '../../domain/leituras'
import { contarRespostas, respostas, type Missao } from '../../domain/missao'
import { estiloDaResposta, ordem } from '../componentes/estilos'
import { ListaDeRecados } from '../componentes/ListaDeRecados'
import { NovaMissao } from '../componentes/NovaMissao'
import { Trilha } from '../componentes/Trilha'

export function MissoesProfissional() {
  return (
    <ComCriancaEmFoco
      perfil='profissional'
      titulo='Missões em casa'
    >
      {(crianca) => <MissoesDaCrianca crianca={crianca} />}
    </ComCriancaEmFoco>
  )
}

function MissoesDaCrianca({ crianca }: { crianca: CriancaEmFoco }) {
  const missao = useMissaoAtual(crianca.id)
  const anteriores = useMissoesAnteriores(crianca.id)
  const [criando, setCriando] = useState(false)

  return (
    <AppShell
      perfil='profissional'
      capi={
        <CapiDoMenu
          perfil='profissional'
          icone='lampada'
          linhas={[
            'Prefira uma atividade',
            'curta, que caiba na',
            'rotina da família.',
          ]}
        />
      }
    >
      <div className='lg:pr-32 lg:pl-23'>
        <CabecalhoPagina
          titulo='Missões em casa'
          subtitulo='Leve o que foi treinado na sessão para a rotina da família.'
          tituloClassName='fs-40'
          subtituloClassName='fs-20.5'
          className='lg:h-116 lg:pt-18 lg:pl-5'
        />
        <Botao
          data-treino='nova-missao'
          onClick={() => setCriando(true)}
          className='fs-17 rd-15 shadow-lift h-52 gap-12 px-22 max-lg:fixed max-lg:right-16 max-lg:bottom-78 max-lg:z-10 lg:absolute lg:top-32 lg:right-116 lg:h-56'
        >
          <Plus
            aria-hidden='true'
            className='size-22'
          />
          Nova missão
        </Botao>

        <TrocarCrianca />
        <div className='grid grid-cols-1 gap-12 lg:grid-cols-[840fr_510fr] lg:gap-14'>
          {missao ? (
            <MissaoAtiva
              key={missao.id}
              crianca={crianca}
              missao={missao}
            />
          ) : (
            <Cartao className='animate-surgir px-20'>
              <EstadoVazio>
                Nenhuma missão enviada ainda. Comece por um modelo pronto em
                “Nova missão”.
              </EstadoVazio>
            </Cartao>
          )}

          <div className='grid grid-cols-1 content-start gap-12 lg:gap-14'>
            {missao && <OQueAFamiliaVe missao={missao} />}
            <Cartao className='atraso-2 animate-surgir px-16 pt-14 pb-8 lg:px-20'>
              <h2 className='fs-18.25 leading-24'>Semanas anteriores</h2>
              <ul className='mt-6'>
                {anteriores.map((a) => (
                  <li
                    key={a.id}
                    className='border-b border-[#eef3fc] py-11 last:border-0'
                  >
                    <p className='fs-15.75 text-navy leading-21 font-semibold'>
                      {a.titulo}
                    </p>
                    <p className='fs-14.5 leading-20'>
                      {a.semana} · conseguiu em {a.conseguiu} de {a.respondidos}{' '}
                      registros
                    </p>
                    <Barra
                      valor={
                        a.respondidos
                          ? Math.round((a.conseguiu / a.respondidos) * 100)
                          : 0
                      }
                      rotulo={`${a.titulo}: registros em que conseguiu`}
                      className='mt-7 h-8'
                    />
                    {a.recados.length > 0 && (
                      <details className='mt-6'>
                        <summary className='fs-15 text-primary-strong flex min-h-44 cursor-pointer items-center rounded-md font-medium hover:underline'>
                          {contar(
                            a.recados.length,
                            'recado da família',
                            'recados da família',
                          )}
                        </summary>
                        <ListaDeRecados recados={a.recados} />
                      </details>
                    )}
                  </li>
                ))}
              </ul>
              {anteriores.length === 0 && (
                <p className='fs-15 pt-2 pb-12'>
                  As missões encerradas ficam guardadas aqui.
                </p>
              )}
            </Cartao>
          </div>
        </div>
      </div>
      {criando && (
        <NovaMissao
          crianca={crianca}
          aoFechar={() => setCriando(false)}
        />
      )}
    </AppShell>
  )
}

/** A missão da semana e o que a família já registrou. */
function MissaoAtiva({
  crianca,
  missao,
}: {
  crianca: CriancaEmFoco
  missao: Missao
}) {
  const destaque = useDestaque()
  const contagem = contarRespostas(missao)
  return (
    <Cartao
      aria-labelledby='missao-ativa'
      data-treino='missao-ativa'
      className={cx(
        'animate-surgir px-16 pt-16 pb-18 lg:px-26 lg:pt-22 lg:pb-26',
        destaque === `missao-${missao.id}` && 'animate-novo',
      )}
    >
      <div className='flex items-center gap-14'>
        <Avatar
          src={retratoNa(crianca, 'progresso')}
          className='size-58 lg:size-70'
        />
        <div className='min-w-0 flex-1'>
          <p className='fs-14.5 text-teal-strong leading-20 font-semibold'>
            {crianca.nome}, nesta semana
          </p>
          <h2
            id='missao-ativa'
            className='fs-21 lg:fs-25 leading-26 lg:leading-31'
          >
            {missao.titulo}
          </h2>
        </div>
      </div>
      <p className='mt-12 flex flex-wrap items-center gap-x-12 gap-y-6'>
        <Etiqueta
          tom='azul'
          className='fs-14.5 h-30 px-13'
        >
          {missao.meta}
        </Etiqueta>
        <span className='fs-15.5 leading-21'>{missao.quando}</span>
      </p>
      <Trilha
        missao={missao}
        className='mt-18 lg:mt-24'
      />
      <dl className='mt-18 grid grid-cols-3 gap-8 lg:mt-24 lg:gap-12'>
        {ordem.map((r) => {
          const { icone: Icon, suave } = estiloDaResposta[r]
          return (
            <div
              key={r}
              className='rd-15 flex flex-col-reverse items-center bg-[#f4f8ff] px-6 py-10 text-center'
            >
              <dt className='fs-14.5 text-ink leading-19'>{respostas[r]}</dt>
              <dd
                className={cx(
                  'fs-23 flex items-center gap-8 leading-30 font-bold',
                  suave,
                )}
              >
                <Icon
                  className='size-21'
                  strokeWidth={2.6}
                />
                <Numero valor={contagem[r]} />
              </dd>
            </div>
          )
        })}
      </dl>
      <p className='fs-15.5 text-ink mt-14 leading-21 lg:mt-18'>
        {lerMissao(missao, 'profissional')
          .map((f) => f.texto)
          .join(' ')}
      </p>
      {missao.recados.length ? (
        <>
          <h3 className='fs-16.5 mt-18 flex items-center gap-10 leading-22'>
            <MessageCircleHeart
              aria-hidden='true'
              className='text-purple-strong size-22'
            />
            Recados da família
          </h3>
          <ListaDeRecados
            recados={missao.recados}
            className='mt-10'
          />
        </>
      ) : (
        <p className='rd-15 fs-15.5 text-ink mt-14 flex items-center gap-12 bg-[#f6f1ff] px-15 py-12 leading-21'>
          <MessageCircleHeart
            aria-hidden='true'
            className='text-purple-strong size-22 shrink-0'
          />
          Se a família deixar um recado, ele aparece aqui.
        </p>
      )}
    </Cartao>
  )
}

function OQueAFamiliaVe({ missao }: { missao: Missao }) {
  return (
    <Cartao className='atraso-1 animate-surgir px-16 pt-14 pb-16 lg:px-20'>
      <TituloCartao
        className='gap-12'
        tituloClassName='fs-18.25'
        selo={
          <Selo
            icone={HousePlus}
            tom='teal'
            className='size-42'
          />
        }
        titulo='O que a família vê'
      />
      <ol className='mt-12 grid gap-7'>
        {missao.passos.map((p, i) => (
          <li
            key={p}
            className='rd-13 fs-15.5 text-ink flex items-center gap-11 bg-[#f2f7ff] px-12 py-9 leading-20'
          >
            <span
              aria-hidden='true'
              className='fs-14.5 text-primary-strong grid size-27 shrink-0 place-items-center rounded-full bg-[#dcebff] font-bold'
            >
              {i + 1}
            </span>
            {p}
          </li>
        ))}
      </ol>
      <p className='fs-15 mt-12 leading-21'>{missao.porque}</p>
    </Cartao>
  )
}
