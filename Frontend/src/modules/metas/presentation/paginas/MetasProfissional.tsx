import { CalendarDays, ChevronLeft } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import lucas from '~/assets/avatar/lucas-metas.webp'
import { Capi } from '~/shared/capi/Capi'
import { rotas } from '~/shared/config/rotas'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiProfissional } from '~/shared/layout/CapiMenu'
import { cx } from '~/shared/lib/cx'
import { useDestaque } from '~/shared/lib/destaque'
import { useTitulo } from '~/shared/lib/useTitulo'
import { Avatar, Cartao, EstadoVazio, Linhas } from '~/shared/ui'
import { AbasMoveis } from '~/shared/ui/AbasMoveis'
import { BarsIcon, LightbulbIcon, TargetIcon } from '~/shared/ui/icones'
import { useAbas } from '~/shared/ui/useAbas'
import { useAviso } from '~/shared/ui/useAviso'
import { useAlterarMeta, useMetas } from '../../application/useMetas'
import {
  alternarPausa,
  avancar,
  type Meta,
  type StatusMeta,
} from '../../domain/meta'
import { FiltroDeMetas } from '../componentes/FiltroDeMetas'
import { filtros } from '../componentes/filtros'
import { ItemDeMeta } from '../componentes/ItemDeMeta'
import { NovaMeta } from '../componentes/NovaMeta'
import { ProximosPrazos } from '../componentes/ProximosPrazos'
import { ResumoDasMetas } from '../componentes/ResumoDasMetas'

export function MetasProfissional() {
  useTitulo('Metas do Lucas')
  const avisar = useAviso()
  const metas = useMetas()
  const alterar = useAlterarMeta()
  const destaque = useDestaque()
  const [filtro, setFiltro] = useState(0)
  const [criando, setCriando] = useState(false)
  const [festa, setFesta] = useState<number | null>(null)
  const abas = useAbas<'metas' | 'resumo' | 'prazos'>('metas')
  const contar = (st?: StatusMeta) =>
    metas.filter((m) => !st || m.status === st).length
  const status = filtros[filtro]?.status
  const visiveis = metas.filter((m) => !status || m.status === status)

  function subirUmPasso({ id, titulo, valor, status }: Meta) {
    const depois = avancar({ valor })
    alterar({ id, ...depois }, () => {
      const chegou = depois.status === 'Concluída'
      if (chegou) setFesta(id)
      avisar(
        chegou
          ? `Meta alcançada: ${titulo}!`
          : `${titulo} agora está em ${depois.valor}%.`,
        () => alterar({ id, valor, status }),
      )
    })
  }

  function pausarOuRetomar({ id, titulo, status }: Meta) {
    alterar({ id, ...alternarPausa({ status }) }, () =>
      avisar(
        `${titulo} foi ${status === 'Pausada' ? 'retomada' : 'pausada'}.`,
        () => alterar({ id, status }),
      ),
    )
  }

  return (
    <AppShell
      perfil='profissional'
      capi={
        <CapiProfissional
          icone='lampada'
          linhas={[
            'As metas ajudam o',
            'Lucas a desenvolver',
            'novas habilidades',
            'passo a passo!',
          ]}
        />
      }
    >
      <div className='grid gap-19 lg:grid-cols-[916fr_431fr] lg:pr-26 lg:pl-23'>
        <div className='min-w-0'>
          <Link
            to={rotas.prof.criancas}
            className='fs-15.5 group text-primary inline-flex h-44 items-center gap-10 rounded-md font-medium hover:underline lg:h-52 lg:pt-20 lg:pl-3'
          >
            <ChevronLeft
              aria-hidden='true'
              className='size-18 transition-transform group-hover:-translate-x-3'
              strokeWidth={2.5}
            />
            Voltar para Crianças
          </Link>
          <div className='animate-surgir flex items-center gap-14 lg:mt-6 lg:gap-20 lg:pl-3'>
            <Avatar
              src={lucas}
              className='size-58 lg:size-88'
            />
            <div>
              <h1 className='titulo-pagina fs-36.5 leading-43 font-extrabold tracking-[-0.022em]'>
                Metas do Lucas
              </h1>
              <p className='subtitulo-pagina fs-18.75 mt-1 leading-25'>
                Planeje, acompanhe e registre o desenvolvimento das metas.
              </p>
            </div>
          </div>

          <AbasMoveis
            rotulo='Partes da página'
            className='mt-14'
            abas={abas}
            itens={[
              { id: 'metas', rotulo: 'Metas', icone: TargetIcon },
              { id: 'resumo', rotulo: 'Resumo', icone: BarsIcon },
              { id: 'prazos', rotulo: 'Prazos', icone: CalendarDays },
            ]}
          />
          <FiltroDeMetas
            className={abas.em('metas')}
            filtro={filtro}
            aoFiltrar={setFiltro}
            contar={contar}
            aoCriar={() => setCriando(true)}
          />

          <Cartao
            aria-label='Lista de metas'
            className={cx(
              'mt-12 p-8 lg:mt-19 lg:p-14 lg:pt-16',
              abas.em('metas'),
            )}
          >
            <p
              className='sr-only'
              role='status'
            >
              Mostrando {visiveis.length} metas de exemplo
            </p>
            <ul className='grid gap-13'>
              {visiveis.map((m, i) => (
                <ItemDeMeta
                  key={m.id}
                  meta={m}
                  posicao={i}
                  nova={destaque === `meta-${m.id}`}
                  emFesta={festa === m.id}
                  aoAvancar={() => subirUmPasso(m)}
                  aoPausar={() => pausarOuRetomar(m)}
                />
              ))}
            </ul>
            {visiveis.length === 0 && (
              <EstadoVazio>Nenhuma meta neste status.</EstadoVazio>
            )}
          </Cartao>
        </div>

        <div className='grid content-start gap-16 lg:mt-91'>
          <ResumoDasMetas
            className={abas.em('resumo')}
            contar={contar}
          />

          <ProximosPrazos className={abas.em('prazos')} />

          <Cartao
            className={cx(
              'atraso-3 animate-surgir relative overflow-hidden py-15 pr-130 pl-23 lg:h-157',
              abas.em('resumo', 'prazos'),
            )}
          >
            <h2 className='fs-19.5 flex items-center gap-10 lg:-ml-9'>
              <LightbulbIcon className='size-40' />
              Dica do Capi
            </h2>
            <p className='fs-15 mt-10 leading-21'>
              <Linhas>
                {[
                  'Defina metas específicas e observáveis.',
                  'Pequenos avanços também são grandes',
                  'conquistas!',
                ]}
              </Linhas>
            </p>
            <span className='absolute top-26 right-13 size-114 overflow-hidden rounded-full bg-[linear-gradient(160deg,#d5ecff,#eaf6ff)]'>
              <Capi className='mt-8 -ml-13 w-140' />
            </span>
          </Cartao>
        </div>
      </div>
      {criando && <NovaMeta aoFechar={() => setCriando(false)} />}
    </AppShell>
  )
}
