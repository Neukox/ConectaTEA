import { cx } from '~/shared/lib/cx'
import { Avatar, Seletor } from '~/shared/ui'
import { focar, useCriancaEmFoco } from '../application/useCriancaEmFoco'

/** Troca a criança da tela. Com uma só, não há o que escolher e nada aparece. */
export function TrocarCrianca({ className }: { className?: string }) {
  const { crianca, criancas } = useCriancaEmFoco()
  if (!crianca || criancas.length < 2) return null
  return (
    <div className={cx('relative mb-12 w-full sm:w-340', className)}>
      <Avatar
        src={crianca.foto}
        className='pointer-events-none absolute top-7 left-9 z-1 size-38'
      />
      <Seletor
        rotulo='Criança'
        value={crianca.id}
        onChange={(e) => focar(e.target.value)}
        className='h-52 w-full'
        selectClassName='fs-16.5 rd-16 shadow-card border-white pl-58 font-semibold'
      >
        {criancas.map(({ id, nome }) => (
          <option
            key={id}
            value={id}
          >
            {nome}
          </option>
        ))}
      </Seletor>
    </div>
  )
}
