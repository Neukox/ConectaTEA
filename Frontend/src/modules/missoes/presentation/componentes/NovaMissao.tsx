import { useState } from 'react'
import type { CriancaEmFoco } from '~/modules/foco'
import { useMetas } from '~/modules/metas'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { destacar } from '~/shared/lib/destaque'
import { BotaoLink } from '~/shared/ui'
import {
  campo,
  Entrada,
  Formulario,
  Rotulado,
  Salvar,
} from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import {
  useEnviarMissao,
  useMissaoAtual,
  useModelosDeMissao,
} from '../../application/useMissoes'

const emBranco = { titulo: '', quando: '', passos: ['', '', ''], porque: '' }

/** Começa de um modelo pronto e deixa tudo editável antes do envio. */
export function NovaMissao({
  crianca,
  aoFechar,
}: {
  crianca: CriancaEmFoco
  aoFechar: () => void
}) {
  const missao = useMissaoAtual(crianca.id)
  const modelos = useModelosDeMissao()
  const enviar = useEnviarMissao()
  const avisar = useAviso()
  const opcoes = [...modelos.filter((m) => m.titulo !== missao?.titulo), null]
  const [escolha, setEscolha] = useState(0)
  const metas = useMetas(crianca.id).filter((m) => m.status !== 'Concluída')
  const modelo = opcoes[escolha]
  const base = modelo ?? emBranco
  const metaSugerida = metas.find((m) => m.tema === modelo?.tema) ?? metas[0]
  if (!metaSugerida)
    return (
      <Painel
        titulo='Primeiro, uma meta'
        subtitulo='Toda missão treina uma meta em aberto da criança.'
        aoFechar={aoFechar}
        largura='sm:max-w-460'
      >
        <BotaoLink
          to={rotas.prof.metas}
          className='fs-17 rd-15 mt-8 mb-16 h-54 w-full'
        >
          Criar uma meta
        </BotaoLink>
      </Painel>
    )

  return (
    <Painel
      titulo='Nova missão'
      subtitulo={`Para ${crianca.nome}, até domingo.`}
      aoFechar={aoFechar}
      largura='sm:max-w-620'
      rodape={<Salvar form='nova-missao'>Enviar para a família</Salvar>}
    >
      <div
        role='group'
        aria-label='Começar por'
        data-treino='modelos-missao'
        className='flex flex-wrap gap-8 pt-4 pb-14'
      >
        {opcoes.map((m, i) => (
          <button
            key={m?.titulo ?? 'do-zero'}
            type='button'
            aria-pressed={escolha === i}
            onClick={() => setEscolha(i)}
            className={cx(
              'fs-15 min-h-44 rounded-full border px-15 font-medium transition-colors',
              escolha === i
                ? 'border-primary bg-primary text-white'
                : 'border-line text-ink hover:border-line-strong bg-white hover:bg-[#f2f8ff]',
            )}
          >
            {m?.titulo ?? 'Escrever do zero'}
          </button>
        ))}
      </div>
      {/* A chave recomeça os campos quando a pessoa troca de modelo. */}
      <Formulario
        key={escolha}
        id='nova-missao'
        aoEnviar={(d) => {
          enviar(
            {
              crianca: crianca.id,
              titulo: d.titulo!.trim(),
              meta: metas.find((m) => m.id === d.meta) ?? metaSugerida,
              quando: d.quando!.trim(),
              passos: [d.passo1!, d.passo2!, d.passo3!]
                .map((p) => p.trim())
                .filter(Boolean),
              porque: d.porque!.trim(),
            },
            ({ id }) => {
              destacar(`missao-${id}`)
              avisar(`Missão enviada para a família ${crianca.do}.`)
              aoFechar()
            },
          )
        }}
      >
        <Entrada
          rotulo='Atividade'
          name='titulo'
          required
          maxLength={60}
          defaultValue={base.titulo}
        />
        <div className='grid gap-14 sm:grid-cols-2 sm:gap-12'>
          <Rotulado rotulo='Meta que ela treina'>
            {(id) => (
              <select
                id={id}
                name='meta'
                defaultValue={metaSugerida.id}
                className={cx(campo, 'h-52')}
              >
                {metas.map((m) => (
                  <option
                    key={m.id}
                    value={m.id}
                  >
                    {m.titulo}
                  </option>
                ))}
              </select>
            )}
          </Rotulado>
          <Entrada
            rotulo='Em que momento'
            name='quando'
            required
            maxLength={60}
            defaultValue={base.quando}
          />
        </div>
        <fieldset className='grid gap-8'>
          <legend className='fs-15.5 text-navy font-semibold'>
            Passos, com frases curtas
          </legend>
          {[0, 1, 2].map((i) => (
            <input
              key={i}
              name={`passo${i + 1}`}
              aria-label={`Passo ${i + 1}`}
              required={i === 0}
              maxLength={90}
              defaultValue={base.passos[i]}
              className={cx(campo, 'h-50')}
            />
          ))}
        </fieldset>
        <Entrada
          rotulo='Por que ajuda'
          name='porque'
          required
          maxLength={140}
          defaultValue={base.porque}
        />
      </Formulario>
    </Painel>
  )
}
