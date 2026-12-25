import { ArrowRight, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import lucas from '~/assets/avatar/lucas-anotacoes.webp'
import { rotas } from '~/shared/config/rotas'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiProfissional } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { useDestaque } from '~/shared/lib/destaque'
import { contem } from '~/shared/lib/texto'
import { comTransicao } from '~/shared/lib/transicao'
import { Avatar, Botao, Cartao, EstadoVazio } from '~/shared/ui'
import { useAnotacoes } from '../../application/useAnotacoes'
import type { Visibilidade } from '../../domain/anotacao'
import { BoasPraticas } from '../componentes/BoasPraticas'
import { CartaoDeAnotacao } from '../componentes/CartaoDeAnotacao'
import { FiltrosDeAnotacoes } from '../componentes/FiltrosDeAnotacoes'
import { NovaAnotacao } from '../componentes/NovaAnotacao'

export function AnotacoesProfissional() {
  const lista = useAnotacoes()
  const destaque = useDestaque()
  const [filtro, setFiltro] = useState<Visibilidade | null>(null)
  const [busca, setBusca] = useState('')
  const [criando, setCriando] = useState(false)
  const [aberta, setAberta] = useState<number | null>(null)
  const [fixadas, setFixadas] = useState<number[]>([])

  const visiveis = lista
    .filter(
      (a) =>
        (!filtro || a.visibilidade === filtro) &&
        contem(
          [a.titulo, a.autor, ...a.texto, ...a.temas.map((t) => t.nome)].join(
            ' ',
          ),
          busca,
        ),
    )
    .sort(
      (a, b) => Number(fixadas.includes(b.id)) - Number(fixadas.includes(a.id)),
    )

  const alternarFixada = (id: number) =>
    comTransicao(() =>
      setFixadas((f) =>
        f.includes(id) ? f.filter((outra) => outra !== id) : [...f, id],
      ),
    )

  return (
    <AppShell
      perfil='profissional'
      capi={
        <CapiProfissional
          icone='lampada'
          linhas={['Escolha com calma', 'quem vai ler cada', 'anotação.']}
        />
      }
    >
      <div className='lg:pr-34 lg:pl-22'>
        <div className='flex items-start gap-12 lg:h-117'>
          <CabecalhoPagina
            titulo='Anotações do Lucas'
            subtitulo='Registre observações e escolha quem pode ler cada uma.'
            className='min-w-0 flex-1 lg:pl-5'
          />
          <Botao
            data-treino='nova-anotacao'
            className='fs-16.5 lg:fs-19 rd-16 max-lg:shadow-lift h-48 gap-10 px-18 max-lg:fixed max-lg:right-16 max-lg:bottom-78 max-lg:z-15 lg:mt-36 lg:mr-70 lg:h-55 lg:w-224'
            onClick={() => setCriando(true)}
          >
            <Plus
              aria-hidden='true'
              className='size-22'
            />
            Nova anotação
          </Botao>
        </div>

        <div className='grid gap-14 lg:grid-cols-[934fr_402fr]'>
          <div className='min-w-0'>
            <FiltrosDeAnotacoes
              busca={busca}
              aoBuscar={setBusca}
              filtro={filtro}
              aoFiltrar={setFiltro}
              lista={lista}
            />

            <p
              className='sr-only'
              role='status'
            >
              {visiveis.length} anotações na lista
            </p>
            <ul className='mt-12 grid grid-cols-1 gap-10'>
              {visiveis.map((a) => (
                <li
                  key={a.id}
                  style={{ viewTransitionName: `anotacao-${a.id}` }}
                >
                  <CartaoDeAnotacao
                    anotacao={a}
                    nova={destaque === `anotacao-${a.id}`}
                    fixada={fixadas.includes(a.id)}
                    inteira={aberta === a.id}
                    aoFixar={() => alternarFixada(a.id)}
                    aoAlternar={() =>
                      setAberta((v) => (v === a.id ? null : a.id))
                    }
                  />
                </li>
              ))}
            </ul>
            {visiveis.length === 0 && (
              <EstadoVazio>
                Nenhuma anotação encontrada com esse filtro.
              </EstadoVazio>
            )}
          </div>

          <div className='grid content-start gap-14'>
            <Cartao
              aria-label='Criança'
              className='atraso-1 animate-surgir flex items-center gap-18 p-16 max-lg:hidden'
            >
              <Avatar
                src={lucas}
                className='size-92'
              />
              <div>
                <p className='fs-22 text-navy leading-28 font-bold'>
                  Lucas Silva
                </p>
                <p className='fs-16 leading-24'>8 anos · TEA Nível 1</p>
                <Link
                  to={rotas.prof.crianca}
                  className='fs-15 group text-primary mt-3 inline-flex items-center gap-8 rounded-md font-medium hover:underline'
                >
                  Ver perfil da criança
                  <ArrowRight
                    aria-hidden='true'
                    className='size-16 transition-transform group-hover:translate-x-3'
                  />
                </Link>
              </div>
            </Cartao>
            <BoasPraticas />
          </div>
        </div>
      </div>
      {criando && <NovaAnotacao aoFechar={() => setCriando(false)} />}
    </AppShell>
  )
}
