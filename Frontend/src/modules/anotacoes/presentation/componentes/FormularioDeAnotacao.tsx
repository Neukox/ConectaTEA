import { useState, type ReactNode } from 'react'
import { cx } from '~/shared/lib/cx'
import { campo, Entrada, Formulario, Rotulado } from '~/shared/ui/formulario'
import {
  MAXIMO_DE_LETRAS,
  MINIMO_DE_LETRAS,
  type ConteudoDaAnotacao,
} from '../../domain/anotacao'

/** Título e texto de uma anotação, na criação e na edição. */
export function FormularioDeAnotacao({
  id,
  inicial,
  aoEnviar,
  children,
}: {
  id: string
  inicial: Omit<ConteudoDaAnotacao, 'visibilidade'>
  aoEnviar: (
    conteudo: Omit<ConteudoDaAnotacao, 'visibilidade'>,
    outros: Record<string, string>,
  ) => void
  /** Campos próprios de cada situação. */
  children: ReactNode
}) {
  const [conteudo, setConteudo] = useState(inicial.conteudo)
  const maximo = Math.max(MAXIMO_DE_LETRAS, inicial.conteudo.length)
  return (
    <Formulario
      id={id}
      aoEnviar={({ titulo, ...outros }) =>
        aoEnviar({ titulo: titulo!.trim(), conteudo: conteudo.trim() }, outros)
      }
    >
      <Entrada
        rotulo='Título'
        name='titulo'
        required
        maxLength={100}
        defaultValue={inicial.titulo}
      />
      <Rotulado rotulo='O que você observou'>
        {(campoId) => (
          <>
            <textarea
              id={campoId}
              required
              minLength={MINIMO_DE_LETRAS}
              maxLength={maximo}
              value={conteudo}
              onChange={(e) => setConteudo(e.target.value)}
              className={cx(campo, 'h-120 resize-y py-11 leading-23')}
            />
            <span className='fs-14 mt-3 block text-right'>
              {conteudo.length}/{maximo}
            </span>
          </>
        )}
      </Rotulado>
      {children}
    </Formulario>
  )
}
