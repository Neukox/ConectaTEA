import { useState } from 'react'
import { cx } from '~/shared/lib/cx'
import { destacar } from '~/shared/lib/destaque'
import {
  campo,
  Entrada,
  Formulario,
  Rotulado,
  Salvar,
} from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useCriarAnotacao } from '../../application/useAnotacoes'
import type { Visibilidade } from '../../domain/anotacao'
import { QuemVe } from './QuemVe'

const rascunho = 'Observação da sessão de hoje'

export function NovaAnotacao({ aoFechar }: { aoFechar: () => void }) {
  const criar = useCriarAnotacao()
  const avisar = useAviso()
  const [visibilidade, setVisibilidade] = useState<Visibilidade>('Privada')
  const [conteudo, setConteudo] = useState('')
  return (
    <Painel
      titulo='Nova anotação'
      subtitulo='Registre o que você observou sobre o Lucas.'
      aoFechar={aoFechar}
      rodape={
        <Salvar form='nova-anotacao'>
          {visibilidade === 'Privada'
            ? 'Salvar só para mim'
            : 'Salvar e compartilhar'}
        </Salvar>
      }
    >
      <Formulario
        id='nova-anotacao'
        aoEnviar={(d) => {
          criar(
            {
              titulo: d.titulo!.trim(),
              conteudo: conteudo.trim(),
              visibilidade,
            },
            ({ id }) => {
              destacar(`anotacao-${id}`)
              avisar(
                visibilidade === 'Privada'
                  ? 'Anotação salva. Só você pode ler.'
                  : 'Anotação compartilhada com a família e a equipe.',
              )
              aoFechar()
            },
          )
        }}
      >
        <Entrada
          rotulo='Título'
          name='titulo'
          required
          maxLength={100}
          defaultValue={rascunho}
        />
        <Rotulado rotulo='O que você observou'>
          {(id) => (
            <>
              <textarea
                id={id}
                required
                maxLength={2000}
                value={conteudo}
                onChange={(e) => setConteudo(e.target.value)}
                className={cx(campo, 'h-120 resize-y py-11 leading-23')}
              />
              <span className='fs-14 mt-3 block text-right'>
                {conteudo.length}/2000
              </span>
            </>
          )}
        </Rotulado>
        <QuemVe
          valor={visibilidade}
          aoMudar={setVisibilidade}
        />
      </Formulario>
    </Painel>
  )
}
