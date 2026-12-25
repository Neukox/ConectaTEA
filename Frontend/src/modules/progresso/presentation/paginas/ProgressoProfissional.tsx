import { CalendarDays, ChartSpline, Star } from 'lucide-react'
import { useState, type ChangeEvent } from 'react'
import { Interpretador } from '~/modules/interpretador'
import { lerMissao, ResumoEmCasa, useMissaoAtual } from '~/modules/missoes'
import { Capi } from '~/shared/capi/Capi'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiProfissional } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Cartao, Linhas, Seletor } from '~/shared/ui'
import { AbasMoveis } from '~/shared/ui/AbasMoveis'
import { BarsIcon, LightbulbIcon, TargetIcon } from '~/shared/ui/icones'
import { useAbas } from '~/shared/ui/useAbas'
import {
  useHistorico,
  useResumoDoProgresso,
} from '../../application/useProgresso'
import { recortar, type Periodo } from '../../domain/historico'
import { lerEvolucao } from '../../domain/lerEvolucao'
import { lerRelacao } from '../../domain/lerRelacao'
import { CartaoDeHabilidades } from '../componentes/CartaoDeHabilidades'
import { CartaoDeSessoes } from '../componentes/CartaoDeSessoes'
import { EvolucaoHabilidades } from '../componentes/EvolucaoHabilidades'
import { MarcosObservados } from '../componentes/MarcosObservados'
import { ProgressoPorMeta } from '../componentes/ProgressoPorMeta'
import { ResumoDoProgresso } from '../componentes/ResumoDoProgresso'
import { SessoesEProgresso } from '../componentes/SessoesEProgresso'
import { Tendencias } from '../componentes/Tendencias'

