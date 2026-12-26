import { useState, type ComponentProps } from 'react'
import type { CriancaEmFoco } from '~/modules/foco'
import { BotaoInterpretar, Interpretador } from '~/modules/interpretador'
import { maiuscula } from '~/modules/interpretador/domain'
import { lerMissao, useMissaoAtual } from '~/modules/missoes'
import { Opcional } from '~/shared/ui/Opcional'
import { useHistoricoNoPeriodo } from '../../application/useProgresso'
import { explicarPeriodo } from '../../domain/leituras'
import { lerEvolucao } from '../../domain/lerEvolucao'
import { EvolucaoHabilidades } from './EvolucaoHabilidades'

/** A mesma evolução que a equipe acompanha, explicada para a família. */
export function ExplicarProgresso(props: ComponentProps<typeof Conteudo>) {
  return (
    <Opcional>
      <Conteudo {...props} />
    </Opcional>
  )
}

function Conteudo({
  crianca,
  curto = false,
  className,
}: {
  crianca: Pick<CriancaEmFoco, 'id' | 'o'>
  curto?: boolean
  className?: string
}) {
  const [aberto, setAberto] = useState(false)
  const missao = useMissaoAtual(crianca.id)
  const { historico, periodo } = useHistoricoNoPeriodo(crianca.id)
  const { datas } = historico
  if (!historico.habilidades.length) return null
  return (
    <>
      <BotaoInterpretar
        contexto='Progresso compartilhado'
        className={className}
        data-treino='interpretar'
        onClick={() => setAberto(true)}
      >
        {curto ? 'Entender' : 'O que isso significa?'}
      </BotaoInterpretar>
      {aberto && (
        <Interpretador
          titulo={`Como ${crianca.o} está evoluindo`}
          subtitulo={`De ${datas[0]} a ${datas.at(-1)}, pelos registros da equipe`}
          leituras={[
            ...lerEvolucao(
              historico,
              'responsavel',
              maiuscula(crianca.o),
              missao ? lerMissao(missao, 'responsavel') : undefined,
            ),
            explicarPeriodo(periodo),
          ]}
          grafico={(foco) => (
            <EvolucaoHabilidades
              historico={historico}
              foco={foco}
              grande
            />
          )}
          aoFechar={() => setAberto(false)}
        />
      )}
    </>
  )
}
