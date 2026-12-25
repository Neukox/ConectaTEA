import { useState } from 'react'
import type { CriancaEmFoco } from '~/modules/foco'
import { BotaoInterpretar, Interpretador } from '~/modules/interpretador'
import { maiuscula } from '~/modules/interpretador/domain'
import { lerMissao, useMissaoAtual } from '~/modules/missoes'
import { useHistorico } from '../../application/useProgresso'
import { recortar } from '../../domain/historico'
import { lerEvolucao } from '../../domain/lerEvolucao'
import { EvolucaoHabilidades } from './EvolucaoHabilidades'

/** A mesma evolução que a equipe acompanha, explicada para a família. */
export function ExplicarProgresso({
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
  const historico = recortar(useHistorico(crianca.id), 3)
  const { meses } = historico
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
          subtitulo={`De ${meses[0]} a ${meses.at(-1)}, pelos registros da equipe`}
          leituras={lerEvolucao(
            historico,
            'responsavel',
            maiuscula(crianca.o),
            missao ? lerMissao(missao, 'responsavel') : undefined,
          )}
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
