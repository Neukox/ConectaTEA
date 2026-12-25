import { Clock } from 'lucide-react'
import { useUsuario } from '~/modules/autenticacao'
import {
  ComCriancaEmFoco,
  TrocarCrianca,
  type CriancaEmFoco,
} from '~/modules/foco'
import { MissaoHoje } from '~/modules/missoes'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { DataDeHoje } from '~/shared/layout/DataDeHoje'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { Linhas } from '~/shared/ui'
import { AbasMoveis } from '~/shared/ui/AbasMoveis'
import { DocIcon, TargetIcon } from '~/shared/ui/icones'
import { useAbas } from '~/shared/ui/useAbas'
import { useResumoDaFamilia } from '../../application/usePainel'
import { AtividadesRecentes } from '../componentes/AtividadesRecentes'
import { MinhaCrianca } from '../componentes/MinhaCrianca'
import { ProgressoCompartilhado } from '../componentes/ProgressoCompartilhado'
import { SessaoSeguinte } from '../componentes/SessaoSeguinte'
import { UltimasAnotacoes } from '../componentes/UltimasAnotacoes'
import { VincularOutra } from '../componentes/VincularOutra'

export function DashboardResponsavel() {
  const { nome } = useUsuario('responsavel')
  return (
    <ComCriancaEmFoco
      perfil='responsavel'
      titulo={`Olá, ${nome}!`}
    >
      {(crianca) => <PainelDaCrianca crianca={crianca} />}
    </ComCriancaEmFoco>
  )
}

function PainelDaCrianca({ crianca }: { crianca: CriancaEmFoco }) {
  const { nome } = useUsuario('responsavel')
  const { proximaSessao, atividades } = useResumoDaFamilia(crianca.id)
  const abas = useAbas<'progresso' | 'anotacoes' | 'atividade'>('progresso')
  return (
    <AppShell
      perfil='responsavel'
      capi={
        <CapiDoMenu
          perfil='responsavel'
          linhas={[
            'Aqui você acompanha',
            'tudo o que os profissionais',
            'compartilham sobre',
            'o desenvolvimento',
            'do seu filho.',
          ]}
        />
      }
    >
      <div className='lg:pr-26 lg:pl-22'>
        <CabecalhoPagina
          titulo={`Olá, ${nome}!`}
          subtitulo={
            <Linhas>
              {[
                'Aqui você acompanha as informações que os profissionais',
                `compartilham sobre ${crianca.o} no ConectaTEA.`,
              ]}
            </Linhas>
          }
          tituloClassName='fs-37.75'
          subtituloClassName='fs-18.75 leading-22.75 max-lg:hidden'
          className='lg:h-116 lg:pt-18 lg:pl-14'
        />
        <DataDeHoje className='mb-10 w-fit lg:absolute lg:top-42 lg:right-107 lg:mb-0 lg:w-308' />

        <TrocarCrianca />
        <MissaoHoje
          crianca={crianca.id}
          className='mb-12 lg:mb-13'
        />
        <div className='flex flex-col gap-12 lg:grid lg:grid-cols-[575fr_752fr] lg:gap-13'>
          <div className='contents content-start gap-12 lg:grid'>
            <MinhaCrianca crianca={crianca} />

            <SessaoSeguinte
              crianca={crianca.id}
              sessao={proximaSessao}
            />

            <AbasMoveis
              rotulo='Novidades'
              className='mb-0'
              abas={abas}
              itens={[
                { id: 'progresso', rotulo: 'Progresso', icone: TargetIcon },
                { id: 'anotacoes', rotulo: 'Anotações', icone: DocIcon },
                { id: 'atividade', rotulo: 'Atividade', icone: Clock },
              ]}
            />
            <AtividadesRecentes
              className={abas.em('atividade')}
              atividades={atividades}
            />
          </div>

          <div className='grid content-start gap-12'>
            <ProgressoCompartilhado
              crianca={crianca}
              className={abas.em('progresso')}
            />

            <UltimasAnotacoes
              crianca={crianca}
              className={abas.em('anotacoes')}
            />

            <VincularOutra />
          </div>
        </div>
      </div>
    </AppShell>
  )
}
