import { CalendarDays, ChevronLeft } from 'lucide-react'
import { useState, type ComponentProps, type ReactNode } from 'react'
import { Link } from 'react-router'
import { retratoNa, TrocarCrianca, type CriancaEmFoco } from '~/modules/foco'
import { portaDoRelogio, usePorta } from '~/shared/application/portas'
import { Capi } from '~/shared/capi/Capi'
import { rotas } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import { contar } from '~/shared/lib/texto'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { cx } from '~/shared/lib/cx'
import { useDestaque } from '~/shared/lib/destaque'
import { useTitulo } from '~/shared/lib/useTitulo'
import { Avatar, Cartao, EstadoVazio, Linhas } from '~/shared/ui'
import { AbasMoveis } from '~/shared/ui/AbasMoveis'
import { BarsIcon, LightbulbIcon, TargetIcon } from '~/shared/ui/icones'
import { useAbas } from '~/shared/ui/useAbas'
import { useMetas } from '../../application/useMetas'
import { estaAtrasada, type Meta, type StatusMeta } from '../../domain/meta'
import { DetalheDaMeta } from './DetalheDaMeta'
import { FiltroDeMetas } from './FiltroDeMetas'
import { filtros } from './filtros'
import { ItemDeMeta } from './ItemDeMeta'
import { ProximosPrazos } from './ProximosPrazos'
import { ResumoDasMetas } from './ResumoDasMetas'

const textosDe: Record<
  Perfil,
  {
    volta: { para: string; rotulo: string }
    subtitulo: string
    semMetas: string
    dica: string[]
  }
> = {
  profissional: {
    volta: { para: rotas.prof.criancas, rotulo: 'Voltar para Crianças' },
    subtitulo: 'Planeje, acompanhe e registre o desenvolvimento das metas.',
    semMetas: 'A primeira meta aparece aqui depois de “Nova meta”.',
    dica: [
      'Defina metas específicas e observáveis.',
      'Pequenos avanços também são grandes',
      'conquistas!',
    ],
  },
  responsavel: {
    volta: {
      para: rotas.resp.criancas,
      rotulo: 'Voltar para Minhas crianças',
    },
    subtitulo: 'Veja o que a equipe planejou e como cada meta está andando.',
    semMetas: 'As metas aparecem aqui assim que a equipe criar a primeira.',
    dica: [
      'Abra uma meta para ver o caminho.',
      'Pequenos avanços também são grandes',
      'conquistas!',
    ],
  },
}

/** As metas de uma criança. A equipe também cria e muda; a família acompanha. */
export function PainelDasMetas({
  crianca,
  perfil,
  aoCriar,
  acoesDe,
  festa,
  children,
}: {
  crianca: CriancaEmFoco
  perfil: Perfil
  aoCriar?: () => void
  /** O que dá para fazer com cada meta. */
  acoesDe?: (meta: Meta) => ComponentProps<typeof ItemDeMeta>['acoes']
  /** Id da meta que acabou de chegar a 100%. */
  festa?: string | null
  /** Janelas de quem muda as metas. */
  children?: ReactNode
}) {
  useTitulo(`Metas ${crianca.do}`)
  const { volta, subtitulo, semMetas, dica } = textosDe[perfil]
  const metas = useMetas(crianca.id)
  const hoje = usePorta(portaDoRelogio).hoje()
  const destaque = useDestaque()
  const [filtro, setFiltro] = useState(0)
  const [aberta, setAberta] = useState('')
  const abas = useAbas<'metas' | 'resumo' | 'prazos'>('metas')
  const quantasEm = (st?: StatusMeta) =>
    metas.filter((m) => !st || m.status === st).length
  const status = filtros[filtro]?.status
  const visiveis = metas.filter((m) => !status || m.status === status)
  const detalhada = metas.find((m) => m.id === aberta)

  return (
    <AppShell
      perfil={perfil}
      capi={
        <CapiDoMenu
          perfil={perfil}
          icone='lampada'
          linhas={[
            'As metas ajudam',
            `${crianca.o} a desenvolver`,
            'novas habilidades',
            'passo a passo!',
          ]}
        />
      }
    >
      <div className='grid gap-19 lg:grid-cols-[916fr_431fr] lg:pr-26 lg:pl-23'>
        <div className='min-w-0'>
          <Link
            to={volta.para}
            className='fs-15.5 group text-primary inline-flex h-44 items-center gap-10 rounded-md font-medium hover:underline lg:h-52 lg:pt-20 lg:pl-3'
          >
            <ChevronLeft
              aria-hidden='true'
              className='size-18 transition-transform group-hover:-translate-x-3'
              strokeWidth={2.5}
            />
            {volta.rotulo}
          </Link>
          <div className='animate-surgir flex items-center gap-14 lg:mt-6 lg:gap-20 lg:pl-3'>
            <Avatar
              src={retratoNa(crianca, 'metas')}
              className='size-58 lg:size-88'
            />
            <div>
              <h1 className='titulo-pagina fs-36.5 leading-43 font-extrabold tracking-[-0.022em]'>
                Metas {crianca.do}
              </h1>
              <p className='subtitulo-pagina fs-18.75 mt-1 leading-25'>
                {subtitulo}
              </p>
            </div>
          </div>

          <TrocarCrianca className='mt-14 mb-0 lg:mt-16' />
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
            contar={quantasEm}
            aoCriar={aoCriar}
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
              Mostrando {contar(visiveis.length, 'meta', 'metas')}
            </p>
            <ul className='grid gap-13'>
              {visiveis.map((m, i) => (
                <ItemDeMeta
                  key={m.id}
                  meta={m}
                  posicao={i}
                  nova={destaque === `meta-${m.id}`}
                  emFesta={festa === m.id}
                  aoAbrir={() => setAberta(m.id)}
                  acoes={acoesDe?.(m)}
                />
              ))}
            </ul>
            {visiveis.length === 0 && (
              <EstadoVazio>
                {metas.length ? 'Nenhuma meta neste status.' : semMetas}
              </EstadoVazio>
            )}
          </Cartao>
        </div>

        <div className='grid content-start gap-16 lg:mt-91'>
          <ResumoDasMetas
            className={abas.em('resumo')}
            contar={quantasEm}
            atrasadas={metas.filter((m) => estaAtrasada(m, hoje)).length}
          />

          <ProximosPrazos
            perfil={perfil}
            crianca={crianca.id}
            className={abas.em('prazos')}
          />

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
              <Linhas>{dica}</Linhas>
            </p>
            <span className='absolute top-26 right-13 size-114 overflow-hidden rounded-full bg-[linear-gradient(160deg,#d5ecff,#eaf6ff)]'>
              <Capi className='mt-8 -ml-13 w-140' />
            </span>
          </Cartao>
        </div>
      </div>
      {detalhada && (
        <DetalheDaMeta
          meta={detalhada}
          aoFechar={() => setAberta('')}
        />
      )}
      {children}
    </AppShell>
  )
}
