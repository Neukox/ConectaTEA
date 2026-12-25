import { Pencil, UserRound } from 'lucide-react'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Cartao, Linhas, Selo } from '~/shared/ui'
import { useEmBreve } from '~/shared/ui/useEmBreve'
import { informacoesDe, type FichaDaEquipe } from '../../domain/ficha'

export function InformacoesDaCrianca({
  className,
  ficha,
}: {
  className?: string
  ficha: FichaDaEquipe
}) {
  const emBreve = useEmBreve()
  return (
    <Cartao
      className={cx(
        'atraso-1 animate-surgir px-13 pt-8 pb-14 lg:h-290',
        className,
      )}
    >
      <TituloCartao
        className='gap-12'
        tituloClassName='fs-17'
        selo={
          <Selo
            tom='gelo'
            icone={UserRound}
            className='size-36'
          />
        }
        titulo='Informações da criança'
        acao={
          <button
            type='button'
            onClick={emBreve('Editar informações')}
            aria-label='Editar informações da criança'
            className='text-primary grid size-36 place-items-center rounded-full bg-[#eaf4ff] hover:bg-[#d3e6ff]'
          >
            <Pencil
              aria-hidden='true'
              className='size-16'
            />
          </button>
        }
      />
      <dl className='fs-14.5 mt-11 px-9'>
        {[
          ...informacoesDe(ficha),
          ['Observações', ficha.observacoes] as const,
        ].map(([rotulo, valor]) => (
          <div
            key={rotulo}
            className='flex py-3.5 leading-20.75'
          >
            <dt className='w-149 shrink-0'>{rotulo}</dt>
            <dd className='text-[#525b9f]'>
              <Linhas>{valor}</Linhas>
            </dd>
          </div>
        ))}
      </dl>
    </Cartao>
  )
}
