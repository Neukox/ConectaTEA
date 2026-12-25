import { UserPlus } from 'lucide-react'
import { Link } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { chamar } from '~/shared/lib/chamar'
import { cx } from '~/shared/lib/cx'
import { Avatar, Cartao, EstadoVazio, Selo, SetaCircular } from '~/shared/ui'
import { GroupIcon } from '~/shared/ui/icones'
import type { FichaDaFamilia } from '../../domain/ficha'

export function ProfissionaisEnvolvidos({
  className,
  ficha,
  aoAbrirCirculo,
}: {
  className?: string
  ficha: FichaDaFamilia
  aoAbrirCirculo: () => void
}) {
  return (
    <Cartao
      data-treino='equipe-da-crianca'
      className={cx(
        'atraso-2 animate-surgir relative px-10 pt-9 pb-8 lg:min-h-258 lg:pb-0',
        className,
      )}
    >
      <div className='flex items-center'>
        <Selo
          tom='azul'
          icone={GroupIcon}
          className='size-45'
        />
        <div className='ml-16'>
          <h2 className='fs-18 leading-23'>Profissionais envolvidos</h2>
          <p className='fs-14.5 leading-20'>
            Profissionais que acompanham {chamar(ficha).o}.
          </p>
        </div>
        <button
          type='button'
          aria-label='Ver e convidar pessoas do círculo de cuidado'
          onClick={aoAbrirCirculo}
          className='text-primary grid size-44 shrink-0 place-items-center rounded-full bg-[#eaf4ff] hover:bg-[#d3e6ff] max-lg:ml-auto lg:absolute lg:top-7 lg:right-11 lg:size-31'
        >
          <UserPlus
            aria-hidden='true'
            className='size-18'
          />
        </button>
      </div>
      {!ficha.equipe.length && (
        <EstadoVazio>Nenhum profissional no círculo ainda.</EstadoVazio>
      )}
      <ul className='mt-7 grid gap-1 lg:-mb-2'>
        {ficha.equipe.map((p) => (
          <li key={p.nome}>
            <Link
              to={rotas.resp.anotacoes}
              className='group linha-interativa rd-14 border-line flex h-59 items-center border pr-8 pl-13'
            >
              <Avatar
                src={p.foto}
                className='size-56'
              />
              <span className='ml-17'>
                <span className='fs-15 text-navy block leading-20 font-semibold'>
                  {p.nome}
                </span>
                <span className='fs-14.75 block leading-21'>{p.area}</span>
              </span>
              <SetaCircular className='ml-auto size-33' />
            </Link>
          </li>
        ))}
      </ul>
    </Cartao>
  )
}
