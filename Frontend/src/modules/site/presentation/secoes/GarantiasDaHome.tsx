import { Lock, Shield } from 'lucide-react'
import arteSeguranca from '~/assets/art/home-seg.webp'
import { cx } from '~/shared/lib/cx'
import { Linhas, Selo, type Icone } from '~/shared/ui'
import { DocIcon, GroupIcon } from '~/shared/ui/icones'
import { Faixa } from '../componentes/Faixa'

const garantias: Array<{ icone: Icone; titulo: string; texto: string[] }> = [
  {
    icone: Shield,
    titulo: 'Dados protegidos',
    texto: ['Conformidade com a', 'Lei Geral de Proteção', 'de Dados (LGPD).'],
  },
  {
    icone: Lock,
    titulo: 'Acesso seguro',
    texto: ['Autenticação em duas', 'etapas e controle de', 'permissões.'],
  },
  {
    icone: GroupIcon,
    titulo: 'Trabalho colaborativo',
    texto: [
      'Informações compartilhadas',
      'apenas com profissionais',
      'e responsáveis autorizados.',
    ],
  },
  {
    icone: DocIcon,
    titulo: 'Ambiente confiável',
    texto: [
      'Infraestrutura segura',
      'e monitorada, com foco',
      'na privacidade.',
    ],
  },
]

/** Segurança e privacidade. */
export function GarantiasDaHome() {
  return (
    <Faixa
      id='seguranca'
      titulo='Segurança e confiança em todas as conexões'
      texto='Seus dados e informações são protegidos com os mais altos padrões de segurança.'
      className='lg:h-257'
    >
      <img
        src={arteSeguranca}
        alt='Capi segura um escudo e diz: Aqui, a segurança da sua família é prioridade!'
        className='mx-auto mt-12 w-full max-w-300 lg:absolute lg:top-10 lg:right-0 lg:mt-0 lg:w-366 lg:max-w-366'
      />
      <ul className='mt-14 grid gap-14 sm:grid-cols-2 lg:mt-26 lg:flex lg:gap-0'>
        {garantias.map((g, i) => (
          <li
            key={g.titulo}
            className={cx(
              'flex items-center gap-12 lg:h-104 lg:items-start lg:gap-22',
              i > 0 && 'lg:border-l lg:border-[#e3ecfa] lg:pl-14',
              ['lg:w-283', 'lg:w-303', 'lg:w-321', ''][i],
            )}
          >
            <Selo
              icone={g.icone}
              tom='gelo'
              className='size-50 lg:size-78 lg:bg-[#f1f7ff]'
              iconeClassName='size-[64%]'
            />
            <div className='lg:mt-3'>
              <h3 className='fs-17 lg:fs-18.25 leading-22 lg:leading-29 lg:tracking-[-0.03em] lg:whitespace-nowrap'>
                {g.titulo}
              </h3>
              <p className='fs-15.5 lg:fs-17 leading-20 lg:leading-22.5 lg:tracking-[-0.025em]'>
                <Linhas>{g.texto}</Linhas>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Faixa>
  )
}
