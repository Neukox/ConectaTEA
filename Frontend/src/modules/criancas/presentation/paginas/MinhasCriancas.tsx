import { useState } from 'react'
import { Link } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { contar, contem } from '~/shared/lib/texto'
import { Cartao, EstadoVazio } from '~/shared/ui'
import { useMinhasCriancas } from '../../application/useCriancas'
import { Arquivadas } from '../componentes/Arquivadas'
import { CartaoDaFamilia } from '../componentes/CartaoDaFamilia'
import { FiltrosDaFamilia } from '../componentes/FiltrosDaFamilia'

/** Altura de cada cartão no design, na ordem da lista completa; depois, repete. */
const alturas = ['lg:h-183', 'lg:h-188', 'lg:h-193']

export function MinhasCriancas() {
  const minhasCriancas = useMinhasCriancas()
  const [busca, setBusca] = useState('')
  const [idade, setIdade] = useState('')
  const [profissional, setProfissional] = useState('')
  const [soAcompanhamento, setSoAcompanhamento] = useState(false)

  const visiveis = minhasCriancas.filter(
    (c) =>
      contem(c.nome, busca) &&
      (!soAcompanhamento || c.status === 'Em acompanhamento') &&
      (!idade || (idade === 'ate5' ? c.anos <= 5 : c.anos > 5)) &&
      (!profissional ||
        c.profissionais.some(([nome]) => nome === profissional)),
  )

  return (
    <AppShell
      perfil='responsavel'
      capi={
        <CapiDoMenu
          perfil='responsavel'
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
          soAcompanhamento={soAcompanhamento}
          criancas={minhasCriancas}
          aoMudarIdade={setIdade}
          aoMudarProfissional={setProfissional}
          aoMudarAcompanhamento={setSoAcompanhamento}
        />

        <p
          className='sr-only'
          role='status'
        >
          {contar(
            visiveis.length,
            'criança encontrada',
            'crianças encontradas',
          )}
        </p>
        <ul className='mt-12 grid grid-cols-1 gap-12 lg:mt-18 lg:gap-19'>
          {visiveis.map((c, i) => (
            <li
              key={c.id}
              className='animate-surgir'
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <CartaoDaFamilia
                crianca={c}
                className={alturas[minhasCriancas.indexOf(c) % alturas.length]}
              />
            </li>
          ))}
        </ul>
        {visiveis.length === 0 && (
          <Cartao className='mt-18'>
            <EstadoVazio>
              {minhasCriancas.length ? (
                'Nenhuma criança encontrada com esses filtros.'
              ) : (
                <>
                  Nenhuma criança na sua conta ainda.{' '}
                  <Link
                    to={rotas.resp.vincular}
                    className='text-primary font-semibold underline underline-offset-3'
                  >
                    Vincular com o código do convite
                  </Link>
                </>
              )}
            </EstadoVazio>
          </Cartao>
        )}
        <Arquivadas perfil='responsavel' />
      </div>
    </AppShell>
  )
}