export function ProgressoProfissional() {
  const abas = useAbas<'evolucao' | 'metas' | 'sessoes' | 'marcos'>('evolucao')
  const [periodo, setPeriodo] = useState<Periodo>(3)
  const [explicar, setExplicar] = useState<'evolucao' | 'relacao' | null>(null)
  const missao = useMissaoAtual()
  const historicoCompleto = useHistorico()
  const { indicadores: numeros, metas, marcos } = useResumoDoProgresso()
  const historico = recortar(historicoCompleto, periodo)
  const mesesLidos = historico.meses
  const escolher = {
    value: periodo,
    onChange: (e: ChangeEvent<HTMLSelectElement>) =>
      setPeriodo(Number(e.target.value) as Periodo),
  }
  return (
    <AppShell
      perfil='profissional'
      capi={
        <CapiProfissional
          icone='lampada'
          linhas={[
            'Estou aqui para',
            'apoiar o seu dia a dia',
            'no ConectaTEA.',
          ]}
        />
      }
    >
      <div className='lg:pr-32 lg:pl-23'>
        <CabecalhoPagina
          titulo='Progresso do Lucas'
          subtitulo='Acompanhe aqui a evolução das metas, habilidades e marcos do desenvolvimento.'
          tituloClassName='fs-40.75'
          subtituloClassName='fs-20.5'
          className='lg:h-108 lg:pt-20 lg:pl-5'
        />
        <div className='relative mb-12 w-fit max-lg:hidden lg:absolute lg:top-43 lg:right-102 lg:mb-0'>
          <CalendarDays
            aria-hidden='true'
            className='text-primary pointer-events-none absolute top-15 left-18 z-1 size-23'
          />
          <Seletor
            rotulo='Período analisado'
            {...escolher}
            className='h-52 max-w-full lg:w-389'
            selectClassName='fs-15.5 rd-16 border-white bg-white/90 pl-57 !pr-28 tracking-[-0.03em] shadow-card'
          >
            <option value={3}>
              Últimos 3 meses (15 fev 2025 - 15 mai 2025)
            </option>
            <option value={6}>
              Últimos 6 meses (15 nov 2024 - 15 mai 2025)
            </option>
          </Seletor>
        </div>

        <ResumoDoProgresso numeros={numeros} />

        <AbasMoveis
          rotulo='Partes do progresso'
          className='mt-12'
          abas={abas}
          itens={[
            { id: 'evolucao', rotulo: 'Evolução', icone: ChartSpline },
            { id: 'metas', rotulo: 'Metas', icone: TargetIcon },
            { id: 'sessoes', rotulo: 'Sessões', icone: BarsIcon },
            { id: 'marcos', rotulo: 'Marcos', icone: Star },
          ]}
        />
        <div className='grid gap-12 lg:mt-12 lg:grid-cols-[721fr_623fr]'>
          <CartaoDeHabilidades
            className={abas.em('evolucao')}
            aoExplicar={() => setExplicar('evolucao')}
            escolher={escolher}
            historico={historico}
          />

          <ProgressoPorMeta
            className={abas.em('metas')}
            metas={metas}
          />
        </div>

        <div className='mt-12 grid gap-12 lg:mt-13 lg:grid-cols-[721fr_623fr]'>
          <div className='grid content-start gap-13'>
            <Tendencias
              className={abas.em('evolucao')}
              historicoCompleto={historicoCompleto}
            />

            <MarcosObservados
              className={abas.em('marcos')}
              marcos={marcos}
            />
          </div>

          <div className='grid content-start gap-11'>
            <CartaoDeSessoes
              className={abas.em('sessoes')}
              aoExplicar={() => setExplicar('relacao')}
              escolher={escolher}
              historico={historico}
            />
            <Cartao
              className={cx(
                'atraso-5 animate-surgir relative overflow-hidden p-14 lg:h-108 lg:p-0',
                abas.em('marcos', 'sessoes'),
              )}
            >
              <h2 className='fs-15.5 relative z-1 flex items-center gap-10 lg:absolute lg:top-3 lg:left-14'>
                <LightbulbIcon className='size-34' />
                Insight do Capi
              </h2>
              <span className='absolute bottom-0 left-62 hidden h-78 overflow-hidden lg:block'>
                <Capi
                  gesto='explicar'
                  className='w-100'
                />
              </span>
              <p className='fs-13.75 rd-18 mt-8 bg-[#eaf2ff] px-16 py-10 leading-16.5 lg:absolute lg:top-26 lg:right-30 lg:mt-0 lg:w-384 lg:px-26'>
                <Linhas>
                  {[
                    'O Lucas tem mostrado um progresso consistente na',
                    'comunicação e nas habilidades sociais nos últimos meses!',
                    'Manter a prática nas sessões e registrar as conquistas',
                    'diárias ajuda a fortalecer ainda mais esse desenvolvimento.',
                  ]}
                </Linhas>
              </p>
            </Cartao>
          </div>
        </div>
        <ResumoEmCasa className={cx('mt-12', abas.em('metas', 'evolucao'))} />
      </div>
      {explicar === 'evolucao' && (
        <Interpretador
          titulo='Evolução nas habilidades'
          subtitulo={`Lucas Silva, de ${mesesLidos[0]} a ${mesesLidos.at(-1)}`}
          leituras={lerEvolucao(
            historico,
            'profissional',
            'Lucas',
            lerMissao(missao, 'profissional'),
          )}
          grafico={(foco) => (
            <EvolucaoHabilidades
              historico={historico}
              foco={foco}
              grande
            />
          )}
          aoFechar={() => setExplicar(null)}
        />
      )}
      {explicar === 'relacao' && (
        <Interpretador
          titulo='Sessões, anotações e progresso'
          subtitulo={`Lucas Silva, de ${mesesLidos[0]} a ${mesesLidos.at(-1)}`}
          leituras={lerRelacao(historico)}
          grafico={(foco) => (
            <SessoesEProgresso
              historico={historico}
              foco={foco}
              grande
            />
          )}
          aoFechar={() => setExplicar(null)}
        />
      )}
    </AppShell>
  )
}
