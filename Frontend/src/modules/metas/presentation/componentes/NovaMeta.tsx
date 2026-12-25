import { portaDoRelogio, usePorta } from '~/shared/application/portas'
import { somarDias } from '~/shared/lib/datas'
import { destacar } from '~/shared/lib/destaque'
import { Salvar } from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useCriarMeta } from '../../application/useMetas'
import { FormularioDeMeta } from './FormularioDeMeta'

/** Sugestão inicial: por volta de três meses. */
const DIAS_PARA_O_PRAZO = 92

export function NovaMeta({
  crianca,
  aoFechar,
}: {
  crianca: string
  aoFechar: () => void
}) {
  const criar = useCriarMeta()
  const hoje = usePorta(portaDoRelogio).hoje()
  const avisar = useAviso()
  return (
    <Painel
      titulo='Nova meta'
      subtitulo='Escreva algo que dê para observar no dia a dia.'
      aoFechar={aoFechar}
      rodape={<Salvar form='nova-meta'>Criar meta</Salvar>}
    >
      <FormularioDeMeta
        id='nova-meta'
        inicial={{
          titulo: '',
          texto: '',
          tema: 'comunicacao',
          prazo: somarDias(hoje, DIAS_PARA_O_PRAZO),
        }}
        prazoMinimo={hoje}
        aoEnviar={(conteudo) =>
          criar({ crianca, ...conteudo }, (meta) => {
            destacar(`meta-${meta.id}`)
            avisar(`Meta “${meta.titulo}” criada.`)
            aoFechar()
          })
        }
      />
    </Painel>
  )
}
