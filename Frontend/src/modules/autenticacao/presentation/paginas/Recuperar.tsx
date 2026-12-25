import {
  ArrowLeft,
  ArrowRight,
  Info,
  Mail,
  MailCheck,
  ShieldCheck,
  UserRoundCheck,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import arte from '~/assets/art/recuperar.webp'
import fundo from '~/assets/bg/recuperar.webp'
import { rotas } from '~/shared/config/rotas'
import { LinkPular } from '~/shared/layout/LinkPular'
import { SiteFooterCompacto } from '~/shared/layout/SiteFooter'
import { SiteHeader } from '~/shared/layout/SiteHeader'
import { useTitulo } from '~/shared/lib/useTitulo'
import {
  Botao,
  BotaoLink,
  Linhas,
  Selo,
  type Icone,
  type Tom,
} from '~/shared/ui'
import { useAcesso } from '../../application/useAcesso'
import { erroDeEmail, semErros, type Erros } from '../../domain/validacao'
import { Campo } from '../componentes/Campo'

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

export function Recuperar() {
  useTitulo('Recuperar senha')
  const { pedirNovaSenha } = useAcesso()
  const [erros, setErros] = useState<Erros>({})
  const [enviadoPara, setEnviadoPara] = useState('')

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const email = String(new FormData(e.currentTarget).get('email')).trim()
    const novos = { email: erroDeEmail(email) }
    setErros(novos)
    if (semErros(novos)) pedirNovaSenha(email, () => setEnviadoPara(email))
  }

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
            aria-labelledby='titulo-recuperar'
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
              id='titulo-recuperar'
              className='fs-38 lg:fs-57 mt-28 leading-[1.2] font-extrabold tracking-[-0.035em] whitespace-nowrap lg:mt-45'
            >
              Recuperar{' '}
              <span className='texto-degrade bg-[linear-gradient(90deg,#0b50f0,#0b74ff)]'>
                senha
              </span>
            </h1>
            <p className='fs-18 lg:fs-21.75 mt-14 leading-[1.4] lg:leading-29.25'>
              <Linhas>
                {[
                  'Sem problemas! Informe o e-mail da sua conta',
                  'que enviaremos as instruções para você redefinir',
                  'sua senha de forma segura.',
                ]}
              </Linhas>
            </p>
            {enviadoPara ? (
              <div
                role='status'
                className='rd-18 animate-surgir mt-44 border border-[#b9ead9] bg-[#effcf7] p-24'
              >
                <p className='fs-19 text-navy flex items-center gap-14 font-bold'>
                  <MailCheck
                    aria-hidden='true'
                    className='text-teal-strong size-30'
                  />
                  Confira a sua caixa de entrada
                </p>
                <p className='fs-17 mt-10 leading-25 break-words'>
                  Se houver uma conta com{' '}
                  <strong className='text-ink'>{enviadoPara}</strong>, as
                  instruções chegam em alguns minutos. Nesta demonstração nenhum
                  e-mail é enviado.
                </p>
                <button
                  type='button'
                  onClick={() => setEnviadoPara('')}
                  className='fs-17 text-primary mt-6 min-h-44 rounded-md font-semibold hover:underline'
                >
                  Usar outro e-mail
                </button>
              </div>
            ) : (
              <form
                onSubmit={enviar}
                noValidate
                className='mt-34 lg:mt-49'
              >
                <Campo
                  id='email'
                  name='email'
                  type='email'
                  rotulo='E-mail'
                  icone={Mail}
                  autoComplete='email'
                  placeholder='Digite o e-mail da sua conta'
                  erro={erros.email}
                  rotuloClassName='fs-20.75 mb-12 leading-28'
                  inputClassName='fs-19.75 rd-17 h-66 pl-75 !border-[#b9cdf3]'
                  iconeClassName='size-34 left-21'
                />
                <Botao
                  type='submit'
                  className='group fs-24 rd-19 mt-35 h-75 w-full gap-19 !font-medium'
                >
                  Enviar instruções
                  <ArrowRight
                    aria-hidden='true'
                    className='size-28 transition-transform group-hover:translate-x-4'
                  />
                </Botao>
              </form>
            )}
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
                <Linhas>
                  {[
                    'O Capi já está preparando',
                    'suas instruções para você',
                    'acessar sua conta novamente',
                    'de forma segura e tranquila.',
                  ]}
                </Linhas>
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
