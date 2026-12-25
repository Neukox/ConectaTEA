import { ArrowRight, Lock } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { useTitulo } from '~/shared/lib/useTitulo'
import { Botao, BotaoLink } from '~/shared/ui'
import { useLinksPorEmail } from '../../application/useAcesso'
import {
  erroDeConfirmacao,
  erroDeSenhaNova,
  semErros,
  type Erros,
} from '../../domain/validacao'
import { Campo } from '../componentes/Campo'
import { ConfirmacaoFeita } from '../componentes/ConfirmacaoFeita'
import { QuadroPorEmail } from '../componentes/QuadroPorEmail'
import { RegrasDaSenha } from '../componentes/RegrasDaSenha'

const estiloDoCampo = {
  type: 'password',
  icone: Lock,
  autoComplete: 'new-password',
  rotuloClassName: 'fs-18.75 mb-9 leading-26',
  inputClassName: 'fs-18.5 rd-15 h-60 pl-72 !border-[#b9cdf3]',
} as const

/** Aberta pelo link do e-mail de recuperação. */
export function NovaSenha() {
  useTitulo('Criar nova senha')
  const token = useSearchParams()[0].get('token')
  const [pronta, setPronta] = useState(false)

  return (
    <QuadroPorEmail
      titulo={['Criar nova', 'senha']}
      explicacao={
        token
          ? [
              'Escolha uma senha que você ainda não usa',
              'em outros lugares. Ela passa a valer na hora.',
            ]
          : [
              'Este link está incompleto. Abra de novo o link',
              'do e-mail ou peça outro, é rapidinho.',
            ]
      }
      recado={[
        'Falta só um passo',
        'para você voltar.',
        'Escolha a senha nova',
        'com calma.',
      ]}
    >
      {pronta ? (
        <ConfirmacaoFeita
          titulo='Senha nova criada'
          texto='Por segurança, a sua conta foi desconectada dos outros aparelhos.'
        />
      ) : (
        <>
          {token && (
            <Formulario
              token={token}
              aoConcluir={() => setPronta(true)}
            />
          )}
          <BotaoLink
            to={rotas.recuperar}
            variante='contorno'
            className='fs-18 rd-15 mt-16 h-56 w-full'
          >
            Pedir um novo link
          </BotaoLink>
        </>
      )}
    </QuadroPorEmail>
  )
}

function Formulario({
  token,
  aoConcluir,
}: {
  token: string
  aoConcluir: () => void
}) {
  const { definirNovaSenha, ocupado } = useLinksPorEmail()
  const [erros, setErros] = useState<Erros>({})
  const [senha, setSenha] = useState('')
  const [confirmacao, setConfirmacao] = useState('')

  function salvar(e: FormEvent) {
    e.preventDefault()
    const novos: Erros = {
      senha: erroDeSenhaNova(senha),
      confirmacao: erroDeConfirmacao(senha, confirmacao),
    }
    setErros(novos)
    if (semErros(novos)) definirNovaSenha({ token, senha }, aoConcluir)
  }

  return (
    <form
      onSubmit={salvar}
      noValidate
      className='mt-28 grid gap-16'
    >
      <Campo
        {...estiloDoCampo}
        id='senha'
        name='senha'
        rotulo='Nova senha'
        placeholder='Crie uma senha'
        erro={erros.senha}
        value={senha}
        onChange={(e) => setSenha(e.currentTarget.value)}
      />
      <Campo
        {...estiloDoCampo}
        id='confirmacao'
        name='confirmacao'
        rotulo='Confirmar nova senha'
        placeholder='Repita a senha'
        erro={erros.confirmacao}
        value={confirmacao}
        onChange={(e) => setConfirmacao(e.currentTarget.value)}
      />
      <RegrasDaSenha
        senha={senha}
        confirmacao={confirmacao}
      />
      <Botao
        type='submit'
        disabled={ocupado}
        className='group fs-21 rd-17 mt-6 h-64 w-full gap-16 !font-medium'
      >
        Salvar nova senha
        <ArrowRight
          aria-hidden='true'
          className='size-26 transition-transform group-hover:translate-x-4'
        />
      </Botao>
    </form>
  )
}
