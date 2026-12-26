import {
  ComCriancaEmFoco,
  TrocarCrianca,
  type CriancaEmFoco,
} from '~/modules/foco'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { useSessoesDaCrianca } from '../../application/useSessoes'
import { resumir } from '../../domain/sessao'
import { ListaComDetalhe } from '../componentes/ListaComDetalhe'
import { ResumoDaFamilia } from '../componentes/ResumoDaFamilia'
import { useListaDeSessoes } from '../componentes/useListaDeSessoes'

export function SessoesResponsavel() {
  return (
    <ComCriancaEmFoco
      perfil='responsavel'
      titulo='Sessões'
    >
      {(crianca) => <SessoesDaCrianca crianca={crianca} />}
    </ComCriancaEmFoco>
  )
}

function SessoesDaCrianca({ crianca }: { crianca: CriancaEmFoco }) {
  const sessoes = useSessoesDaCrianca(crianca.id)
  const lista = useListaDeSessoes(sessoes)
  return (
    <AppShell
      perfil='responsavel'
      capi={
        <CapiDoMenu
          perfil='responsavel'
          linhas={[
            'Aqui você vê',
            'as sessões que já',
            'foram e as que',
            'estão por vir.',
          ]}
        />
      }
    >
      <div className='lg:pr-30 lg:pl-22'>
        <CabecalhoPagina
          titulo={`Sessões ${crianca.do}`}
          subtitulo='Veja quantas já aconteceram, qual é a próxima e o que foi trabalhado.'
          tituloClassName='fs-40'
          subtituloClassName='fs-21.5'
          className='lg:h-115 lg:pt-20 lg:pl-3'
        />
        <TrocarCrianca />
        <ResumoDaFamilia resumo={resumir(sessoes)} />
        <ListaComDetalhe
          lista={lista}
          perfil='responsavel'
        />
      </div>
    </AppShell>
  )
}
