import { Entrada, Formulario, Salvar } from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useArquivar } from '../../application/useArquivo'
import type { FichaDaEquipe, FichaDaFamilia } from '../../domain/ficha'

const textos = {
  arquivar: {
    titulo: 'Arquivar criança',
    subtitulo:
      'Ela sai das listas e ninguém registra nada novo. Nada é apagado, e dá para reativar depois.',
    botao: 'Arquivar',
    exemplo: 'Ex.: Encerrou o acompanhamento na clínica',
    pronto: 'foi para as arquivadas.',
  },
  reativar: {
    titulo: 'Reativar criança',
    subtitulo:
      'Ela volta para as listas, e o círculo volta a registrar sessões, metas e anotações.',
    botao: 'Reativar',
    exemplo: 'Ex.: Voltou ao acompanhamento',
    pronto: 'voltou para a lista.',
  },
}

/** Arquivar e reativar pedem um motivo, que fica no histórico. */
export function MotivoDoArquivo({
  ficha,
  acao,
  aoFechar,
}: {
  ficha: FichaDaEquipe | FichaDaFamilia
  acao: 'arquivar' | 'reativar'
  aoFechar: () => void
}) {
  const { ocupado, ...arquivo } = useArquivar(ficha.id)
  const avisar = useAviso()
  const texto = textos[acao]
  return (
    <Painel
      titulo={texto.titulo}
      subtitulo={texto.subtitulo}
      aoFechar={aoFechar}
      rodape={<Salvar form='motivo-do-arquivo'>{texto.botao}</Salvar>}
    >
      <Formulario
        id='motivo-do-arquivo'
        aoEnviar={({ motivo }) => {
          if (ocupado) return
          arquivo[acao](motivo!.trim(), () => {
            avisar(`${ficha.nome} ${texto.pronto}`)
            aoFechar()
          })
        }}
      >
        <Entrada
          rotulo='Motivo'
          name='motivo'
          required
          pattern='.*\S.*'
          maxLength={500}
          placeholder={texto.exemplo}
        />
      </Formulario>
    </Painel>
  )
}
