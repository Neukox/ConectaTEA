import { Link } from 'react-router'
import { useUltimasCompartilhadas } from '~/modules/anotacoes'
import type { CriancaEmFoco } from '~/modules/foco'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { Avatar, Cartao, EstadoVazio, Linhas, SetaCircular } from '~/shared/ui'
import { DocIcon } from '~/shared/ui/icones'
import { Titulo } from './Titulo'
import { VerTodas } from './VerTodas'

export function UltimasAnotacoes({
  crianca,
  className,
}: {
  crianca: CriancaEmFoco
  className?: string
}) {
  const ultimasAnotacoes = useUltimasCompartilhadas(crianca.id)
  return (
    <Cartao
      className={cx(
        'atraso-2 animate-surgir px-16 pt-9 pb-10 lg:h-413',
        className,
      )}
    >
      <Titulo
        icone={DocIcon}
        tom='azul'
        titulo='Últimas anotações compartilhadas'
        texto={`Registros e observações dos profissionais sobre ${crianca.o}.`}
        selo='size-59'
        className='lg:-mr-3'
        acao={
          <VerTodas
            para={rotas.resp.anotacoes}
            contexto='as anotações'
          />
        }
      />
      {!ultimasAnotacoes.length && (
        <EstadoVazio>
          Quando a equipe compartilhar uma anotação, ela aparece aqui.
        </EstadoVazio>
      )}
      <ul className='mt-11 grid gap-8'>
        {ultimasAnotacoes.map((a, i) => (
          <li key={a.id}>
            <Link
              to={rotas.resp.anotacoes}
              className={cx(
                'group linha-interativa rd-16 border-line relative flex border pt-12 pr-14 pb-10 pl-13 lg:pb-0',
                i === 0 ? 'lg:h-106' : i === 1 ? 'lg:h-104' : 'lg:h-100',
                i > 0 && 'lg:pt-10',
              )}
            >
              <Avatar
                src={a.foto}
                className='size-56'
              />
              <span className='ml-12 min-w-0 flex-1 pr-20 lg:ml-19 lg:pr-56'>
                <span className='fs-15.5 block leading-20'>
                  <span className='text-ink'>{a.autor}</span>
                  <span
                    aria-hidden='true'
                    className='mx-8'
                  >
                    •
                  </span>
                  {a.area}
                </span>
                <span className='fs-16.25 text-navy mt-3 line-clamp-1 leading-22 font-semibold'>
                  {a.titulo}
                </span>
                <span className='fs-15 line-clamp-2 leading-19.5'>
                  <Linhas>{a.texto}</Linhas>
                </span>
              </span>
              <span className='fs-15 absolute top-13 right-16 hidden sm:block'>
                {a.dia}
                <span
                  aria-hidden='true'
                  className='mx-9'
                >
                  •
                </span>
                {a.hora}
              </span>
              <SetaCircular className='max-lg:hidden-none absolute top-43 right-14 size-39 border !bg-[#e6f1fe]' />
            </Link>
          </li>
        ))}
      </ul>
    </Cartao>
  )
}
