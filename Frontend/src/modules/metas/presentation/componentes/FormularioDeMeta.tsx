import type { Tema } from '~/shared/domain/tema'
import { Entrada, Escolha, Formulario } from '~/shared/ui/formulario'
import { areaDoTema, type ConteudoDaMeta } from '../../domain/meta'

/** Curtos para caberem na lista. */
const LIMITE = { titulo: 60, texto: 140 }

/** Campos de uma meta, na criação e na edição. */
export function FormularioDeMeta({
  id,
  inicial,
  prazoMinimo,
  aoEnviar,
}: {
  id: string
  inicial: ConteudoDaMeta
  prazoMinimo: string
  aoEnviar: (conteudo: ConteudoDaMeta) => void
}) {
  return (
    <Formulario
      id={id}
      aoEnviar={(d) =>
        aoEnviar({
          titulo: d.titulo!.trim(),
          texto: d.texto!.trim(),
          tema: d.tema as Tema,
          prazo: d.prazo!,
        })
      }
    >
      <Entrada
        rotulo='Meta'
        name='titulo'
        required
        defaultValue={inicial.titulo}
        maxLength={Math.max(LIMITE.titulo, inicial.titulo.length)}
        placeholder='Ex.: Pedir ajuda com palavras'
      />
      <Entrada
        rotulo='Como perceber que avançou'
        name='texto'
        required
        defaultValue={inicial.texto}
        maxLength={Math.max(LIMITE.texto, inicial.texto.length)}
        placeholder='Ex.: Pede ajuda em 3 de 5 situações'
      />
      <div className='grid gap-14 sm:grid-cols-2'>
        <Escolha
          rotulo='Área'
          name='tema'
          defaultValue={inicial.tema}
        >
          {Object.entries(areaDoTema).map(([tema, nome]) => (
            <option
              key={tema}
              value={tema}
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
          min={prazoMinimo}
          defaultValue={inicial.prazo}
        />
      </div>
    </Formulario>
  )
}
