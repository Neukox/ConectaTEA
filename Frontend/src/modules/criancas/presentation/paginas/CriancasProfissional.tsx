import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { useDestaque } from '~/shared/lib/destaque'
import { contar, contem } from '~/shared/lib/texto'
import { Botao, Cartao, EstadoVazio } from '~/shared/ui'
import { useCriancas } from '../../application/useCriancas'
import { Arquivadas } from '../componentes/Arquivadas'
import { CartaoDaCrianca } from '../componentes/CartaoDaCrianca'
import { filtrosIniciais } from '../componentes/filtros'
import { FiltrosDeCriancas } from '../componentes/FiltrosDeCriancas'
import { NovaCrianca } from '../componentes/NovaCrianca'

export function CriancasProfissional() {
  const criancas = useCriancas()
  const destaque = useDestaque()
  const [criando, setCriando] = useState(false)
  const [filtros, setFiltros] = useState(filtrosIniciais)

  const visiveis = useMemo(
    () =>
      criancas.filter(
        (c) =>
          contem(c.nome, filtros.busca) &&
          (!filtros.idade ||
            (filtros.idade === 'ate5' ? c.anos <= 5 : c.anos > 5)) &&
          (!filtros.status || c.status === filtros.status) &&
          (!filtros.metas ||
            (filtros.metas === 'ate3' ? c.ativas <= 3 : c.ativas > 3)),
      ),
    [criancas, filtros],
  )

  return (
    <AppShell
      perfil='profissional'
      mostrarCoracao={false}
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
      <div className='lg:pr-31 lg:pl-23'>
        <div className='flex flex-wrap items-start justify-between lg:h-117'>
          <CabecalhoPagina
            titulo='Crianças'
            subtitulo={
              criancas.length
                ? `Você acompanha ${criancas.length} ${criancas.length === 1 ? 'criança' : 'crianças'} no ConectaTEA.`
                : 'As crianças que você acompanha aparecem aqui.'
            }
            className='lg:pl-5'
          />
          <Botao
            className='fs-16.5 lg:fs-20 rd-16 max-lg:shadow-lift h-48 gap-10 px-18 max-lg:fixed max-lg:right-16 max-lg:bottom-78 max-lg:z-15 lg:mt-36 lg:h-55 lg:w-224 lg:gap-14'
            onClick={() => setCriando(true)}
          >
            <Plus
              aria-hidden='true'
              className='size-22'
            />
            Nova criança
          </Botao>
        </div>

        <FiltrosDeCriancas
          filtros={filtros}
          aoMudar={setFiltros}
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
        <ul className='mt-13 grid gap-14'>
          {visiveis.map((c, i) => (
            <li
              key={c.id}
              className='animate-surgir'
              style={{
                animationDelay: `${i * 60}ms`,
                viewTransitionName: `crianca-${c.id}`,
              }}
            >
              <CartaoDaCrianca
                crianca={c}
                nova={destaque === `crianca-${c.id}`}
              />
            </li>
          ))}
        </ul>
        {visiveis.length === 0 && (
          <Cartao className='mt-14'>
            <EstadoVazio>
              {criancas.length
                ? 'Nenhuma criança encontrada com esses filtros.'
                : 'Toque em “Nova criança” para fazer o primeiro cadastro.'}
            </EstadoVazio>
          </Cartao>
        )}
        <Arquivadas perfil='profissional' />
      </div>
      {criando && <NovaCrianca aoFechar={() => setCriando(false)} />}
    </AppShell>
  )
}
