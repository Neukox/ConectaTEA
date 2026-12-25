import { Entrada, Formulario, Salvar } from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { MOTIVOS_DE_PAUSA } from '../../domain/meta'

/** Um toque no motivo já pausa. A equipe e a família leem o motivo junto da meta. */
export function PausarMeta({
  titulo,
  aoPausar,
  aoFechar,
}: {
  titulo: string
  aoPausar: (motivo: string) => void
  aoFechar: () => void
}) {
  return (
    <Painel
      titulo='Por que pausar?'
      subtitulo={`${titulo}. O progresso fica guardado.`}
      aoFechar={aoFechar}
      largura='sm:max-w-460'
      rodape={<Salvar form='pausar-meta'>Pausar com este motivo</Salvar>}
    >
      <ul className='grid grid-cols-2 gap-8 pt-4 pb-14'>
        {MOTIVOS_DE_PAUSA.map((motivo) => (
          <li key={motivo}>
            <button
              type='button'
              onClick={() => aoPausar(motivo)}
              className='rd-14 fs-15.5 text-navy border-line hover:border-primary min-h-56 w-full border-2 px-10 font-medium transition-colors hover:bg-[#f2f8ff]'
            >
              {motivo}
            </button>
          </li>
        ))}
      </ul>
      <Formulario
        id='pausar-meta'
        aoEnviar={(d) => aoPausar(d.motivo!.trim())}
      >
        <Entrada
          rotulo='Outro motivo'
          name='motivo'
          required
          pattern='.*\S.*'
          maxLength={200}
        />
      </Formulario>
    </Painel>
  )
}
