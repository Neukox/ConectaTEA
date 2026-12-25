import {
  ArrowRight,
  Circle,
  CircleCheck,
  Heart,
  Lock,
  Mail,
  UserRound,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import capi from '~/assets/art/registro-capi.webp'
import arte from '~/assets/art/registro.webp'
import fundo from '~/assets/bg/registro.webp'
import { useTreino } from '~/modules/treinamento'
import { painelDe, rotas } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import { LinkPular } from '~/shared/layout/LinkPular'
import { SiteHeader } from '~/shared/layout/SiteHeader'
import { cx } from '~/shared/lib/cx'
import { useTitulo } from '~/shared/lib/useTitulo'
import { Botao, Linhas, Selo, type Icone, type Tom } from '~/shared/ui'
import { BarsSolidIcon, GroupIcon, HeartIcon } from '~/shared/ui/icones'
import { useAviso } from '~/shared/ui/useAviso'
import { useAcesso } from '../../application/useAcesso'
import {
  erroDeEmail,
  erroDeSenhaNova,
  regrasDeSenha,
  semErros,
  type Erros,
} from '../../domain/validacao'
import { AceiteDosTermos } from '../componentes/AceiteDosTermos'
import { Campo } from '../componentes/Campo'
import { EscolhaDePerfil } from '../componentes/EscolhaDePerfil'

const beneficios: Array<{
  icone: Icone
  tom: Tom
  titulo: string
  texto: string[]
}> = [
  {
    icone: Heart,
    tom: 'azul',
    titulo: 'Mais apoio para as famílias',
    texto: [
      'Informação segura, orientações práticas',
      'e uma rede que acolhe em cada etapa.',
    ],
  },
  {
    icone: GroupIcon,
    tom: 'roxo',
    titulo: 'Ferramentas para profissionais',
    texto: [
      'Acompanhe o progresso, organize sua rotina',
      'e amplie o impacto do seu trabalho.',
    ],
  },
  {
    icone: BarsSolidIcon,
    tom: 'teal',
    titulo: 'Juntos por mais possibilidades',
    texto: ['Tecnologia, conhecimento e empatia', 'caminhando lado a lado.'],
  },
]

export function Registro() {
  useTitulo('Criar conta')
  const navegar = useNavigate()
  const avisar = useAviso()
  const { receberContaNova } = useTreino()
  const { criarConta } = useAcesso()
  const [erros, setErros] = useState<Erros>({})
  const [valores, setValores] = useState({
    nome: '',
    email: '',
    senha: '',
    confirmacao: '',
  })
  const digitar = (e: FormEvent<HTMLInputElement>) => {
    const { name, value } = e.currentTarget
    setValores((v) => ({ ...v, [name]: value }))
  }

  function criar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const dados = new FormData(e.currentTarget)
    const texto = (campo: string) => String(dados.get(campo) ?? '')
    const novos: Erros = {
      nome:
        texto('nome').trim().length > 2
          ? undefined
          : 'Informe o seu nome completo.',
      email: erroDeEmail(texto('email')),
      senha: erroDeSenhaNova(texto('senha')),
      confirmacao:
        texto('confirmacao') && texto('confirmacao') === texto('senha')
          ? undefined
          : 'As senhas precisam ser iguais.',
      'perfil-profissional': texto('perfil')
        ? undefined
        : 'Escolha o seu perfil.',
      termos: dados.get('termos')
        ? undefined
        : 'Aceite os termos para continuar.',
    }
    setErros(novos)
    if (!semErros(novos)) return
    criarConta(
      {
        nome: texto('nome').trim(),
        email: texto('email').trim(),
        senha: texto('senha'),
        perfil: texto('perfil') as Perfil,
      },
      (perfil) => {
        receberContaNova(perfil)
        avisar('Conta criada nesta demonstração. Boas-vindas ao ConectaTEA!')
        navegar(painelDe[perfil])
      },
    )
  }

  const campo = {
    rotuloClassName: 'fs-16.75 mb-4 leading-22',
    inputClassName: 'fs-16.5 rd-11 h-53 pl-57',
    iconeClassName: 'size-26 left-16',
  }

  return (
    <div
      className='min-h-dvh overflow-x-clip bg-[#f1f8ff] bg-cover bg-top'
      style={{ backgroundImage: `url(${fundo})` }}
    >
      <LinkPular />
      <SiteHeader
        quadro='registro'
        blog
        larguraClassName='lg:w-1448'
      />
      <main
        id='conteudo'
        tabIndex={-1}
        className='relative mx-auto px-16 pt-20 pb-40 outline-none lg:min-h-1012 lg:w-1448 lg:p-0'
      >
        <img
          src={arte}
          alt='Uma profissional, uma mãe, uma criança e o Capi brincam com blocos coloridos. Ao lado, a frase: Cuidado que conecta pessoas.'
          className='esmaecer-direita animate-surgir hidden lg:absolute lg:top-22 lg:left-822 lg:block lg:w-626'
        />
        <section
          aria-labelledby='titulo-registro'
          className='rd-28 animate-surgir shadow-lift relative z-1 mx-auto max-w-700 bg-white/95 px-20 pt-22 pb-26 sm:px-42 lg:absolute lg:top-30 lg:left-42 lg:min-h-961 lg:w-778 lg:max-w-none lg:pr-40 lg:pl-43'
        >
          <p className='fs-15.75 text-primary-strong inline-flex h-39 items-center gap-12 rounded-full bg-[#edf4ff] px-19'>
            <HeartIcon className='text-primary size-20' />
            Juntos por mais possibilidades
          </p>
          <h1
            id='titulo-registro'
            className='fs-36 lg:fs-52 mt-11 leading-[1.09] font-extrabold tracking-[-0.03em] lg:leading-56'
          >
            <span className='texto-degrade bg-[linear-gradient(90deg,#040480_30%,#0637e8_75%,#0a1db0)]'>
              Crie sua conta no
            </span>
            <br />
            <span className='lg:fs-59.5'>
              Conecta<span className='text-[#07b5a9]'>TEA</span>
            </span>
          </h1>
          <p className='fs-18 lg:fs-23 mt-9 leading-[1.4] lg:leading-31'>
            <Linhas>
              {[
                'Faça parte de uma comunidade que conecta cuidado,',
                'conhecimento e pessoas para transformar vidas.',
              ]}
            </Linhas>
          </p>

          <form
            onSubmit={criar}
            noValidate
            className='mt-22'
          >
            <Campo
              id='nome'
              name='nome'
              rotulo='Nome completo'
              icone={UserRound}
              autoComplete='name'
              placeholder='Seu nome completo'
              erro={erros.nome}
              certo={valores.nome.trim().length > 2}
              onInput={digitar}
              {...campo}
            />
            <Campo
              id='email'
              name='email'
              type='email'
              rotulo='E-mail'
              icone={Mail}
              autoComplete='email'
              placeholder='seuemail@exemplo.com'
              erro={erros.email}
              certo={!erroDeEmail(valores.email)}
              onInput={digitar}
              className='mt-17'
              {...campo}
            />
            <div className='mt-18 grid gap-x-22 gap-y-16 sm:grid-cols-2'>
              <Campo
                id='senha'
                name='senha'
                type='password'
                rotulo='Senha'
                icone={Lock}
                autoComplete='new-password'
                placeholder='Crie uma senha'
                erro={erros.senha}
                onInput={digitar}
                {...campo}
              />
              <Campo
                id='confirmacao'
                name='confirmacao'
                type='password'
                rotulo='Confirmar senha'
                icone={Lock}
                autoComplete='new-password'
                placeholder='Repita sua senha'
                erro={erros.confirmacao}
                onInput={digitar}
                {...campo}
              />
            </div>
            {valores.senha && (
              <ul className='fs-15 animate-surgir mt-8 flex flex-wrap gap-x-18 gap-y-4'>
                {regrasDeSenha(valores.senha, valores.confirmacao).map(
                  ([regra, ok]) => (
                    <li
                      key={regra}
                      className={cx(
                        'flex items-center gap-6 transition-colors duration-300',
                        ok ? 'text-teal-strong font-medium' : 'text-body',
                      )}
                    >
                      {ok ? (
                        <CircleCheck
                          aria-hidden='true'
                          className='animate-confirmar size-18'
                        />
                      ) : (
                        <Circle
                          aria-hidden='true'
                          className='size-18'
                        />
                      )}
                      {regra}
                      <span className='sr-only'>
                        {ok ? ' (pronto)' : ' (falta)'}
                      </span>
                    </li>
                  ),
                )}
              </ul>
            )}
            <EscolhaDePerfil erros={erros} />
            <AceiteDosTermos
              erros={erros}
              avisar={avisar}
            />
            <Botao
              type='submit'
              className='group fs-20 rd-15 mt-14 h-57 w-full gap-14 !bg-[linear-gradient(100deg,#0064ff_50%,#0a74f5)] !font-medium'
            >
              Criar conta
              <ArrowRight
                aria-hidden='true'
                className='size-26 transition-transform group-hover:translate-x-4'
              />
            </Botao>
          </form>
          <p className='fs-16.25 mt-10 flex items-center gap-16 before:h-1 before:flex-1 before:bg-[#ccd4ec] after:h-1 after:flex-1 after:bg-[#ccd4ec]'>
            ou
          </p>
          <p className='fs-17.25 text-center leading-44'>
            Já tem uma conta?{' '}
            <Link
              to={rotas.login}
              className='text-primary rounded-md font-bold hover:underline'
            >
              Entrar agora
            </Link>
          </p>
        </section>

        <section
          aria-label='O que você encontra aqui'
          className='rd-36 atraso-2 animate-surgir hidden bg-white/70 p-20 lg:absolute lg:top-508 lg:left-848 lg:mt-0 lg:block lg:h-347 lg:w-542 lg:max-w-none lg:pt-21 lg:pl-31'
        >
          <ul className='grid gap-21'>
            {beneficios.map((b) => (
              <li
                key={b.titulo}
                className='flex items-center gap-20 lg:gap-32'
              >
                <Selo
                  icone={b.icone}
                  tom={b.tom}
                  className='size-64 lg:size-84'
                  iconeClassName='size-[56%]'
                />
                <div className='lg:-mt-1'>
                  <h2 className='fs-19.5 leading-26'>{b.titulo}</h2>
                  <p className='fs-16.25 mt-3 leading-22'>
                    <Linhas>{b.texto}</Linhas>
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <img
          src={capi}
          alt='Capi diz: Você não está nessa jornada sozinho!'
          className='esmaecer-direita hidden lg:absolute lg:top-782 lg:left-1000 lg:mt-0 lg:block lg:w-448 lg:max-w-none'
        />
      </main>
    </div>
  )
}
