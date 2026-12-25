import { ArrowLeft, ArrowRight, Lock, Mail, UserRoundPlus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import frase from '~/assets/art/login-frase.webp'
import arte from '~/assets/art/login.webp'
import fundo from '~/assets/bg/login.webp'
import { CapiInterativo } from '~/shared/capi/CapiInterativo'
import { painelDe, rotas } from '~/shared/config/rotas'
import { LinkPular } from '~/shared/layout/LinkPular'
import { Marca } from '~/shared/layout/Marca'
import { useTitulo } from '~/shared/lib/useTitulo'
import {
  Botao,
  BotaoLink,
  Linhas,
  Selo,
  type Icone,
  type Tom,
} from '~/shared/ui'
import { BarsSolidIcon, GroupIcon, HeartIcon } from '~/shared/ui/icones'
import { useAcesso } from '../../application/useAcesso'
import { erroDeEmail, semErros, type Erros } from '../../domain/validacao'
import { Campo } from '../componentes/Campo'

const beneficios: Array<{
  icone: Icone
  tom: Tom
  titulo: string[]
  texto: string[]
}> = [
  {
    icone: HeartIcon,
    tom: 'azul',
    titulo: ['Apoio', 'contínuo'],
    texto: ['Ferramentas que', 'caminham com você.'],
  },
  {
    icone: GroupIcon,
    tom: 'roxo',
    titulo: ['Orientação', 'especializada'],
    texto: ['Conteúdos e recursos', 'confiáveis.'],
  },
  {
    icone: BarsSolidIcon,
    tom: 'teal',
    titulo: ['Mais', 'evolução'],
    texto: ['Acompanhe cada', 'conquista de perto.'],
  },
  {
    icone: HeartIcon,
    tom: 'ambar',
    titulo: ['Uma rede', 'que acolhe'],
    texto: ['Famílias, profissionais', 'e muita troca.'],
  },
]

export function Login() {
  useTitulo('Entrar')
  const navegar = useNavigate()
  const { state } = useLocation() as { state: { voltarPara?: string } | null }
  const { entrar: acessar, ocupado } = useAcesso()
  const [erros, setErros] = useState<Erros>({})
  const [email, setEmail] = useState('')

  function entrar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const dados = new FormData(e.currentTarget)
    const novos: Erros = {
      email: erroDeEmail(String(dados.get('email'))),
      senha: dados.get('senha') ? undefined : 'Informe a sua senha.',
    }
    setErros(novos)
    if (!semErros(novos)) return
    acessar(
      { email: email.trim(), senha: String(dados.get('senha')) },
      (perfil) => {
        const painel = painelDe[perfil]
        const destino = state?.voltarPara
        navegar(destino?.startsWith(painel) ? destino : painel)
      },
    )
  }

  return (
    <div
      className='min-h-dvh overflow-x-clip bg-[#f1f8ff] bg-cover bg-top'
      style={{ backgroundImage: `url(${fundo})` }}
    >
      <LinkPular />
      <header className='relative z-10 bg-white/95'>
        <div className='mx-auto flex h-72 items-center justify-between px-16 lg:h-92 lg:w-1448 lg:pr-57 lg:pl-51'>
          <Link
            to={rotas.home}
            aria-label='ConectaTEA, página inicial'
            className='rd-12'
          >
            <Marca
              simboloClassName='size-46 lg:size-64'
              textoClassName='fs-25 lg:fs-39.5 ml-8 lg:mt-8 lg:ml-10'
            />
          </Link>
          <Link
            to={rotas.home}
            className='fs-16 lg:fs-17.75 group text-primary-strong flex min-h-44 items-center gap-12 rounded-md hover:underline'
          >
            <ArrowLeft
              aria-hidden='true'
              className='size-18 transition-transform group-hover:-translate-x-3'
            />
            Voltar para o site
          </Link>
        </div>
      </header>

      <main
        id='conteudo'
        tabIndex={-1}
        className='relative mx-auto px-16 pt-20 pb-40 outline-none lg:h-994 lg:w-1448 lg:p-0'
      >
        <img
          src={arte}
          alt='Uma profissional, uma criança e o Capi, a capivara do ConectaTEA, olham juntos para um notebook com o painel Meu progresso.'
          className='esmaecer-direita animate-surgir hidden lg:absolute lg:top-0 lg:left-690 lg:block lg:w-758'
        />
        <section
          aria-labelledby='titulo-login'
          className='rd-28 animate-surgir shadow-lift mx-auto max-w-640 bg-white/95 px-20 pt-16 pb-26 sm:px-40 lg:absolute lg:top-36 lg:left-40 lg:h-918 lg:w-639 lg:max-w-none lg:px-61 lg:pt-60'
        >
          <p className='hidden justify-center lg:-ml-1 lg:flex'>
            <Marca
              simboloClassName='size-64'
              textoClassName='fs-41 ml-10 mt-7'
            />
          </p>
          <CapiInterativo
            rotulo='Acenar para o Capi'
            className='mx-auto w-150 lg:hidden'
          />
          <h1
            id='titulo-login'
            className='fs-32 sm:fs-52.5 mt-8 leading-[1.2] font-extrabold tracking-[-0.035em] lg:mt-12 lg:whitespace-nowrap'
          >
            Bem-vindo(a) <span className='text-[#00a79d]'>de</span>{' '}
            <span className='text-[#9a45f5]'>volta!</span>
          </h1>
          <p className='fs-18 lg:fs-21 mt-11 leading-[1.45] max-lg:hidden lg:leading-30.25'>
            <Linhas>
              {[
                'Entre na sua conta para continuar acompanhando',
                'o desenvolvimento, acessar conteúdos e aproveitar',
                'todas as ferramentas do ConectaTEA.',
              ]}
            </Linhas>
          </p>

          <form
            onSubmit={entrar}
            noValidate
            className='mt-16 lg:mt-34'
          >
            <Campo
              id='email'
              name='email'
              type='email'
              rotulo='E-mail'
              icone={Mail}
              autoComplete='email'
              placeholder='seu@email.com'
              erro={erros.email}
              certo={!erroDeEmail(email)}
              onInput={(e) => setEmail(e.currentTarget.value)}
              rotuloClassName='fs-18.75 mb-9 leading-26'
              inputClassName='fs-18.5 rd-13 h-59 pl-72'
            />
            <Campo
              id='senha'
              name='senha'
              type='password'
              rotulo='Senha'
              icone={Lock}
              autoComplete='current-password'
              placeholder='Digite sua senha'
              erro={erros.senha}
              className='mt-22'
              rotuloClassName='fs-18.75 mb-9 leading-26'
              inputClassName='fs-18.5 rd-13 h-59 pl-72'
            />
            <div className='mt-20 flex flex-wrap items-center justify-between gap-x-16'>
              <label className='fs-17.75 text-ink flex min-h-44 items-center gap-16'>
                <input
                  type='checkbox'
                  defaultChecked
                  className='accent-primary size-27'
                />
                Lembrar de mim
              </label>
              <Link
                to={rotas.recuperar}
                className='fs-17.75 text-primary hover:text-primary-strong flex min-h-44 items-center underline underline-offset-3'
              >
                Esqueci minha senha
              </Link>
            </div>
            <Botao
              type='submit'
              disabled={ocupado}
              className='group fs-21.5 rd-17 mt-26 h-64 w-full gap-15'
            >
              Entrar
              <ArrowRight
                aria-hidden='true'
                className='size-26 transition-transform group-hover:translate-x-4'
              />
            </Botao>
          </form>
          <p className='fs-17 mt-20 flex items-center gap-18 whitespace-nowrap before:h-1 before:flex-1 before:bg-[#ccd4ec] after:h-1 after:flex-1 after:bg-[#ccd4ec] lg:mt-31'>
            Ainda não tem uma conta?
          </p>
          <BotaoLink
            to={rotas.registro}
            variante='contorno'
            className='fs-19 rd-17 !border-primary mt-14 h-58 w-full gap-17 !border-2 lg:mt-22 lg:h-63'
          >
            <UserRoundPlus
              aria-hidden='true'
              className='size-31'
            />
            Criar minha conta
          </BotaoLink>
        </section>

        <section
          aria-label='Por que usar o ConectaTEA'
          className='rd-40 atraso-2 animate-surgir hidden bg-white/75 lg:absolute lg:top-676 lg:left-697 lg:mt-0 lg:block lg:h-198 lg:w-723 lg:max-w-none lg:p-0 lg:pt-10'
        >
          <ul className='grid grid-cols-2 gap-20 lg:ml-10 lg:grid-cols-[175fr_155fr_177fr_190fr] lg:gap-0'>
            {beneficios.map((b) => (
              <li
                key={b.titulo[0]}
                className='text-center'
              >
                <Selo
                  icone={b.icone}
                  tom={b.tom}
                  className='size-65'
                  iconeClassName='size-40'
                />
                <h2 className='fs-17 mt-8 leading-20.75'>
                  <Linhas>{b.titulo}</Linhas>
                </h2>
                <p className='fs-15 mt-9 leading-20.5'>
                  <Linhas>{b.texto}</Linhas>
                </p>
              </li>
            ))}
          </ul>
        </section>
        <img
          src={frase}
          alt='O desenvolvimento é uma jornada coletiva'
          className='hidden w-290 lg:absolute lg:top-870 lg:left-1132 lg:mt-0 lg:block'
        />
      </main>
    </div>
  )
}
