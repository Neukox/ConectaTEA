import { Bell, CalendarDays, Mail, SquarePen } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { Cartao, Interruptor, Selo, type Icone, type Tom } from '~/shared/ui'
import { TargetIcon } from '~/shared/ui/icones'
import { useAvisosAceitos } from '../../application/useAvisosAceitos'
import { ASSUNTOS, type Assunto } from '../../domain/avisos'

const textos: Record<
  Assunto,
  { titulo: string; texto: string; icone: Icone; tom: Tom }
> = {
  sessoes: {
    titulo: 'Sessões e atendimentos',
    texto: 'Lembretes, confirmações e alterações de sessões.',
    icone: CalendarDays,
    tom: 'gelo',
  },
  metas: {
    titulo: 'Metas e progresso',
    texto: 'Atualizações sobre metas das crianças que você acompanha.',
    icone: TargetIcon,
    tom: 'teal',
  },
  anotacoes: {
    titulo: 'Anotações',
    texto: 'Avisos sobre novas anotações e compartilhamentos.',
    icone: SquarePen,
    tom: 'roxo',
  },
  novidades: {
    titulo: 'Novidades da plataforma',
    texto: 'Atualizações de recursos e melhorias.',
    icone: Bell,
    tom: 'roxo',
  },
  informativos: {
    titulo: 'E-mails informativos',
    texto: 'Receba resumos e comunicados importantes.',
    icone: Mail,
    tom: 'gelo',
  },
}

/** Uma chave por assunto. Cada toque já fica salvo. */
export function EscolherAvisos({ className }: { className?: string }) {
  const { aceitos, mudar, ocupado } = useAvisosAceitos()

  const linha = (assunto: Assunto) => {
    const { titulo, texto, icone, tom } = textos[assunto]
    return (
      <li
        key={assunto}
        className='flex min-h-58 items-center lg:min-h-44.5'
      >
        <Selo
          tom={tom}
          icone={icone}
          className='size-42'
          iconeClassName='size-22'
        />
        <div className='mr-12 ml-20 min-w-0 flex-1'>
          <h3 className='fs-15.5 lg:fs-13.5 leading-20 font-semibold tracking-[-0.025em] text-[#141a78] lg:leading-18'>
            {titulo}
          </h3>
          <p className='fs-14 lg:fs-12.25 leading-18 tracking-[-0.03em] lg:leading-17 lg:whitespace-nowrap'>
            {texto}
          </p>
        </div>
        <Interruptor
          rotulo={titulo}
          ligado={aceitos[assunto]}
          aoMudar={(ligado) => !ocupado && mudar({ [assunto]: ligado })}
          className='h-24 w-44'
        />
      </li>
    )
  }

  return (
    <Cartao
      className={cx('atraso-4 animate-surgir px-18 pt-7 pb-12', className)}
    >
      <div className='flex flex-wrap items-center gap-17'>
        <Selo
          quadrado
          tom='ambar'
          icone={Bell}
          className='size-42 lg:w-48'
        />
        <h2 className='fs-19.25'>Notificações</h2>
        <p className='fs-13.75'>Escolha quais notificações deseja receber.</p>
      </div>
      <div className='grid gap-x-26 lg:grid-cols-[447fr_377fr] lg:pr-6'>
        <ul>{ASSUNTOS.slice(0, 3).map(linha)}</ul>
        <ul className='lg:[&>li]:min-h-52'>{ASSUNTOS.slice(3).map(linha)}</ul>
      </div>
    </Cartao>
  )
}
