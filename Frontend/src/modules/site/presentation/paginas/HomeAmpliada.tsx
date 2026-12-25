import { LinkPular } from '~/shared/layout/LinkPular'
import { useTitulo } from '~/shared/lib/useTitulo'
import { Beneficios } from '../secoes-ampliadas/Beneficios'
import { ComoFunciona } from '../secoes-ampliadas/ComoFunciona'
import { Hero } from '../secoes-ampliadas/Hero'
import { Recursos } from '../secoes-ampliadas/Recursos'
import { Seguranca } from '../secoes-ampliadas/Seguranca'
import { Solucoes } from '../secoes-ampliadas/Solucoes'

/** Versão da home em quadros de altura cheia, um para cada seção. */
export function HomeAmpliada() {
  useTitulo('Conheça a plataforma')
  return (
    <>
      <LinkPular />
      <main
        id='conteudo'
        tabIndex={-1}
        className='outline-none'
      >
        <Hero />
        <Beneficios />
        <Solucoes />
        <Recursos />
        <ComoFunciona />
        <Seguranca />
      </main>
    </>
  )
}
