import { ArrowRight, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import {
  ComCriancaEmFoco,
  retratoNa,
  TrocarCrianca,
  type CriancaEmFoco,
} from '~/modules/foco'
import { fichaDe } from '~/shared/config/rotas'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { useDestaque } from '~/shared/lib/destaque'
import { contar, contem } from '~/shared/lib/texto'
import { comTransicao } from '~/shared/lib/transicao'
import { Avatar, Botao, Cartao, EstadoVazio } from '~/shared/ui'
import { useAnotacoes } from '../../application/useAnotacoes'
import type { Anotacao, Visibilidade } from '../../domain/anotacao'
import { AtalhoDoArquivo } from '../componentes/AtalhoDoArquivo'
import { BoasPraticas } from '../componentes/BoasPraticas'
import { CartaoDeAnotacao } from '../componentes/CartaoDeAnotacao'
import { EditarAnotacao } from '../componentes/EditarAnotacao'
import { FiltrosDeAnotacoes } from '../componentes/FiltrosDeAnotacoes'
import { NovaAnotacao } from '../componentes/NovaAnotacao'

export function AnotacoesProfissional() {
  return (
    <ComCriancaEmFoco
      perfil='profissional'
      titulo='Anotações'
      extra={<AtalhoDoArquivo className='mt-14' />}
    >
      {(crianca) => <AnotacoesDaCrianca crianca={crianca} />}
    </ComCriancaEmFoco>
  )
}

function AnotacoesDaCrianca({ crianca }: { crianca: CriancaEmFoco }) {
  const lista = useAnotacoes(crianca.id)
  const destaque = useDestaque()
  const [filtro, setFiltro] = useState<Visibilidade | null>(null)
  const [busca, setBusca] = useState('')
  const [criando, setCriando] = useState(false)
  const [editando, setEditando] = useState<Anotacao | null>(null)
  const [aberta, setAberta] = useState<string | null>(null)
  const [fixadas, setFixadas] = useState<string[]>([])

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

  const alternarFixada = (id: string) =>
    comTransicao(() =>
      setFixadas((f) =>
        f.includes(id) ? f.filter((outra) => outra !== id) : [...f, id],
      ),
    )

  return (
    <AppShell
      perfil='profissional'
      capi={
        <CapiDoMenu
          perfil='profissional'
          icone='lampada'
          linhas={['Escolha com calma', 'quem vai ler cada', 'anotação.']}
        />
      }
    >
      <div className='lg:pr-34 lg:pl-22'>
        <div className='flex items-start gap-12 lg:h-117'>
          <CabecalhoPagina
            titulo={`Anotações ${crianca.do}`}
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

        <TrocarCrianca />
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
              {contar(visiveis.length, 'anotação', 'anotações')} na lista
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
                    aoEditar={() => setEditando(a)}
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
                {lista.length
                  ? 'Nenhuma anotação encontrada com esse filtro.'
                  : 'A primeira anotação aparece aqui.'}
              </EstadoVazio>
            )}
          </div>

          <div className='grid content-start gap-14'>
            <Cartao
              aria-label='Criança'
              className='atraso-1 animate-surgir flex items-center gap-18 p-16 max-lg:hidden'
            >
              <Avatar
                src={retratoNa(crianca, 'anotacoes')}
                className='size-92'
              />
              <div>
                <p className='fs-22 text-navy leading-28 font-bold'>
                  {crianca.nome}
                </p>
                <p className='fs-16 leading-24'>
                  {[`${crianca.anos} anos`, crianca.nivel]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
                <Link
                  to={fichaDe('profissional', crianca.id)}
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
            <AtalhoDoArquivo />
          </div>
        </div>
      </div>
      {editando && (
        <EditarAnotacao
          crianca={crianca.id}
          anotacao={editando}
          aoFechar={() => setEditando(null)}
        />
      )}
      {criando && (
        <NovaAnotacao
          crianca={crianca}
          aoFechar={() => setCriando(false)}
        />
      )}
    </AppShell>
  )
}
