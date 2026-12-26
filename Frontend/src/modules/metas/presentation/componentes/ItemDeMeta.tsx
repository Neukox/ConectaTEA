import {
  Activity,
  CalendarDays,
  Cog,
  Pause,
  Pencil,
  Play,
  Plus,
} from 'lucide-react'
import type { Tema } from '~/shared/domain/tema'
import { cx } from '~/shared/lib/cx'
import { diaResumido } from '~/shared/lib/datas'
import { useTelaPequena } from '~/shared/lib/useTelaPequena'
import {
  Barra,
  Etiqueta,
  Linhas,
  Selo,
  SetaCircular,
  type Icone,
} from '~/shared/ui'
import { GroupIcon, HeartIcon, HomeSolidIcon } from '~/shared/ui/icones'
import { Numero } from '~/shared/ui/Numero'
import type { Meta } from '../../domain/meta'
import { estiloStatus, temasDeMeta } from './temasDeMeta'

const botaoDoCanto =
  'rd-12 border-line text-primary hover:border-primary grid size-43 place-items-center border bg-white transition-colors'

const iconeDaArea: Record<Tema, Icone> = {
  comunicacao: Cog,
  rotina: HomeSolidIcon,
  social: GroupIcon,
  atencao: Cog,
  regulacao: HeartIcon,
  motora: Activity,
}

/** Corações curtos quando uma meta chega a 100%. */
function Festa() {
  return (
    <span
      aria-hidden='true'
      className='relative ml-auto h-24 w-80'
    >
      {[0, 28, 56].map((x, i) => (
        <HeartIcon
          key={x}
          className='animate-coracao absolute top-0 size-24 text-[#ff9d16]'
          style={{ left: `${x}%`, animationDelay: `${i * 140}ms` }}
        />
      ))}
    </span>
  )
}

interface AcoesDaMeta {
  aoAvancar: () => void
  aoPausar: () => void
  aoEditar: () => void
}

