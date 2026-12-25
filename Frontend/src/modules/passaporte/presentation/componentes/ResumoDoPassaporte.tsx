import { IdCard } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { Botao, Cartao, Selo } from '~/shared/ui'
import type { IdSecao, SecaoDoPassaporte } from '../../domain/passaporte'
import { secoes } from './secoes'

/** O que o profissional precisa lembrar antes de cada encontro. */
const essenciais: IdSecao[] = ['comunico', 'incomoda', 'acalma', 'saude']

export function ResumoDoPassaporte({
  passaporte,
  aoAbrir,
  className,
}: {
  passaporte: SecaoDoPassaporte[]
  aoAbrir: () => void
  className?: string
}) {
  const partes = essenciais.flatMap((id) => {
    const secao = passaporte.find((s) => s.id === id)
    return secao?.itens.length ? [secao] : []
  })
  if (!partes.length) return null
  return (
    <Cartao
      aria-labelledby='resumo-do-passaporte'
      className={cx('animate-surgir px-13 pt-11 pb-13', className)}
    >
      <div className='flex items-center gap-14'>
        <Selo
          tom='azul'
          icone={IdCard}
          className='size-42'
        />
        <div className='min-w-0'>
          <h2
            id='resumo-do-passaporte'
            className='fs-18.25 leading-24'
          >
            Para lembrar no encontro
          </h2>
          <p className='fs-15 leading-20'>Escrito pela família no Passaporte</p>
        </div>
        <Botao
          variante='suave'
          aria-label='Ver o passaporte completo'
          className='fs-15 rd-12 ml-auto h-44 shrink-0 px-16 lg:h-39'
          onClick={aoAbrir}
        >
          Ver tudo
        </Botao>
      </div>
      <ul className='mt-11 grid gap-10 sm:grid-cols-2 lg:grid-cols-4'>
        {partes.map(({ id, itens }) => {
          const { titulo, icone, tom, fundo } = secoes[id]
          return (
            <li
              key={id}
              className={cx('rd-16 flex gap-12 px-13 py-12', fundo)}
            >
              <Selo
                tom={tom}
                icone={icone}
                className='size-36 !bg-white'
              />
              <div className='min-w-0'>
                <h3 className='fs-16 leading-21'>{titulo}</h3>
                <ul className='fs-15.5 text-ink mt-3 leading-21'>
                  {itens.map((item) => (
                    <li
                      key={item}
                      className='break-words'
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          )
        })}
      </ul>
    </Cartao>
  )
}
