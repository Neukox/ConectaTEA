import { useState } from 'react'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiResponsavel } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { contem } from '~/shared/lib/texto'
import { Cartao, EstadoVazio } from '~/shared/ui'
import { useMinhasCriancas } from '../../application/useCriancas'
import { CartaoDaFamilia } from '../componentes/CartaoDaFamilia'
import { FiltrosDaFamilia } from '../componentes/FiltrosDaFamilia'

/** Altura de cada cartão no design, na ordem da lista completa. */
const alturas = ['lg:h-183', 'lg:h-188', 'lg:h-193']

export function MinhasCriancas() {
  const minhasCriancas = useMinhasCriancas()
  const [busca, setBusca] = useState('')
  const [idade, setIdade] = useState('')
  const [profissional, setProfissional] = useState('')

  const visiveis = minhasCriancas.filter(
    (c) =>
      contem(c.nome, busca) &&
      (!idade || (idade === 'ate5' ? c.anos <= 5 : c.anos > 5)) &&
      (!profissional ||
        c.profissionais.some(([nome]) => nome === profissional)),
  )

  return (
    <AppShell
      perfil='responsavel'
      capi={
        <CapiResponsavel
          linhas={[
            'Aqui você vê todas',
            'as crianças vinculadas',
            'à sua conta. Toque em',
            '“Ver detalhes” para',
            'acompanhar o progresso',
            'de cada uma!',
          ]}
        />
      }
    >
      <div className='lg:pr-25 lg:pl-20'>
        <CabecalhoPagina
          titulo='Minhas crianças'
          subtitulo='Acompanhe o progresso e as informações das crianças vinculadas à sua conta.'
          tituloClassName='fs-44.5'
          subtituloClassName='fs-22.5'
          className='lg:h-129 lg:pt-19 lg:pl-17'
        />
        <FiltrosDaFamilia
          busca={busca}
          aoBuscar={setBusca}
          idade={idade}
          profissional={profissional}
          criancas={minhasCriancas}
          aoMudarIdade={setIdade}
          aoMudarProfissional={setProfissional}
        />

        <p
          className='sr-only'
          role='status'
        >
          {visiveis.length} crianças encontradas
        </p>
        <ul className='mt-12 grid grid-cols-1 gap-12 lg:mt-18 lg:gap-19'>
          {visiveis.map((c, i) => (
            <li
              key={c.nome}
              className='animate-surgir'
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <CartaoDaFamilia
                crianca={c}
                className={alturas[minhasCriancas.indexOf(c)]}
              />
            </li>
          ))}
        </ul>
        {visiveis.length === 0 && (
          <Cartao className='mt-18'>
            <EstadoVazio>
              Nenhuma criança encontrada com esses filtros.
            </EstadoVazio>
          </Cartao>
        )}
      </div>
    </AppShell>
  )
}
