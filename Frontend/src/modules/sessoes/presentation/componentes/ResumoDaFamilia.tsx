import { CalendarCheck2, CalendarDays, CalendarX2 } from 'lucide-react'
import { diaDoMes, paraIso } from '~/shared/lib/datas'
import { Avatar, Cartao, Selo, type Icone, type Tom } from '~/shared/ui'
import { Numero } from '~/shared/ui/Numero'
import type { ResumoDasSessoes, Sessao } from '../../domain/sessao'
import { nomeDoTipo } from './estilos'

/** Quantas sessões já foram, quantas vêm e qual é a próxima. */
export function ResumoDaFamilia({
  resumo: { realizadas, marcadas, faltas, seguinte },
}: {
  resumo: ResumoDasSessoes
}) {
  return (
    <div className='mb-15 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-15'>
      <Cartao
        aria-label='Próxima sessão'
        className='animate-surgir flex items-center gap-16 px-16 py-14 lg:px-20'
      >
        {seguinte ? (
          <Seguinte sessao={seguinte} />
        ) : (
          <>
            <Selo
              tom='gelo'
              icone={CalendarDays}
              className='size-56 shrink-0'
            />
            <p className='fs-16 leading-23'>
              Nenhuma sessão marcada. Quando a equipe marcar, ela aparece aqui.
            </p>
          </>
        )}
      </Cartao>
      <Cartao
        aria-label='Resumo das sessões'
        className='atraso-1 animate-surgir grid grid-cols-3 gap-8 p-10'
      >
        <Total
          valor={realizadas}
          rotulo={realizadas === 1 ? 'Já aconteceu' : 'Já aconteceram'}
          icone={CalendarCheck2}
          tom='teal'
          fundo='from-[#e6f9f5] to-[#effdf7]'
        />
        <Total
          valor={marcadas}
          rotulo={marcadas === 1 ? 'Marcada' : 'Marcadas'}
          icone={CalendarDays}
          tom='azul'
          fundo='from-[#e7f3ff] to-[#f0f7ff]'
        />
        <Total
          valor={faltas}
          rotulo={faltas === 1 ? 'Falta' : 'Faltas'}
          icone={CalendarX2}
          tom='ambar'
          fundo='from-[#fff8e8] to-[#fff4dd]'
        />
      </Cartao>
    </div>
  )
}

const Seguinte = ({ sessao }: { sessao: Sessao }) => (
  <>
    <Avatar
      src={sessao.prof.foto}
      className='size-64 shrink-0 lg:size-72'
    />
    <div className='min-w-0'>
      <h2 className='fs-15.5 text-teal-strong leading-21'>
        {sessao.status === 'Em andamento'
          ? 'Acontecendo agora'
          : 'Próxima sessão'}
      </h2>
      <p className='fs-19 text-navy mt-1 leading-26 font-bold'>
        {sessao.dia}, {diaDoMes(paraIso(sessao.data))}, às {sessao.hora}
      </p>
      <p className='fs-15.5 mt-1 leading-21'>
        {nomeDoTipo(sessao.tipo)} com {sessao.prof.nome}
        {sessao.online && ', online'}
      </p>
    </div>
  </>
)

const Total = ({
  valor,
  rotulo,
  icone,
  tom,
  fundo,
}: {
  valor: number
  rotulo: string
  icone: Icone
  tom: Tom
  fundo: string
}) => (
  <div
    className={`rd-14 flex items-center gap-14 bg-gradient-to-br px-8 py-10 max-lg:justify-center max-lg:text-center lg:px-16 ${fundo}`}
  >
    <Selo
      tom={tom}
      icone={icone}
      className='size-48 shrink-0 max-lg:hidden'
    />
    <p>
      <span className='fs-25 text-navy block leading-29 font-extrabold'>
        <Numero valor={valor} />
      </span>
      <span className='fs-14 lg:fs-15 block leading-19'>{rotulo}</span>
    </p>
  </div>
)
