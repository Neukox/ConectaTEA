import { Eye, EyeOff, Plus, X } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { cx } from '~/shared/lib/cx'
import { Botao, Cartao, Interruptor, Selo } from '~/shared/ui'
import { useAviso } from '~/shared/ui/useAviso'
import { useMudarSecao } from '../../application/usePassaporte'
import type { SecaoDoPassaporte } from '../../domain/passaporte'
import { secoes } from './secoes'

export function Secao({
  crianca,
  secao,
}: {
  /** Id da criança. */
  crianca: string
  secao: SecaoDoPassaporte
}) {
  const mudar = useMudarSecao(crianca, secao.id)
  const avisar = useAviso()
  const [novo, setNovo] = useState('')
  const [escrevendo, setEscrevendo] = useState(false)
  const { titulo, icone, tom } = secoes[secao.id]

  function adicionar(e: FormEvent) {
    e.preventDefault()
    const texto = novo.trim()
    if (!texto || secao.itens.includes(texto)) return
    mudar({ itens: [...secao.itens, texto] })
    setNovo('')
  }

  return (
    <Cartao
      aria-labelledby={`secao-${secao.id}`}
      className='animate-surgir px-15 pt-13 pb-15 lg:px-18'
    >
      <div className='flex items-center gap-12'>
        <Selo
          icone={icone}
          tom={tom}
          className='size-42'
        />
        <div className='min-w-0 flex-1'>
          <h2
            id={`secao-${secao.id}`}
            className='fs-17.5 leading-22'
          >
            {titulo}
          </h2>
          <p className='fs-14 flex items-center gap-6 leading-19'>
            {secao.visivel ? (
              <Eye
                aria-hidden='true'
                className='size-16'
              />
            ) : (
              <EyeOff
                aria-hidden='true'
                className='size-16'
              />
            )}
            {secao.visivel ? 'Aparece no link' : 'Só você e a equipe veem'}
          </p>
        </div>
        <Interruptor
          rotulo={`Mostrar “${titulo}” no link`}
          ligado={secao.visivel}
          aoMudar={(visivel) => mudar({ visivel })}
          className='h-28 w-51'
        />
      </div>
      <ul
        className={cx(
          'mt-12 flex flex-wrap gap-7 transition-opacity duration-300',
          !secao.visivel && 'opacity-75',
        )}
      >
        {secao.itens.map((item) => (
          <li
            key={item}
            className='fs-15.5 animate-confirmar text-ink flex max-w-full items-center rounded-full bg-[#edf5ff] pl-14 leading-20 font-medium'
          >
            <span className='min-w-0 py-6 break-words'>{item}</span>
            <button
              type='button'
              aria-label={`Tirar “${item}”`}
              onClick={() => {
                mudar({ itens: secao.itens.filter((x) => x !== item) })
                avisar(`“${item}” saiu do passaporte.`, () =>
                  mudar({ itens: secao.itens }),
                )
              }}
              className='grid size-40 shrink-0 place-items-center rounded-full text-[#4a5296] hover:bg-[#d9e9ff]'
            >
              <X
                aria-hidden='true'
                className='size-17'
              />
            </button>
          </li>
        ))}
        {!escrevendo && (
          <li>
            <button
              type='button'
              aria-label={`Adicionar em “${titulo}”`}
              onClick={() => setEscrevendo(true)}
              className='fs-15 text-primary-strong flex h-40 items-center gap-6 rounded-full border border-dashed border-[#8fb4ec] px-13 font-semibold hover:bg-[#f0f7ff]'
            >
              <Plus
                aria-hidden='true'
                className='size-17'
              />
              Adicionar
            </button>
          </li>
        )}
      </ul>
      {escrevendo && (
        <form
          onSubmit={adicionar}
          className='mt-10 flex gap-8'
          onKeyDown={(e) => e.key === 'Escape' && setEscrevendo(false)}
        >
          <input
            autoFocus
            value={novo}
            onChange={(e) => setNovo(e.target.value)}
            maxLength={60}
            aria-label={`Novo item em “${titulo}”`}
            placeholder='Uma frase curta'
            className='fs-15.5 rd-12 text-ink h-46 min-w-0 flex-1 border border-[#c3cfec] bg-white px-13'
          />
          <Botao
            type='submit'
            variante='suave'
            disabled={!novo.trim()}
            aria-label={`Adicionar item em “${titulo}”`}
            className='rd-12 size-46 shrink-0'
          >
            <Plus
              aria-hidden='true'
              className='size-21'
            />
          </Botao>
        </form>
      )}
    </Cartao>
  )
}
