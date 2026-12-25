import { CalendarDays, MapPin, UserRound } from 'lucide-react'
import { Link } from 'react-router'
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
import type { FichaDaFamilia } from '../../domain/ficha'

const estilosDasSessoes = [
  { cor: 'bg-[#e4f0ff] text-primary-strong', icone: UserRound },
  { cor: 'bg-[#efe6ff] text-purple-strong', icone: MapPin },
  { cor: 'bg-[#dcf8f2] text-teal-strong', icone: MapPin },
]

export function SessoesDaCrianca({
  className,
  ficha,
}: {
  className?: string
  ficha: FichaDaFamilia
}) {
  return (
    <Cartao
      className={cx(
        'atraso-3 animate-surgir px-11 pt-7 pb-8 lg:min-h-304 lg:pb-4',
        className,
      )}
    >
      <TituloCartao
        className='gap-16 pr-11'
        tituloClassName='fs-18'
        selo={
          <Selo
            tom='azul'
            icone={CalendarDays}
            className='size-41'
          />
        }
        titulo='Próximas sessões'
        acao={
          <LinkSeta
            to={rotas.resp.notificacoes}
            contexto='as sessões'
            className='fs-15'
          >
            Ver todas
          </LinkSeta>
        }
      />
      {!ficha.sessoes.length && (
        <EstadoVazio>Nenhuma sessão marcada.</EstadoVazio>
      )}
      <ul className='mt-3 grid gap-5'>
        {ficha.sessoes.map((s, i) => {
          const { cor, icone: Lugar } =
            estilosDasSessoes[i % estilosDasSessoes.length]!
          return (
            <li key={s.area}>
              <Link
                to={rotas.resp.anotacoes}
                className='group linha-interativa rd-14 border-line relative flex h-79 items-center border pr-5 pl-2'
              >
                <time
                  className={cx(
                    'rd-11 fs-12.25 grid h-66 w-67 shrink-0 content-center text-center leading-16 font-semibold',
                    cor,
                  )}
                >
                  {s.dia[0]}
                  <span className='fs-23.25 leading-24 font-extrabold'>
                    {s.dia[1]}
                  </span>
                  {s.mes}
                </time>
                <Avatar
                  src={s.foto}
                  className='ml-20 size-49 self-start lg:mt-7'
                />
                <span className='ml-17 min-w-0'>
                  <span className='fs-14.75 text-navy block leading-20 font-semibold'>
                    {s.area}
                  </span>
                  <span className='fs-14.25 block leading-20'>{s.nome}</span>
                  <span className='fs-13.75 flex items-center gap-7 leading-20'>
                    <Lugar className='size-15' />
                    {s.local}
                  </span>
                </span>
                <span className='fs-14.25 absolute top-8 right-50 hidden sm:block'>
                  {s.horario}
                </span>
                <SetaCircular className='ml-auto size-34' />
              </Link>
            </li>
          )
        })}
      </ul>
    </Cartao>
  )
}
