import {
  CalendarDays,
  Check,
  Pause,
  Play,
  RotateCcw,
  TrendingUp,
  UserRound,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { diaResumido } from '~/shared/lib/datas'
import {
  Avatar,
  Barra,
  Botao,
  EstadoVazio,
  Etiqueta,
  Selo,
  type Icone,
  type Tom,
} from '~/shared/ui'
import { Painel } from '~/shared/ui/Painel'
import { usePassosDaMeta } from '../../application/useMetas'
import type { Meta, PassoDaMeta } from '../../domain/meta'
import { estiloStatus } from './temasDeMeta'

const estiloDoPasso: Record<
  PassoDaMeta['tipo'],
  { titulo: string; icone: Icone; tom: Tom }
> = {
  progresso: { titulo: 'Avanço registrado', icone: TrendingUp, tom: 'teal' },
  pausa: { titulo: 'Meta pausada', icone: Pause, tom: 'roxo' },
  retomada: { titulo: 'Meta retomada', icone: Play, tom: 'azul' },
  conclusao: { titulo: 'Meta alcançada', icone: Check, tom: 'azul' },
  reabertura: { titulo: 'Meta reaberta', icone: RotateCcw, tom: 'ambar' },
}

/** O que a meta busca, quem acompanha e como ela chegou até aqui. */
export function DetalheDaMeta({
  meta,
  aoFechar,
}: {
  meta: Meta
  aoFechar: () => void
}) {
  const { tom, barra } = estiloStatus[meta.status]
  return (
    <Painel
      titulo={meta.titulo}
      subtitulo={meta.area}
      aoFechar={aoFechar}
    >
      <div className='flex flex-wrap items-center gap-x-16 gap-y-8 pt-4'>
        <Etiqueta
          tom={tom}
          ponto
          className='fs-15 h-34 pr-13 pl-11'
        >
          {meta.status}
        </Etiqueta>
        <p className='fs-15.5 flex items-center gap-8'>
          <CalendarDays
            aria-hidden='true'
            className='size-20 text-[#39439c]'
          />
          Prazo: {diaResumido(meta.prazo)}
        </p>
      </div>
      {meta.status === 'Pausada' && meta.motivoDaPausa && (
        <p className='fs-15.5 text-purple-strong mt-10 leading-22'>
          Motivo da pausa: {meta.motivoDaPausa}
        </p>
      )}
      <p className='fs-15.75 text-ink mt-14 mb-5 leading-24'>
        <strong className='text-navy font-bold'>{meta.valor}%</strong> concluído
      </p>
      <Barra
        valor={meta.valor}
        rotulo={`Progresso de ${meta.titulo}`}
        cor={barra}
        className='h-13'
      />

      {meta.texto.length > 0 && (
        <Parte titulo='O que a meta busca'>
          <p className='fs-15.75 leading-23 whitespace-pre-line'>
            {meta.texto.join(' ')}
          </p>
        </Parte>
      )}
      <Parte titulo='Quem acompanha'>
        <p className='flex items-center gap-12'>
          {meta.autor ? (
            <Avatar
              src={meta.autor.foto}
              className='size-46'
            />
          ) : (
            <Selo
              tom='azul'
              icone={UserRound}
              className='size-46'
            />
          )}
          <span>
            <span className='fs-15.75 text-navy block leading-21 font-semibold'>
              {meta.autor?.nome ?? 'Você'}
            </span>
            {meta.autor && (
              <span className='fs-14.75 block leading-20'>
                {meta.autor.area}
              </span>
            )}
          </span>
        </p>
      </Parte>
      <Parte titulo='O caminho até aqui'>
        <Passos meta={meta.id} />
      </Parte>
    </Painel>
  )
}

const Parte = ({
  titulo,
  children,
}: {
  titulo: string
  children: ReactNode
}) => (
  <section className='mt-20'>
    <h3 className='fs-16.5 mb-7 leading-22'>{titulo}</h3>
    {children}
  </section>
)

function Passos({ meta }: { meta: string }) {
  const { dado: passos, falha, tentarDeNovo } = usePassosDaMeta(meta)
  if (passos?.length)
    return (
      <ol className='grid gap-12'>
        {passos.map((passo, i) => (
          <Passo
            key={passos.length - i}
            passo={passo}
          />
        ))}
      </ol>
    )
  return (
    <>
      <EstadoVazio>
        {passos
          ? 'Os avanços aparecem aqui assim que forem registrados.'
          : falha
            ? 'Não deu para abrir o histórico agora.'
            : 'Carregando…'}
      </EstadoVazio>
      {falha && !passos && (
        <Botao
          variante='contorno'
          className='fs-15.5 rd-12 mx-auto h-44 px-18'
          onClick={tentarDeNovo}
        >
          Tentar de novo
        </Botao>
      )}
    </>
  )
}

function Passo({ passo }: { passo: PassoDaMeta }) {
  const { titulo, icone, tom } = estiloDoPasso[passo.tipo]
  const andou = passo.ate !== undefined && passo.de !== passo.ate
  return (
    <li className='flex gap-12'>
      <Selo
        tom={tom}
        icone={icone}
        className='size-40 shrink-0'
      />
      <div className='min-w-0 flex-1'>
        <p className='flex flex-wrap items-baseline justify-between gap-x-12'>
          <span className='fs-15.5 text-navy leading-21 font-semibold'>
            {andou ? `De ${passo.de ?? 0}% para ${passo.ate}%` : titulo}
          </span>
          <span className='fs-14 leading-20'>
            {passo.dia}, {passo.hora}
          </span>
        </p>
        {passo.nota && (
          <p className='fs-15 mt-1 leading-21 whitespace-pre-line'>
            {passo.nota}
          </p>
        )}
      </div>
    </li>
  )
}
