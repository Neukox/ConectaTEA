import { portaDoRelogio, usePorta } from '~/shared/application/portas'
import { Salvar } from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useEditarMeta } from '../../application/useMetas'
import type { Meta } from '../../domain/meta'
import { FormularioDeMeta } from './FormularioDeMeta'

export function EditarMeta({
  meta,
  aoFechar,
}: {
  meta: Meta
  aoFechar: () => void
}) {
  const editar = useEditarMeta(meta.id)
  const hoje = usePorta(portaDoRelogio).hoje()
  const avisar = useAviso()
  return (
    <Painel
      titulo='Editar meta'
      subtitulo='O progresso continua como está.'
      aoFechar={aoFechar}
      rodape={<Salvar form='editar-meta'>Salvar meta</Salvar>}
    >
      <FormularioDeMeta
        id='editar-meta'
        inicial={{ ...meta, texto: meta.texto.join(' ') }}
        // Uma meta atrasada pode ser corrigida sem mudar o prazo.
        prazoMinimo={meta.prazo < hoje ? meta.prazo : hoje}
        aoEnviar={(conteudo) =>
          editar(conteudo, () => {
            avisar('Meta atualizada.')
            aoFechar()
          })
        }
      />
    </Painel>
  )
}
