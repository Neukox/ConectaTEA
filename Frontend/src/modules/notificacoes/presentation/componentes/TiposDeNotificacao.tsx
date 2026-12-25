import { Info } from 'lucide-react'
import { Selo } from '~/shared/ui'
import type { TipoNotificacao } from '../../domain/notificacao'
import { estiloDaNotificacao } from './estilos'

const tipos: Array<{
  tipo: TipoNotificacao
  titulo: string
  texto: [string, string]
}> = [
  {
    tipo: 'nova',
    titulo: 'Nova anotação compartilhada',
    texto: [
      'Quando outro profissional compartilha uma',
      'nova anotação com você.',
    ],
  },
  {
    tipo: 'atualizada',
    titulo: 'Atualização de anotação',
    texto: [
      'Quando uma anotação compartilhada é editada',
      'por outro profissional.',
    ],
  },
  {
    tipo: 'visibilidade',
    titulo: 'Alteração de visibilidade',
    texto: [
      'Quando a visibilidade de uma anotação é alterada',
      'para compartilhada.',
    ],
  },
  {
    tipo: 'removida',
    titulo: 'Remoção de anotação',
    texto: [
      'Quando uma anotação compartilhada é removida',
      'por outro profissional.',
    ],
  },
  {
    tipo: 'equipe',
    titulo: 'Outros eventos da equipe',
    texto: ['Como novos compartilhamentos ou mudanças', 'relevantes.'],
  },
]

export function TiposDeNotificacao() {
  return (
    <section
      aria-labelledby='tipos-de-notificacoes'
      className='rd-18 border-line border bg-white/80 px-24 pt-11 pb-14 lg:h-408'
    >
      <h2
        id='tipos-de-notificacoes'
        className='fs-17.5 flex items-center gap-15 leading-25 lg:-ml-8'
      >
        <Info
          aria-hidden='true'
          className='text-primary size-25'
        />
        Tipos de notificações
      </h2>
      <ul className='mt-5 grid gap-14.75'>
        {tipos.map((t) => (
          <li
            key={t.tipo}
            className='flex items-center'
          >
            <Selo
              {...estiloDaNotificacao[t.tipo]}
              className='size-58'
            />
            <div className='ml-21'>
              <h3 className='fs-14.75 leading-19 font-semibold'>{t.titulo}</h3>
              <p className='fs-14.5 leading-19 lg:whitespace-nowrap'>
                {t.texto[0]} <br className='hidden lg:block' />
                {t.texto[1]}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
