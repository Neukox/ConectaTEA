import { Bell } from 'lucide-react'
import { Link } from 'react-router'
import type { ContagemDeMetas } from '~/modules/metas'
import { useNaoLidas } from '~/modules/notificacoes'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { Cartao, Linhas, Selo, SetaCircular } from '~/shared/ui'
import { CalendarSolidIcon, GroupIcon, TargetIcon } from '~/shared/ui/icones'
import { Numero } from '~/shared/ui/Numero'
import { useResumoDaEquipe } from '../../application/usePainel'

const indicadores = [
  {
    de: 'criancas',
    linhas: ['Crianças em', 'acompanhamento'],
    icone: GroupIcon,
    tom: 'azul',
    fundo: 'from-[#eaf4fe] to-[#f2f9ff]',
    para: rotas.prof.criancas,
  },
  {
    de: 'metas',
    linhas: ['Metas ativas'],
    icone: TargetIcon,
    tom: 'teal',
    fundo: 'from-[#e8faf7] to-[#effdfb]',
    para: rotas.prof.metas,
  },
  {
    de: 'sessoes',
    linhas: ['Sessões agendadas'],
    icone: CalendarSolidIcon,
    tom: 'roxo',
    fundo: 'from-[#f1eefe] to-[#f5f3ff]',
    para: rotas.prof.sessoes,
  },
  {
    de: 'notificacoes',
    linhas: ['Novas notificações'],
    icone: Bell,
    tom: 'ambar',
    fundo: 'from-[#fff6e3] to-[#fffaf0]',
    para: rotas.prof.notificacoes,
  },
] as const

export function Indicadores({ contagem }: { contagem: ContagemDeMetas }) {
  const resumo = useResumoDaEquipe()
  const numeros = {
    criancas: resumo.criancas,
    metas:
      resumo.metasAtivas ??
      contagem['Em andamento'] + contagem['Concluída'] + contagem['Pausada'],
    sessoes: resumo.sessoesDaSemana,
    notificacoes: useNaoLidas('profissional'),
  }
  const notas: Partial<Record<keyof typeof numeros, string>> = {
    sessoes: 'para esta semana',
    notificacoes: resumo.notaDasNotificacoes,
  }
  return (
    <Cartao
      aria-label='Indicadores'
      data-treino='indicadores'
      className='animate-surgir mt-12 grid grid-cols-2 gap-8 p-8 sm:grid-cols-4 lg:mt-0 lg:h-196 lg:grid-cols-[327fr_294fr_312fr_335fr] lg:gap-18 lg:px-16 lg:py-12'
    >
      {indicadores.map((item) => (
        <Link
          key={item.linhas[0]}
          to={item.para}
          className={cx(
            'group eleva rd-16 relative bg-gradient-to-br px-14 py-12 max-lg:min-h-92 lg:px-26 lg:pt-8 lg:pb-12',
            item.fundo,
          )}
        >
          <Selo
            icone={item.icone}
            tom={item.tom}
            className='absolute top-10 right-10 size-40 lg:static lg:-ml-2 lg:size-64'
          />
          <span className='fs-28 lg:fs-33 text-navy block leading-34 font-extrabold lg:mt-5'>
            <Numero valor={numeros[item.de]} />
          </span>
          <span className='fs-15 lg:fs-17 text-ink mt-4 block leading-19 lg:mt-0 lg:leading-23'>
            <Linhas>{[...item.linhas]}</Linhas>
          </span>
          {notas[item.de] && (
            <span className='fs-15.25 hidden leading-24 lg:block'>
              {notas[item.de]}
            </span>
          )}
          <SetaCircular className='absolute top-68 right-22 size-39 max-lg:hidden' />
        </Link>
      ))}
    </Cartao>
  )
}
