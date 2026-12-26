import { HousePlus } from 'lucide-react'
import type { ComponentProps } from 'react'
import { rotas } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import { cx } from '~/shared/lib/cx'
import { Cartao, LinkSeta, Selo } from '~/shared/ui'
import { Opcional } from '~/shared/ui/Opcional'
import { useMissaoAtual } from '../../application/useMissoes'
import { contarRespostas } from '../../domain/missao'
import { Trilha } from './Trilha'

/** O que a família registrou nesta semana, ao lado dos gráficos da equipe. */
export function ResumoEmCasa(props: ComponentProps<typeof Conteudo>) {
  return (
    <Opcional>
      <Conteudo {...props} />
    </Opcional>
  )
}

function Conteudo({
  crianca,
  perfil,
  className,
}: {
  /** Id da criança. */
  crianca: string
  perfil: Perfil
  className?: string
}) {
  const missao = useMissaoAtual(crianca)
  if (!missao) return null
  const { total } = contarRespostas(missao)
  return (
    <Cartao
      aria-labelledby='em-casa'
      className={cx(
        'atraso-4 animate-surgir px-16 pt-12 pb-16 lg:flex lg:items-center lg:gap-40 lg:px-20 lg:py-14',
        className,
      )}
    >
      <div className='flex items-start gap-14 lg:flex-1'>
        <Selo
          icone={HousePlus}
          tom='teal'
          className='size-46'
        />
        <div className='min-w-0 flex-1'>
          <h2
            id='em-casa'
            className='fs-18.25 leading-24'
          >
            Em casa, nesta semana
          </h2>
          <p className='fs-15 leading-20'>
            Missão “{missao.titulo}”, ligada à meta {missao.meta}.{' '}
            {total ? `${total} de 7 dias registrados.` : 'Ainda sem registros.'}
          </p>
          <LinkSeta
            to={
              perfil === 'profissional' ? rotas.prof.missoes : rotas.resp.missao
            }
            contexto='em casa'
            className='fs-15 mt-4 min-h-28'
          >
            Ver missões
          </LinkSeta>
        </div>
      </div>
      <Trilha
        missao={missao}
        className='mt-14 lg:mt-0 lg:w-560'
      />
    </Cartao>
  )
}
