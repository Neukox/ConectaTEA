import type { CriancaEmFoco } from '~/modules/foco'
import { Avancos, ExplicarProgresso } from '~/modules/progresso'
import { fichaDe } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { Cartao, LinkSeta } from '~/shared/ui'
import { TargetIcon } from '~/shared/ui/icones'
import { Titulo } from './Titulo'

export function ProgressoCompartilhado({
  crianca,
  className,
}: {
  crianca: CriancaEmFoco
  className?: string
}) {
  return (
    <Cartao
      data-treino='progresso'
      className={cx(
        'atraso-1 animate-surgir px-15 pt-11 pb-11 lg:h-222',
        className,
      )}
    >
      <Titulo
        icone={TargetIcon}
        tom='roxo'
        titulo='Progresso compartilhado'
        texto='Resumo dos avanços compartilhados pelos profissionais.'
        selo='size-60'
        acao={
          <span className='flex items-center gap-18'>
            <ExplicarProgresso
              crianca={crianca}
              curto
              className='max-lg:hidden'
            />
            <LinkSeta
              to={fichaDe('responsavel', crianca.id)}
              contexto='os avanços'
              className='fs-15.5 mr-12'
            >
              Ver todos
            </LinkSeta>
          </span>
        }
      />
      <div className='mt-8'>
        <Avancos crianca={crianca.id} />
      </div>
      <ExplicarProgresso
        crianca={crianca}
        className='fs-16 mt-12 h-50 w-full lg:hidden'
      />
    </Cartao>
  )
}
