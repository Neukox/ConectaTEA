import { CalendarDays } from 'lucide-react'
import { useState } from 'react'
import { useUsuario } from '~/modules/autenticacao'
import { Interpretador } from '~/modules/interpretador'
import { lerMetas, RoscaDeMetas, useContagemDeMetas } from '~/modules/metas'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { DataDeHoje } from '~/shared/layout/DataDeHoje'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { AbasMoveis } from '~/shared/ui/AbasMoveis'
import { DocIcon, TargetIcon } from '~/shared/ui/icones'
import { useAbas } from '~/shared/ui/useAbas'
import { AcessoRapido } from '../componentes/AcessoRapido'
import { AnotacoesCompartilhadas } from '../componentes/AnotacoesCompartilhadas'
import { Indicadores } from '../componentes/Indicadores'
import { MetasGerais } from '../componentes/MetasGerais'
import { ProximasSessoes } from '../componentes/ProximasSessoes'

export function DashboardProfissional() {
  const { nome } = useUsuario('profissional')
  const contagem = useContagemDeMetas()
  const [explicar, setExplicar] = useState(false)
  const abas = useAbas<'sessoes' | 'anotacoes' | 'metas'>('sessoes')

  return (
    <AppShell
      perfil='profissional'
      capi={
        <CapiDoMenu
          perfil='profissional'
          linhas={[
            'Estou aqui para',
            'apoiar o seu dia a dia',
            'no ConectaTEA.',
          ]}
        />
      }
    >
      <div className='lg:pr-35 lg:pl-23'>
        <CabecalhoPagina
          titulo={`Olá, ${nome}!`}
          subtitulo='Aqui está um resumo do seu trabalho no ConectaTEA.'
          className='lg:h-116 lg:pl-5'
        />
        <DataDeHoje className='w-fit lg:absolute lg:top-45 lg:right-111 lg:w-303' />

        <Indicadores contagem={contagem} />

        <AbasMoveis
          rotulo='Partes do painel'
          className='mt-12'
          abas={abas}
          itens={[
            { id: 'sessoes', rotulo: 'Sessões', icone: CalendarDays },
            { id: 'anotacoes', rotulo: 'Anotações', icone: DocIcon },
            { id: 'metas', rotulo: 'Metas', icone: TargetIcon },
          ]}
        />
        <div className='grid gap-14 lg:mt-14 lg:h-349 lg:grid-cols-[444fr_441fr_442fr]'>
          <ProximasSessoes className={abas.em('sessoes')} />

          <AnotacoesCompartilhadas className={abas.em('anotacoes')} />

          <MetasGerais
            className={abas.em('metas')}
            contagem={contagem}
            aoExplicar={() => setExplicar(true)}
          />
        </div>

        <AcessoRapido />
      </div>
      {explicar && (
        <Interpretador
          titulo='Progresso geral das metas'
          subtitulo='Todas as crianças que você acompanha'
          leituras={lerMetas(contagem)}
          grafico={(foco) => (
            <div className='flex flex-wrap items-center justify-center gap-20 py-14'>
              <RoscaDeMetas
                contagem={contagem}
                foco={foco}
              />
            </div>
          )}
          aoFechar={() => setExplicar(false)}
        />
      )}
    </AppShell>
  )
}
