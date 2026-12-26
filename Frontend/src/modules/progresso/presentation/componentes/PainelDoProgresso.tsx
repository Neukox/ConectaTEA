import { CalendarDays, ChartSpline, Star } from 'lucide-react'
import { useState } from 'react'
import { TrocarCrianca, type CriancaEmFoco } from '~/modules/foco'
import { Interpretador } from '~/modules/interpretador'
import { lerMissao, ResumoEmCasa, useMissaoAtual } from '~/modules/missoes'
import { portaDoRelogio, usePorta } from '~/shared/application/portas'
import type { Perfil } from '~/shared/domain/perfil'
import { Capi } from '~/shared/capi/Capi'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { diaMesAno, somarMeses } from '~/shared/lib/datas'
import { Cartao, Linhas } from '~/shared/ui'
import { AbasMoveis } from '~/shared/ui/AbasMoveis'
import { BarsIcon, LightbulbIcon, TargetIcon } from '~/shared/ui/icones'
import { useAbas } from '~/shared/ui/useAbas'
import {
  useHistoricoNoPeriodo,
  useResumoDoProgresso,
} from '../../application/useProgresso'
import type { Periodo } from '../../domain/historico'
import { explicarPeriodo } from '../../domain/leituras'
import { lerEvolucao } from '../../domain/lerEvolucao'
import { lerRelacao } from '../../domain/lerRelacao'
import { CartaoDeHabilidades } from './CartaoDeHabilidades'
import { CartaoDeSessoes } from './CartaoDeSessoes'
import { EvolucaoHabilidades } from './EvolucaoHabilidades'
import { MarcosObservados } from './MarcosObservados'
import { ProgressoPorMeta } from './ProgressoPorMeta'
import { ResumoDoProgresso } from './ResumoDoProgresso'
import { SessoesEProgresso } from './SessoesEProgresso'
import { SeletorDePeriodo } from './SeletorDePeriodo'
import { Tendencias } from './Tendencias'

/** Ao trocar o período, o Capi do menu conta o que ele mostra. */
const falaDoPeriodo: Record<Periodo, string[]> = {
  mes: [
    'Este é o mês atual,',
    'dia por dia. Ele muda',
    'quando há um registro.',
  ],
  3: ['Aqui dá para ver se as', 'mudanças recentes', 'continuam.'],
  6: ['Este é o caminho mais', 'longo, com um ponto', 'por mês.'],
}

/** Evolução, metas, sessões e marcos. A leitura do Capi muda conforme quem está vendo. */
export function PainelDoProgresso({
  crianca,
  perfil,
}: {
  crianca: CriancaEmFoco
  perfil: Perfil
}) {
  const abas = useAbas<'evolucao' | 'metas' | 'sessoes' | 'marcos'>('evolucao')
  const [escolhido, setEscolhido] = useState<Periodo>()
  const [explicar, setExplicar] = useState<'evolucao' | 'relacao' | null>(null)
  const missao = useMissaoAtual(crianca.id)
  const { periodo, completo, historico } = useHistoricoNoPeriodo(
    crianca.id,
    escolhido,
  )
  const {
    indicadores: numeros,
    metas,
    marcos,
    insight,
  } = useResumoDoProgresso(crianca.id)
  const hoje = usePorta(portaDoRelogio).hoje()
  const evolucao = lerEvolucao(
    historico,
    perfil,
    crianca.o,
    missao ? lerMissao(missao, perfil) : undefined,
  )
  const subtituloDaLeitura = `${crianca.nome}, de ${historico.datas[0]} a ${historico.datas.at(-1)}`
  const sobreOPeriodo = explicarPeriodo(periodo)
  const escolha = { periodo, aoEscolher: setEscolhido }
  const inicioDe = (p: Periodo) =>
    p === 'mes' ? `${hoje.slice(0, 7)}-01` : somarMeses(hoje, -p)
  return (
    <AppShell
      perfil={perfil}
      capi={
        <CapiDoMenu
          perfil={perfil}
          icone='lampada'
          linhas={
            escolhido
              ? falaDoPeriodo[escolhido]
              : ['Estou aqui para', 'apoiar o seu dia a dia', 'no ConectaTEA.']
          }
        />
      }
    >
      <div className='lg:pr-32 lg:pl-23'>
        <CabecalhoPagina
          titulo={`Progresso ${crianca.do}`}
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
          <SeletorDePeriodo
            rotulo='Período analisado'
            {...escolha}
            detalhe={(p) => `${diaMesAno(inicioDe(p))} - ${diaMesAno(hoje)}`}
            className='h-52 max-w-full lg:w-389'
            selectClassName='fs-15.5 rd-16 border-white bg-white/90 pl-57 !pr-28 tracking-[-0.03em] shadow-card'
          />
        </div>

        <TrocarCrianca className='lg:mt-6' />
        <ResumoDoProgresso
          perfil={perfil}
          crianca={crianca}
          numeros={numeros}
        />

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
            escolha={escolha}
            historico={historico}
          />

          <ProgressoPorMeta
            perfil={perfil}
            className={abas.em('metas')}
            metas={metas}
          />
        </div>

        <div className='mt-12 grid gap-12 lg:mt-13 lg:grid-cols-[721fr_623fr]'>
          <div className='grid content-start gap-13'>
            <Tendencias
              className={abas.em('evolucao')}
              historicoCompleto={completo}
            />

            <MarcosObservados
              perfil={perfil}
              className={abas.em('marcos')}
              marcos={marcos}
            />
          </div>

          <div className='grid content-start gap-11'>
            <CartaoDeSessoes
              className={abas.em('sessoes')}
              aoExplicar={() => setExplicar('relacao')}
              escolha={escolha}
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
                  {insight ?? [
                    evolucao[0]!.frases
                      .slice(0, 2)
                      .map((f) => f.texto)
                      .join(' '),
                  ]}
                </Linhas>
              </p>
            </Cartao>
          </div>
        </div>
        <ResumoEmCasa
          perfil={perfil}
          crianca={crianca.id}
          className={cx('mt-12', abas.em('metas', 'evolucao'))}
        />
      </div>
      {explicar === 'evolucao' && (
        <Interpretador
          titulo='Evolução nas habilidades'
          subtitulo={subtituloDaLeitura}
          leituras={[...evolucao, sobreOPeriodo]}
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
          subtitulo={subtituloDaLeitura}
          leituras={[...lerRelacao(historico), sobreOPeriodo]}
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
