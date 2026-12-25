import { ChevronDown, Lock, ShieldCheck } from 'lucide-react'
import { Linhas, Selo } from '~/shared/ui'
import { DuoIcon } from '~/shared/ui/icones'

export function BoasPraticas() {
  return (
    <details className='cartao group rd-20 atraso-2 animate-surgir bg-[linear-gradient(120deg,#eef5ff,#e9f7f6)] px-16 py-6'>
      <summary className='fs-16.5 text-navy flex min-h-48 list-none items-center gap-12 font-semibold [&::-webkit-details-marker]:hidden'>
        <ShieldCheck
          aria-hidden='true'
          className='text-primary size-24 shrink-0'
        />
        Quem pode ler cada anotação?
        <ChevronDown
          aria-hidden='true'
          className='text-primary ml-auto size-20 transition-transform duration-200 group-open:rotate-180'
        />
      </summary>
      <ul className='grid gap-12 pt-6 pb-12'>
        <li className='flex gap-12'>
          <Selo
            tom='roxo'
            icone={Lock}
            className='size-40'
          />
          <p className='fs-15.5 leading-21'>
            <strong className='text-navy font-semibold'>Privada:</strong> só
            você, que escreveu.
          </p>
        </li>
        <li className='flex gap-12'>
          <Selo
            tom='teal'
            icone={DuoIcon}
            className='size-40'
          />
          <p className='fs-15.5 leading-21'>
            <strong className='text-navy font-semibold'>Compartilhada:</strong>{' '}
            <Linhas>
              {['os responsáveis vinculados e os', 'profissionais da criança.']}
            </Linhas>
          </p>
        </li>
      </ul>
    </details>
  )
}
