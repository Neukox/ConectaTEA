import { useState } from 'react'
import { AcaoDelicada, Confirmar } from '~/shared/ui/Confirmar'
import { Entrada, Salvar } from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useMudarAnotacao } from '../../application/useAnotacoes'
import { podeApagar, type Anotacao } from '../../domain/anotacao'
import { FormularioDeAnotacao } from './FormularioDeAnotacao'
import { QuemVe } from './QuemVe'

export function EditarAnotacao({
  crianca,
  anotacao,
  aoFechar,
}: {
  /** Id da criança. */
  crianca: string
  anotacao: Anotacao
  aoFechar: () => void
}) {
  const { editar, apagar, ocupado } = useMudarAnotacao(anotacao.id)
  const avisar = useAviso()
  const [visibilidade, setVisibilidade] = useState(anotacao.visibilidade)
  const [apagando, setApagando] = useState(false)
  const jaCompartilhada = anotacao.visibilidade === 'Compartilhada'

  function concluir(texto: string) {
    avisar(texto)
    aoFechar()
  }

  if (apagando)
    return (
      <Confirmar
        pergunta='Apagar esta anotação?'
        detalhe='Ela some de vez e não dá para recuperar.'
        sim='Apagar'
        ocupado={ocupado}
        aoConfirmar={() =>
          apagar(undefined, () => concluir('Anotação apagada.'))
        }
        aoVoltar={() => setApagando(false)}
      />
    )

  return (
    <Painel
      titulo='Editar anotação'
      subtitulo={
        jaCompartilhada
          ? 'A família e a equipe veem a nova versão.'
          : 'Só você lê esta anotação até escolher compartilhar.'
      }
      aoFechar={aoFechar}
      rodape={
        <Salvar form='editar-anotacao'>
          {!jaCompartilhada && visibilidade === 'Compartilhada'
            ? 'Salvar e compartilhar'
            : 'Salvar anotação'}
        </Salvar>
      }
    >
      <FormularioDeAnotacao
        id='editar-anotacao'
        inicial={{
          titulo: anotacao.titulo,
          conteudo: anotacao.texto.join(' '),
        }}
        aoEnviar={(conteudo, { motivo }) =>
          editar({ ...conteudo, visibilidade, motivo: motivo?.trim() }, () =>
            concluir('Anotação atualizada.'),
          )
        }
      >
        {jaCompartilhada ? (
          <Entrada
            rotulo='Motivo da correção'
            name='motivo'
            required
            pattern='.*\S.*'
            maxLength={500}
            placeholder='Ex.: Faltou contar como a sessão terminou'
          />
        ) : (
          <QuemVe
            crianca={crianca}
            valor={visibilidade}
            aoMudar={setVisibilidade}
          />
        )}
      </FormularioDeAnotacao>
      {podeApagar(anotacao) && (
        <AcaoDelicada aoTocar={() => setApagando(true)}>
          Apagar anotação
        </AcaoDelicada>
      )}
    </Painel>
  )
}
