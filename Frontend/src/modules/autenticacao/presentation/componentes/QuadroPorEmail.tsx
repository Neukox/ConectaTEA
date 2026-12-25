import {
  ArrowLeft,
  Info,
  Mail,
  ShieldCheck,
  UserRoundCheck,
} from 'lucide-react'
import type { ReactNode } from 'react'
import arte from '~/assets/art/recuperar.webp'
import fundo from '~/assets/bg/recuperar.webp'
import { rotas } from '~/shared/config/rotas'
import { LinkPular } from '~/shared/layout/LinkPular'
import { SiteFooterCompacto } from '~/shared/layout/SiteFooter'
import { SiteHeader } from '~/shared/layout/SiteHeader'
import { BotaoLink, Linhas, Selo, type Icone, type Tom } from '~/shared/ui'

const garantias: Array<{
  icone: Icone
  tom: Tom
  titulo: string
  texto: string[]
}> = [
  {
    icone: ShieldCheck,
    tom: 'azul',
    titulo: 'Seus dados protegidos',
    texto: [
      'Utilizamos processos seguros para garantir',
      'a privacidade das suas informações.',
    ],
  },
  {
    icone: Mail,
    tom: 'roxo',
    titulo: 'Instruções por e-mail',
    texto: ['Você receberá um link seguro para criar uma', 'nova senha.'],
  },
  {
    icone: UserRoundCheck,
    tom: 'teal',
    titulo: 'Continua com a gente',
    texto: [
      'Em poucos minutos, você estará de volta',
      'para continuar essa jornada.',
    ],
  },
]

/** Quadro das telas de acesso que passam por um link enviado por e-mail. */
export function QuadroPorEmail({
  titulo,
  explicacao,
  recado,
  children,
}: {
  /** A segunda parte aparece em destaque. */
  titulo: [string, string]
  explicacao: string[]
  /** Fala do Capi no balão. */
  recado: string[]
  children: ReactNode
}) {
  return (
    <div
      className='flex min-h-dvh flex-col overflow-x-clip bg-[#f1f8ff] bg-cover bg-top'
      style={{ backgroundImage: `url(${fundo})` }}
    >
      <LinkPular />
      <SiteHeader
        quadro='recuperar'
        larguraClassName='lg:w-1448'
      />
      <main
        id='conteudo'
        tabIndex={-1}
        className='mx-auto w-full flex-1 px-16 py-24 outline-none lg:w-1448 lg:px-105 lg:pt-70 lg:pb-62'
      >
        <div className='rd-40 animate-surgir shadow-lift overflow-hidden bg-white/95 lg:flex lg:h-751 lg:w-1224'>
          <section
            aria-labelledby='titulo-acesso'
            className='px-20 pt-24 pb-32 sm:px-48 lg:w-611 lg:pt-38 lg:pr-50 lg:pl-63'
          >
            <BotaoLink
              to={rotas.login}
              variante='suave'
              className='fs-17.75 rd-13 group h-44 gap-12 !bg-[#eaf3ff] pr-22 pl-17 !font-medium'
            >
              <ArrowLeft
                aria-hidden='true'
                className='size-20 transition-transform group-hover:-translate-x-3'
              />
              Voltar para o login
            </BotaoLink>
            <h1
              id='titulo-acesso'
              className='fs-38 lg:fs-57 mt-28 leading-[1.2] font-extrabold tracking-[-0.035em] whitespace-nowrap lg:mt-45'
            >
              {titulo[0]}{' '}
              <span className='texto-degrade bg-[linear-gradient(90deg,#0b50f0,#0b74ff)]'>
                {titulo[1]}
              </span>
            </h1>
            <p className='fs-18 lg:fs-21.75 mt-14 leading-[1.4] lg:leading-29.25'>
              <Linhas>{explicacao}</Linhas>
            </p>
            {children}
            <p className='fs-18 mt-30 flex items-center gap-16 leading-24 lg:mt-43 lg:pl-3'>
              <Info
                aria-hidden='true'
                className='text-primary size-29 shrink-0'
              />
              <span>
                <Linhas>
                  {[
                    'Não se preocupe, seus dados estão protegidos',
                    'e usados apenas para este processo.',
                  ]}
                </Linhas>
              </span>
            </p>
          </section>

          <div className='relative lg:w-613'>
            <div className='relative'>
              <img
                src={arte}
                alt='Capi sorri segurando um envelope com um coração. No balão: Estamos aqui com você!'
                className='w-full max-w-none lg:w-626'
              />
              <p className='fs-18.75 absolute top-138 left-329 hidden w-272 text-center leading-27.25 text-[#262c88] lg:block'>
                <Linhas>{recado}</Linhas>
              </p>
            </div>
            <section
              aria-label='Como protegemos você'
              className='rd-36 bg-[#f3fbfe] px-20 py-28 sm:px-48 lg:absolute lg:inset-x-0 lg:top-392 lg:bottom-0 lg:px-57 lg:pt-28'
            >
              <ul className='grid gap-24'>
                {garantias.map((g) => (
                  <li
                    key={g.titulo}
                    className='flex items-start gap-20 lg:gap-35'
                  >
                    <Selo
                      icone={g.icone}
                      tom={g.tom}
                      className='size-64 lg:size-82'
                      iconeClassName='size-[56%]'
                    />
                    <div className='lg:mt-5'>
                      <h2 className='fs-19.5 leading-27'>{g.titulo}</h2>
                      <p className='fs-18 leading-24.25'>
                        <Linhas>{g.texto}</Linhas>
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
      <SiteFooterCompacto />
    </div>
  )
}
