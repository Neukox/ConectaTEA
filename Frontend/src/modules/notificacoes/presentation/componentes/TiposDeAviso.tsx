import fundoCapi from '~/assets/bg/app-resp.webp'
import brilhos from '~/assets/decor/brilhos-resp.webp'
import coracao from '~/assets/decor/coracao-resp.webp'
import { Capi } from '~/shared/capi/Capi'
import { cx } from '~/shared/lib/cx'
import { Linhas, Selo } from '~/shared/ui'
import type { TipoAviso } from '../../domain/notificacao'
import { estiloDoAviso } from './estilos'

const tipos: Array<{
  tipo: TipoAviso
  titulo: string[]
  texto: string[]
  altura: string
}> = [
  {
    tipo: 'nova',
    titulo: ['Nova anotação compartilhada'],
    texto: [
      'Quando um profissional compartilha',
      'uma nova anotação sobre o Lucas.',
    ],
    altura: 'lg:h-82',
  },
  {
    tipo: 'atualizada',
    titulo: ['Anotação compartilhada atualizada'],
    texto: [
      'Quando um profissional faz alterações',
      'em uma anotação compartilhada.',
    ],
    altura: 'lg:h-85',
  },
  {
    tipo: 'removida',
    titulo: ['Anotação compartilhada removida'],
    texto: [
      'Quando um profissional remove uma',
      'anotação que estava compartilhada.',
    ],
    altura: 'lg:h-87',
  },
  {
    tipo: 'compartilhada',
    titulo: ['Visibilidade alterada para compartilhada'],
    texto: [
      'Quando um profissional altera a',
      'visibilidade de uma anotação para',
      'compartilhada com você.',
    ],
    altura: 'lg:h-106',
  },
  {
    tipo: 'privada',
    titulo: ['Visibilidade alterada de compartilhada', 'para privada'],
    texto: [
      'Quando um profissional altera a',
      'visibilidade de uma anotação que estava',
      'compartilhada.',
    ],
    altura: '',
  },
]

export function TiposDeAviso() {
  return (
    <aside
      aria-labelledby='tipos-de-aviso'
      className='cartao rd-22 atraso-1 animate-surgir relative self-start overflow-hidden bg-cover bg-right-top lg:h-749'
      style={{ backgroundImage: `url(${fundoCapi})` }}
    >
      <div className='relative h-200 max-lg:hidden'>
        <div className='rd-18 shadow-card absolute top-23 left-18 z-1 w-234 bg-white/95 px-19 pt-12 pb-9'>
          <p className='fs-18.5 leading-26 font-bold text-[#0a4df5]'>
            Olá! Eu sou o Capi!
          </p>
          <p className='fs-16.25 mt-1 leading-22.75'>
            <Linhas>
              {[
                'Aqui você entende os tipos',
                'de notificações que pode',
                'receber.',
              ]}
            </Linhas>
          </p>
        </div>
        <img
          src={coracao}
          alt=''
          className='absolute top-20 right-28 w-54'
        />
        <img
          src={brilhos}
          alt=''
          className='absolute top-118 right-164 w-34 -scale-x-100'
        />
        <span className='absolute right-14 bottom-0 h-138 overflow-hidden'>
          <Capi
            gesto='acenar'
            className='w-150'
          />
        </span>
      </div>
      <div className='rd-22 bg-white/95 px-22 pt-14 pb-16 lg:h-549'>
        <h2
          id='tipos-de-aviso'
          className='fs-19.5 leading-27'
        >
          Tipos de notificações
        </h2>
        <ul className='mt-15 grid gap-14 lg:gap-0'>
          {tipos.map((t) => (
            <li
              key={t.tipo}
              className={cx('flex items-start gap-18', t.altura)}
            >
              <Selo
                {...estiloDoAviso[t.tipo]}
                className='size-56'
              />
              <div>
                <h3 className='fs-15.75 leading-22 font-semibold tracking-[-0.03em] lg:whitespace-nowrap'>
                  <Linhas>{t.titulo}</Linhas>
                </h3>
                <p className='fs-15 leading-20.75'>
                  <Linhas>{t.texto}</Linhas>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}
