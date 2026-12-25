import { portaDoRelogio, usePorta } from '~/shared/application/portas'
import type { Tema } from '~/shared/domain/tema'
import { somarDias } from '~/shared/lib/datas'
import { destacar } from '~/shared/lib/destaque'
import { Entrada, Escolha, Formulario, Salvar } from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useCriarMeta } from '../../application/useMetas'
import { areaDoTema } from '../../domain/meta'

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
      <Formulario
        id='nova-meta'
        aoEnviar={(d) => {
          criar(
            {
              crianca,
              titulo: d.titulo!.trim(),
              texto: d.texto!.trim(),
              tema: d.tema as Tema,
              prazo: d.prazo!,
            },
            (meta) => {
              destacar(`meta-${meta.id}`)
              avisar(`Meta “${meta.titulo}” criada.`)
              aoFechar()
            },
          )
        }}
      >
        <Entrada
          rotulo='Meta'
          name='titulo'
          required
          maxLength={60}
          placeholder='Ex.: Pedir ajuda com palavras'
        />
        <Entrada
          rotulo='Como perceber que avançou'
          name='texto'
          required
          maxLength={140}
          placeholder='Ex.: Pede ajuda em 3 de 5 situações'
        />
        <div className='grid gap-14 sm:grid-cols-2'>
          <Escolha
            rotulo='Área'
            name='tema'
          >
            {Object.entries(areaDoTema).map(([id, nome]) => (
              <option
                key={id}
                value={id}
              >
                {nome}
              </option>
            ))}
          </Escolha>
          <Entrada
            rotulo='Prazo'
            type='date'
            name='prazo'
            required
            min={hoje}
            defaultValue={somarDias(hoje, DIAS_PARA_O_PRAZO)}
          />
        </div>
      </Formulario>
    </Painel>
  )
}
