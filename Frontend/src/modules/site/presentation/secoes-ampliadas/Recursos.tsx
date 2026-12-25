import fundo from '~/assets/bg/recursos.webp'
import { BarsIcon } from '~/shared/ui/icones'
import { Quadro } from './Quadro'
import { EvolucaoGeral } from './recursos/EvolucaoGeral'
import { RecursoAnotacoes } from './recursos/RecursoAnotacoes'
import { RecursoBiblioteca } from './recursos/RecursoBiblioteca'
import { RecursoCriancas } from './recursos/RecursoCriancas'
import { RecursoMetas } from './recursos/RecursoMetas'
import { RecursoSessoes } from './recursos/RecursoSessoes'
import { Cabecalho, Cartao, Coracao } from './recursos/pecas'

export const linha =
  'group rd-16 relative flex items-center border border-[#eaf1fc] bg-white transition-colors hover:border-line-strong hover:bg-[#f8fbff]'

export function Recursos() {
  return (
    <Quadro
      id='recursos'
      fundo={fundo}
      className='lg:pt-72 lg:pr-32 lg:pl-40'
    >
      <h2
        id='recursos-titulo'
        className='fs-34 lg:fs-54.5 leading-[1.12] font-extrabold tracking-[-0.022em] lg:pl-48 lg:leading-64'
      >
        Principais recursos{' '}
        <span className='texto-degrade bg-[linear-gradient(90deg,#0a4cf5,#0a66ff)]'>
          da plataforma
        </span>
      </h2>
      <p className='fs-18.5 lg:fs-27 mt-8 leading-[1.35] lg:mt-2 lg:pl-48'>
        Tudo o que você precisa, em um só lugar, com uma experiência simples e
        acolhedora.
      </p>

      <ul className='faixa-movel mt-22 gap-14 lg:mt-26 lg:grid lg:grid-cols-[525fr_504fr_529fr] lg:gap-x-21 max-lg:[&>li]:w-330 lg:[&>li]:h-438'>
        <RecursoCriancas />

        <RecursoMetas />

        <RecursoSessoes />
      </ul>

      <ul className='faixa-movel mt-16 gap-14 lg:mt-20 lg:grid lg:grid-cols-[525fr_616fr_426fr] lg:gap-x-15 max-lg:[&>li]:w-330 lg:[&>li]:h-277 lg:[&>li:first-child]:mr-6'>
        <RecursoAnotacoes />

        <Cartao estilo='bg-[linear-gradient(130deg,#f8f0fe,#f3edfe_60%,#efe9fe)]'>
          <Coracao className='top-190 left-114 w-34 text-[#d9d0fb]' />
          <Cabecalho
            icone={BarsIcon}
            tom='roxo'
            titulo='Relatórios'
            texto={[
              'Acompanhe o progresso',
              'com dados visuais e',
              'relatórios completos.',
            ]}
            className='!gap-18 lg:pt-15 lg:pl-17'
            tituloClassName='lg:!fs-28'
            textoClassName='fs-15.75 leading-20.5 lg:tracking-[-0.03em]'
          />
          <EvolucaoGeral />
        </Cartao>

        <RecursoBiblioteca />
      </ul>
    </Quadro>
  )
}
