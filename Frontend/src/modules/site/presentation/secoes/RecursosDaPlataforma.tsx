import { MiniaturaAnotacoes } from './MiniaturaAnotacoes'
import { MiniaturaCriancas } from './MiniaturaCriancas'
import { MiniaturaMetas } from './MiniaturaMetas'
import { MiniaturaRecursos } from './MiniaturaRecursos'
import { MiniaturaRelatorios } from './MiniaturaRelatorios'
import { MiniaturaSessoes } from './MiniaturaSessoes'

export function RecursosDaPlataforma() {
  return (
    <ul className='faixa-movel mt-14 gap-12 lg:-mx-4 lg:mt-19 lg:grid lg:grid-cols-[repeat(5,minmax(0,253fr))_minmax(0,239fr)] lg:gap-10'>
      <MiniaturaCriancas />
      <MiniaturaMetas />
      <MiniaturaSessoes />
      <MiniaturaAnotacoes />
      <MiniaturaRelatorios />
      <MiniaturaRecursos />
    </ul>
  )
}
