import { Link } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { Avatar, Cartao, Selo, SetaCircular } from '~/shared/ui'
import { GroupIcon } from '~/shared/ui/icones'
import type { FichaDaFamilia } from '../../domain/ficha'

export function ProfissionaisEnvolvidos({
  className,
  ficha,
}: {
  className?: string
  ficha: FichaDaFamilia
}) {
  return (
    <Cartao
      className={cx(
        'atraso-2 animate-surgir px-10 pt-9 pb-8 lg:h-258',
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
            Profissionais que acompanham o Lucas.
          </p>
        </div>
      </div>
      <ul className='mt-7 grid gap-1'>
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
