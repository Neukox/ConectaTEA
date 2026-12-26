import { useState } from 'react'
import { AcaoDelicada, Confirmar } from '~/shared/ui/Confirmar'
import { Entrada, Salvar } from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useMudarAnotacao } from '../../application/useAnotacoes'
import {
  pedeMotivo,
  type Anotacao,
  type Visibilidade,
} from '../../domain/anotacao'
import { FormularioDeAnotacao } from './FormularioDeAnotacao'
import { QuemVe } from './QuemVe'

/** O que acontece ao salvar, conforme quem lia antes e quem lê depois. */
const saidas: Record<
  Visibilidade,
  Record<Visibilidade, { efeito: string; botao: string; aviso: string }>
> = {
  Privada: {
    Privada: {
      efeito: 'Só você lê esta anotação até escolher compartilhar.',
      botao: 'Salvar anotação',
      aviso: 'Anotação atualizada.',
    },
    Compartilhada: {
      efeito: 'A família e a equipe vão receber esta anotação.',
      botao: 'Salvar e compartilhar',
      aviso: 'Anotação compartilhada com a família e a equipe.',
    },
  },
  Compartilhada: {
    Privada: {
      efeito: 'A família e a equipe deixam de ver esta anotação.',
      botao: 'Tornar privada',
      aviso: 'Agora só você lê esta anotação.',
    },
    Compartilhada: {
      efeito: 'A família e a equipe veem a nova versão.',
      botao: 'Salvar anotação',
      aviso: 'Anotação atualizada.',
    },
  },
}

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
  const { efeito, botao, aviso } = saidas[anotacao.visibilidade][visibilidade]

  function concluir(texto: string) {
    avisar(texto)
    aoFechar()
  }

  if (apagando)
    return (
      <Confirmar
        pergunta='Apagar esta anotação?'
        detalhe={
          anotacao.visibilidade === 'Compartilhada'
            ? 'Ela some também para a família e a equipe, e não dá para recuperar.'
            : 'Ela some de vez e não dá para recuperar.'
        }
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
      subtitulo={efeito}
      aoFechar={aoFechar}
      rodape={<Salvar form='editar-anotacao'>{botao}</Salvar>}
    >
      <FormularioDeAnotacao
        id='editar-anotacao'
        inicial={{
          titulo: anotacao.titulo,
          conteudo: anotacao.texto.join(' '),
        }}
        aoEnviar={(conteudo, { motivo }) =>
          editar({ ...conteudo, visibilidade, motivo: motivo?.trim() }, () =>
            concluir(aviso),
          )
        }
      >
        <QuemVe
          crianca={crianca}
          valor={visibilidade}
          aoMudar={setVisibilidade}
        />
        {pedeMotivo(anotacao.visibilidade, visibilidade) && (
          <Entrada
            rotulo='Motivo da correção'
            name='motivo'
            required
            pattern='.*\S.*'
            maxLength={500}
            placeholder='Ex.: Faltou contar como a sessão terminou'
          />
        )}
      </FormularioDeAnotacao>
      <AcaoDelicada aoTocar={() => setApagando(true)}>
        Apagar anotação
      </AcaoDelicada>
    </Painel>
  )
}
