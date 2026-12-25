import { Link } from 'react-router'
import fundo from '~/assets/bg/home.webp'
import { rotas } from '~/shared/config/rotas'
import { LinkPular } from '~/shared/layout/LinkPular'
import { linksDoSite } from '~/shared/layout/linksDoSite'
import { Marca } from '~/shared/layout/Marca'
import { RedesSociais } from '~/shared/layout/SiteFooter'
import { SiteHeader } from '~/shared/layout/SiteHeader'
import { useTitulo } from '~/shared/lib/useTitulo'
import { Continuidade } from '../componentes/Continuidade'
import { Experimente } from '../componentes/Experimente'
import { Faixa } from '../componentes/Faixa'
import { Beneficios } from '../secoes/Beneficios'
import { ChamadaFinal } from '../secoes/ChamadaFinal'
import { GarantiasDaHome } from '../secoes/GarantiasDaHome'
import { Heroi } from '../secoes/Heroi'
import { PassosDaHome } from '../secoes/PassosDaHome'
import { RecursosDaPlataforma } from '../secoes/RecursosDaPlataforma'
import { SolucoesDaHome } from '../secoes/SolucoesDaHome'

export function Home() {
  useTitulo('Cuidado, evolução e acolhimento no TEA')
  return (
    <div
      className='min-h-dvh overflow-x-clip bg-[#f1f8ff] bg-[length:100%_100%] bg-no-repeat'
      style={{ backgroundImage: `url(${fundo})` }}
    >
      <LinkPular />
      <SiteHeader quadro='home' />
      <main
        id='conteudo'
        tabIndex={-1}
        className='mx-auto px-16 pb-19 outline-none lg:w-1672 lg:px-45 lg:pr-40'
      >
        <Heroi />

        <Beneficios />

        <Continuidade />
        <Experimente />

        <SolucoesDaHome />

        <Faixa
          id='recursos'
          titulo='Principais recursos da plataforma'
          texto='Tudo o que você precisa, em um só lugar, com uma experiência simples e acolhedora.'
          className='lg:h-503'
        >
          <RecursosDaPlataforma />
        </Faixa>

        <PassosDaHome />

        <GarantiasDaHome />

        <ChamadaFinal />
      </main>

      <footer
        id='contato'
        className='rounded-t-[2.4rem] bg-white/95'
      >
        <div className='mx-auto flex flex-col items-center gap-14 px-16 py-24 lg:h-89 lg:w-1672 lg:flex-row lg:gap-0 lg:py-0 lg:pr-60 lg:pl-68'>
          <Link
            to={rotas.home}
            aria-label='ConectaTEA, início da página'
            className='rd-10'
          >
            <Marca
              simboloClassName='size-53'
              textoClassName='fs-34 ml-9 mt-3'
            />
          </Link>
          <nav
            aria-label='Rodapé'
            className='lg:ml-136'
          >
            <ul className='fs-18.25 flex flex-wrap justify-center gap-x-46 text-[#1f219c] lg:tracking-[-0.03em]'>
              {[
                ...linksDoSite,
                ['Blog', '#recursos'],
                ['Contato', '#contato'],
              ].map(([r, a]) => (
                <li key={r}>
                  <Link
                    to={rotas.home + a}
                    className='hover:text-primary flex min-h-44 items-center'
                  >
                    {r}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <RedesSociais
            className='gap-20 lg:ml-auto'
            iconeClassName='size-32'
          />
        </div>
      </footer>
    </div>
  )
}
