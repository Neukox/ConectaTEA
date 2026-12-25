import { ArrowRight, Lock, Shield } from 'lucide-react'
import fundo from '~/assets/bg/seguranca.webp'
import { Capi } from '~/shared/capi/Capi'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { BotaoLink, Linhas, Selo, type Icone, type Tom } from '~/shared/ui'
import { DocIcon, GroupIcon } from '~/shared/ui/icones'
import { Quadro } from './Quadro'

const garantias: Array<{
  icone: Icone
  tom: Tom
  titulo: string
  texto: string[]
}> = [
  {
    icone: Shield,
    tom: 'azul',
    titulo: 'Dados protegidos',
    texto: [
      'Conformidade com a',
      'Lei Geral de Proteção',
      'de Dados (LGPD),',
      'garantindo a privacidade',
      'das suas informações.',
    ],
  },
  {
    icone: Lock,
    tom: 'teal',
    titulo: 'Acesso seguro',
    texto: [
      'Autenticação em duas',
      'etapas e controle de',
      'permissões para um',
      'ambiente sempre seguro.',
    ],
  },
  {
    icone: GroupIcon,
    tom: 'roxo',
    titulo: 'Trabalho colaborativo',
    texto: [
      'Informações compartilhadas',
      'apenas com profissionais',
      'autorizados, de forma segura',
      'e com o seu consentimento.',
    ],
  },
  {
    icone: DocIcon,
    tom: 'ambar',
    titulo: 'Ambiente confiável',
    texto: [
      'Infraestrutura segura',
      'e monitorada, com foco',
      'na privacidade, integridade',
      'dos dados e bem-estar',
      'das famílias.',
    ],
  },
]

export function Seguranca() {
  return (
    <Quadro
      id='seguranca'
      fundo={fundo}
      className='lg:px-0 lg:pt-72'
    >
      <h2
        id='seguranca-titulo'
        className='fs-34 lg:fs-51.5 leading-[1.12] font-extrabold tracking-[-0.022em] lg:pl-71 lg:leading-62 lg:whitespace-nowrap'
      >
        Segurança e confiança em{' '}
        <span className='texto-degrade bg-[linear-gradient(90deg,#0a62ff,#0a74f5)]'>
          todas as
        </span>{' '}
        <span className='texto-degrade bg-[linear-gradient(90deg,#7d33f0,#a33df5)]'>
          conexões
        </span>
      </h2>
      <p className='fs-18.5 lg:fs-31.75 mt-10 leading-[1.35] lg:mt-6 lg:pl-72 lg:leading-37'>
        <Linhas>
          {[
            'Seus dados e informações são protegidos com os mais altos padrões de segurança,',
            'para que você possa focar no que realmente importa: o desenvolvimento da sua criança.',
          ]}
        </Linhas>
      </p>
      <ul
        tabIndex={0}
        aria-label='Garantias de segurança'
        className='faixa-movel mt-22 gap-14 lg:absolute lg:top-242 lg:left-66 lg:mt-0 lg:grid lg:w-1557 lg:grid-cols-[375fr_367fr_382fr_375fr] lg:gap-19 max-lg:[&>li]:w-270'
      >
        {garantias.map((g, i) => (
          <li
            key={g.titulo}
            className={cx(
              'cartao eleva rd-30 animate-surgir flex items-start gap-18 p-20 lg:h-237 lg:pr-0 lg:pl-15',
              ['lg:pl-22', 'atraso-1', 'atraso-2', 'atraso-3 lg:pl-12'][i],
            )}
          >
            <Selo
              icone={g.icone}
              tom={g.tom}
              className='size-72 lg:size-100'
              iconeClassName='size-[64%]'
            />
            <div className='lg:pt-17'>
              <h3 className='fs-20 lg:fs-24.5 leading-[1.3] tracking-[-0.03em] lg:whitespace-nowrap'>
                {g.titulo}
              </h3>
              <p className='fs-17.5 lg:fs-20.25 mt-6 leading-[1.35] lg:mt-13 lg:leading-26.25 lg:tracking-[-0.025em]'>
                <Linhas>{g.texto}</Linhas>
              </p>
            </div>
          </li>
        ))}
      </ul>
      <div className='rd-26 mt-36 bg-white/70 p-20 text-center lg:absolute lg:top-556 lg:left-673 lg:mt-0 lg:bg-transparent lg:p-0 lg:text-left'>
        <Capi
          gesto='festa'
          className='mx-auto mb-12 w-190 lg:hidden'
        />
        <h2 className='fs-30 lg:fs-53.5 leading-[1.1] font-extrabold tracking-[-0.022em] lg:leading-56 lg:whitespace-nowrap'>
          Vamos juntos construir
          <br />
          <span className='texto-degrade bg-[linear-gradient(90deg,#0a62ff,#0a7bf5_48%,#8a3df5_55%,#a33df5)]'>
            mais possibilidades?
          </span>
        </h2>
        <p className='fs-18.5 lg:fs-24.5 mt-12 leading-[1.35] lg:mt-10 lg:leading-30.5'>
          <Linhas>
            {[
              'Faça parte do ConectaTEA e descubra como a tecnologia',
              'pode aproximar pessoas, potencializar o desenvolvimento',
              'e transformar vidas.',
            ]}
          </Linhas>
        </p>
        <div className='mt-20 flex flex-wrap gap-14 lg:mt-22 lg:gap-29'>
          <BotaoLink
            to={rotas.registro}
            className='group fs-19 lg:fs-22 rd-20 h-60 w-full gap-25 !font-medium lg:h-71 lg:w-341'
          >
            Criar minha conta
            <ArrowRight
              aria-hidden='true'
              className='size-30 transition-transform group-hover:translate-x-4'
            />
          </BotaoLink>
          <BotaoLink
            to={`${rotas.homeAmpliada}#recursos`}
            variante='contorno'
            className='group fs-19 lg:fs-22 rd-20 h-60 w-full gap-22 !border-2 !border-[#3d8bff] !font-medium lg:h-71 lg:w-361'
          >
            Conheça a plataforma
            <ArrowRight
              aria-hidden='true'
              className='size-30 transition-transform group-hover:translate-x-4'
            />
          </BotaoLink>
        </div>
      </div>
    </Quadro>
  )
}
