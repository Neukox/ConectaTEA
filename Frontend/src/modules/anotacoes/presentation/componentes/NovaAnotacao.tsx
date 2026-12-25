import { useState } from 'react'
import type { CriancaEmFoco } from '~/modules/foco'
import { destacar } from '~/shared/lib/destaque'
import { Salvar } from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useCriarAnotacao } from '../../application/useAnotacoes'
import type { Visibilidade } from '../../domain/anotacao'
import { FormularioDeAnotacao } from './FormularioDeAnotacao'
import { QuemVe } from './QuemVe'

const rascunho = { titulo: 'Observação da sessão de hoje', conteudo: '' }

export function NovaAnotacao({
  crianca,
  aoFechar,
}: {
  crianca: CriancaEmFoco
  aoFechar: () => void
}) {
  const criar = useCriarAnotacao()
  const avisar = useAviso()
  const [visibilidade, setVisibilidade] = useState<Visibilidade>('Privada')
  return (
    <Painel
      titulo='Nova anotação'
      subtitulo={`Registre o que você observou sobre ${crianca.o}.`}
      aoFechar={aoFechar}
      rodape={
        <Salvar form='nova-anotacao'>
          {visibilidade === 'Privada'
            ? 'Salvar só para mim'
            : 'Salvar e compartilhar'}
        </Salvar>
      }
    >
      <FormularioDeAnotacao
        id='nova-anotacao'
        inicial={rascunho}
        aoEnviar={(conteudo) =>
          criar(
            { crianca: crianca.id, ...conteudo, visibilidade },
            ({ id }) => {
              destacar(`anotacao-${id}`)
              avisar(
                visibilidade === 'Privada'
                  ? 'Anotação salva. Só você pode ler.'
                  : 'Anotação compartilhada com a família e a equipe.',
              )
              aoFechar()
            },
          )
        }
      >
        <QuemVe
          crianca={crianca.id}
          valor={visibilidade}
          aoMudar={setVisibilidade}
        />
      </FormularioDeAnotacao>
    </Painel>
  )
}
