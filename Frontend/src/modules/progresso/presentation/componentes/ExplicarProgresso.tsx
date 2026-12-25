import { useState } from 'react'
import { BotaoInterpretar, Interpretador } from '~/modules/interpretador'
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
  crianca?: string
  curto?: boolean
  className?: string
}) {
  const [aberto, setAberto] = useState(false)
  const missao = useMissaoAtual()
  const historico = recortar(useHistorico(crianca), 3)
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
          titulo='Como o Lucas está evoluindo'
          subtitulo={`De ${meses[0]} a ${meses.at(-1)}, pelos registros da equipe`}
          leituras={lerEvolucao(
            historico,
            'responsavel',
            'O Lucas',
            lerMissao(missao, 'responsavel'),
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
