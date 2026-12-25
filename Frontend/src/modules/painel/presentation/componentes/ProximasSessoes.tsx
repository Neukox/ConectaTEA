import { CalendarDays } from 'lucide-react'
import { Link } from 'react-router'
import { useProximasSessoes } from '~/modules/sessoes'
import { rotas } from '~/shared/config/rotas'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import {
  Avatar,
  Cartao,
  EstadoVazio,
  LinkSeta,
  Selo,
  SetaCircular,
} from '~/shared/ui'

const coresDosHorarios = [
  'bg-[#e0efff] text-primary-strong',
  'bg-[#efe5ff] text-[#7d31ea]',
  'bg-[#d9f6ef] text-teal-strong',
  'bg-[#fff2d6] text-amber-strong',
]

export function ProximasSessoes({ className }: { className?: string }) {
  const sessoes = useProximasSessoes()
  return (
    <Cartao
      data-treino='proximas-sessoes'
      className={cx('atraso-1 animate-surgir px-13 pt-9 pb-11', className)}
    >
      <TituloCartao
        className='mb-6 pr-9 pl-3'
        selo={
          <Selo
            quadrado
            tom='azul'
            icone={CalendarDays}
            className='size-40'
          />
        }
        titulo='Próximas sessões'
        acao={
          <LinkSeta
            to={rotas.prof.sessoes}
            contexto='as sessões'
          >
            Ver todas
          </LinkSeta>
        }
      />
      {!sessoes.length && <EstadoVazio>Nenhuma sessão marcada.</EstadoVazio>}
      <ul className='grid grid-cols-1 gap-6'>
        {sessoes.map((s, i) => (
          <li key={s.id}>
            <Link
              to={rotas.prof.sessoes}
              className='group linha-interativa rd-14 border-line flex h-66 items-center border pr-5 pl-4'
            >
              <time
                className={cx(
                  'fs-17.5 rd-12 grid h-50 w-73 shrink-0 place-items-center font-semibold',
                  coresDosHorarios[i % coresDosHorarios.length],
                )}
              >
                {s.hora}
              </time>
              <Avatar
                src={s.foto}
                className='ml-10 size-46 lg:ml-19 lg:size-54'
              />
              <span className='ml-10 min-w-0 lg:ml-15'>
                <span className='fs-15.75 text-navy block leading-21 font-semibold max-lg:whitespace-nowrap'>
                  {s.nome}
                </span>
                <span className='fs-13.5 leading-20 max-lg:line-clamp-1 lg:block'>
                  {s.descricao}
                </span>
              </span>
              {s.agora && (
                <span className='fs-13.5 text-teal-strong ml-auto flex items-center gap-7 rounded-full bg-[#def8f2] px-8 leading-26 font-semibold lg:px-10'>
                  <span
                    aria-hidden='true'
                    className='relative size-8 rounded-full bg-[#0b8a7f]'
                  >
                    <span className='absolute inset-0 animate-ping rounded-full bg-[#0b8a7f]' />
                  </span>
                  Agora
                </span>
              )}
              <SetaCircular
                className={cx('size-33', s.agora ? 'ml-8' : 'ml-auto')}
              />
            </Link>
          </li>
        ))}
      </ul>
    </Cartao>
  )
}
