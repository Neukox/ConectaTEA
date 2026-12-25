import { UserRound } from 'lucide-react'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Cartao, Linhas, Selo } from '~/shared/ui'
import {
  informacoesDe,
  linhasOuNaoInformado,
  type FichaDaEquipe,
} from '../../domain/ficha'
import { LapisDeEditar } from './LapisDeEditar'

export function InformacoesDaCrianca({
  className,
  ficha,
  aoEditar,
}: {
  className?: string
  ficha: FichaDaEquipe
  aoEditar: () => void
}) {
  return (
    <Cartao
      className={cx(
        'atraso-1 animate-surgir px-13 pt-8 pb-14 lg:min-h-290',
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
        acao={ficha.podeEditar && <LapisDeEditar aoEditar={aoEditar} />}
      />
      <dl className='fs-14.5 mt-11 px-9'>
        {[
          ...informacoesDe(ficha),
          ['Observações', linhasOuNaoInformado(ficha.observacoes)] as const,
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