/** Uma meta com progresso, prazo e ações. */
export function ItemDeMeta({
  meta,
  posicao,
  nova,
  emFesta,
  aoAbrir,
  acoes,
}: {
  meta: Meta
  posicao: number
  /** Acabou de ser criada: chega com um brilho. */
  nova: boolean
  /** Acabou de chegar a 100%. */
  emFesta: boolean
  aoAbrir: () => void
  /** Ausente para quem só acompanha a meta. */
  acoes?: AcoesDaMeta
}) {
  const pequena = useTelaPequena()
  const podeMudar = acoes && meta.podeEditar
  const pausada = meta.status === 'Pausada'
  const { tom, barra } = estiloStatus[meta.status]
  const IconeArea = iconeDaArea[meta.tema]
  const prazo = diaResumido(meta.prazo)
  return (
    <li
      data-treino={posicao === 0 ? 'meta' : undefined}
      className={cx(
        'linha-interativa rd-18 animate-surgir border-line relative flex flex-wrap gap-x-14 gap-y-8 border p-14 lg:flex-nowrap lg:gap-0 lg:p-0 lg:pb-15',
        nova && 'animate-novo',
      )}
      style={{
        animationDelay: `${posicao * 60}ms`,
        viewTransitionName: `meta-${meta.id}`,
      }}
    >
      <Selo
        {...temasDeMeta[meta.tema]}
        className='size-48 lg:mt-12 lg:ml-19 lg:size-82'
        iconeClassName='size-27 lg:size-44'
      />
      <div className='min-w-0 flex-1 max-lg:min-h-92 lg:mt-11 lg:ml-37'>
        <h2 className='fs-18 lg:fs-21.25 pr-44 leading-24 lg:pr-0 lg:leading-29'>
          <button
            type='button'
            title='Ver detalhes da meta'
            onClick={aoAbrir}
            className='hover:text-primary rounded-md text-left transition-colors'
          >
            {meta.titulo}
          </button>
        </h2>
        <p className='fs-15 lg:fs-16.25 mt-2 pr-44 leading-20 max-lg:line-clamp-2 lg:mt-3 lg:pr-0 lg:leading-21'>
          <Linhas>{meta.texto}</Linhas>
        </p>
        {pausada && meta.motivoDaPausa && (
          <p className='fs-15 text-purple-strong mt-3 leading-20'>
            Motivo da pausa: {meta.motivoDaPausa}
          </p>
        )}
        <p className='fs-15.25 rd-10 mt-7 hidden h-32 items-center gap-13 bg-[#eaf2fe] px-13 text-[#4b589f] lg:inline-flex'>
          <IconeArea className='size-19 text-[#3a489c]' />
          {meta.area}
        </p>
      </div>
      <div className='w-full lg:mt-12 lg:mr-14 lg:ml-16 lg:w-261 lg:shrink-0'>
        <Etiqueta
          key={meta.status}
          tom={tom}
          ponto
          className='fs-14.5 lg:fs-16 animate-surgir h-30 pr-13 pl-11 max-lg:float-right lg:-ml-1 lg:h-38'
        >
          {meta.status}
        </Etiqueta>
        <p className='fs-15 lg:fs-16.5 flex items-center gap-8 leading-30 lg:mt-11 lg:gap-14 lg:leading-24'>
          <CalendarDays
            aria-hidden='true'
            className='size-18 text-[#39439c] lg:size-23'
          />
          Prazo: {pequena ? prazo.replace(/ de 20\d\d$/, '') : prazo}
        </p>
        <p className='fs-15.75 text-ink mt-4 mb-3 flex items-center leading-24 lg:mt-8'>
          <strong className='text-navy font-bold'>
            <Numero
              valor={meta.valor}
              sufixo='%'
            />
          </strong>
          &nbsp;concluído
          {podeMudar && meta.valor < 100 && (
            <button
              type='button'
              data-treino={posicao === 0 ? 'avancar-meta' : undefined}
              aria-label={`Somar 10% em ${meta.titulo}`}
              onClick={acoes.aoAvancar}
              className='fs-15 text-teal-strong ml-auto inline-flex h-34 items-center gap-4 rounded-full bg-[#e0f7f3] px-13 font-bold transition hover:bg-[#c8f0e9] active:scale-94'
            >
              <Plus
                aria-hidden='true'
                className='size-15'
                strokeWidth={3.2}
              />
              10%
            </button>
          )}
          {emFesta && <Festa />}
        </p>
        <Barra
          valor={meta.valor}
          rotulo={`Progresso de ${meta.titulo}`}
          cor={barra}
          className='h-13'
        />
        {!podeMudar && (
          <button
            type='button'
            aria-label={`Ver detalhes de ${meta.titulo}`}
            onClick={aoAbrir}
            className='group fs-15.5 text-primary mt-8 ml-auto flex min-h-34 items-center gap-10 rounded-md font-semibold hover:underline'
          >
            Ver detalhes
            <SetaCircular className='size-30' />
          </button>
        )}
      </div>
      {podeMudar && (
        <div className='absolute top-10 right-10 grid content-start gap-8 lg:static lg:mt-12 lg:mr-14'>
          {meta.status !== 'Concluída' && (
            <button
              type='button'
              aria-label={`${pausada ? 'Retomar' : 'Pausar'} ${meta.titulo}`}
              title={pausada ? 'Retomar meta' : 'Pausar meta'}
              onClick={acoes.aoPausar}
              className={botaoDoCanto}
            >
              {pausada ? (
                <Play
                  aria-hidden='true'
                  className='size-20 fill-current'
                />
              ) : (
                <Pause
                  aria-hidden='true'
                  className='size-20 fill-current stroke-none'
                />
              )}
            </button>
          )}
          <button
            type='button'
            aria-label={`Editar ${meta.titulo}`}
            title='Editar meta'
            onClick={acoes.aoEditar}
            className={botaoDoCanto}
          >
            <Pencil
              aria-hidden='true'
              className='size-19'
            />
          </button>
        </div>
      )}
    </li>
  )
}
