import { CalendarDays } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { diaDoMes, paraIso } from '~/shared/lib/datas'
import { comTransicao } from '~/shared/lib/transicao'
import { Cartao, Seletor } from '~/shared/ui'
import { encerrada, type Sessao } from '../../domain/sessao'
import { abas, type Aba } from './abas'

/** Filtro por situação e por dia. */
export function FiltrosDeSessoes({
  aba,
  aoMudarAba,
  dia,
  aoMudarDia,
  sessoes,
}: {
  aba: Aba
  aoMudarAba: (valor: Aba) => void
  dia: string
  aoMudarDia: (valor: string) => void
  sessoes: Sessao[]
}) {
  const totais = {
    proximas: sessoes.filter((s) => !encerrada(s)).length,
    concluidas: sessoes.filter(encerrada).length,
    todas: sessoes.length,
  }
  const dias = [...new Map(sessoes.map((s) => [s.data, s])).values()].sort(
    (a, b) => paraIso(a.data).localeCompare(paraIso(b.data)),
  )
  return (
    <Cartao
      aria-label='Filtros'
      className='animate-surgir flex flex-wrap items-center gap-10 p-12 lg:h-85 lg:gap-15 lg:pr-15 lg:pl-19'
    >
      <div
        role='group'
        aria-label='Filtrar sessões'
        className='grid w-full grid-cols-3 gap-6 lg:flex lg:w-auto lg:gap-14'
      >
        {abas.map((a) => (
          <button
            key={a.id}
            type='button'
            aria-pressed={a.id === aba}
            onClick={() => comTransicao(() => aoMudarAba(a.id))}
            className={cx(
              'fs-15 lg:fs-17 rd-15 flex h-46 items-center justify-center gap-8 px-4 whitespace-nowrap transition-colors lg:h-49 lg:justify-start lg:gap-18 lg:pr-14 lg:pl-20',
              a.largura,
              a.id === aba
                ? 'shadow-lift bg-[linear-gradient(180deg,#2f80ff,#0f63f5)] text-white'
                : 'bg-[#f4f8ff] text-[#2b3390] hover:bg-[#e6f0ff]',
              a.id === 'concluidas' && a.id !== aba && '[&_svg]:text-[#079d8c]',
            )}
          >
            <a.icone
              className='size-26 shrink-0 max-lg:hidden'
              strokeWidth={2.2}
            />
            <span>
              <span className='font-semibold'>{a.rotulo}</span> ({totais[a.id]})
            </span>
          </button>
        ))}
      </div>
      <div className='relative w-full lg:ml-auto lg:w-auto'>
        <CalendarDays
          aria-hidden='true'
          className='pointer-events-none absolute top-11 left-15 z-1 size-26 text-[#2b3390]'
        />
        <Seletor
          rotulo='Data'
          value={dia}
          onChange={(e) => comTransicao(() => aoMudarDia(e.target.value))}
          className='h-49 w-full lg:w-237'
          selectClassName='fs-16.5 rd-15 pl-54'
        >
          <option value=''>Todos os dias</option>
          {dias.map((s) => (
            <option
              key={s.data}
              value={s.data}
            >
              {`${s.dia}, ${diaDoMes(paraIso(s.data))}`}
            </option>
          ))}
        </Seletor>
      </div>
    </Cartao>
  )
}
