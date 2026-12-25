import { useAviso } from '~/shared/ui/useAviso'
import { useMissaoAtual, useResponderHoje } from '../../application/useMissoes'
import { respostaDeHoje, type Resposta } from '../../domain/missao'

const retorno: Record<Resposta, string> = {
  conseguiu: 'Registrado! A equipe já consegue ver.',
  ajuda: 'Registrado! Fazer junto também conta.',
  'nao-deu': 'Registrado. Tudo bem, amanhã tem outra chance.',
}

/** Registra a resposta do dia e avisa, com a chance de desfazer. Repetir a resposta limpa o dia. */
export function useResponder() {
  const missao = useMissaoAtual()
  const responder = useResponderHoje()
  const avisar = useAviso()
  return (resposta: Resposta) => {
    const antes = respostaDeHoje(missao)
    const repetida = antes === resposta
    responder(repetida ? undefined : resposta, () =>
      avisar(repetida ? 'Registro de hoje retirado.' : retorno[resposta], () =>
        responder(antes),
      ),
    )
  }
}
