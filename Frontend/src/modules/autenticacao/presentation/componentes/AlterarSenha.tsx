import { useState } from 'react'
import { Entrada, Formulario, Salvar } from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useTrocarSenha } from '../../application/useAcesso'
import { regrasDeSenha } from '../../domain/validacao'
import { RegrasDaSenha } from './RegrasDaSenha'

/** Troca a senha de quem já está na conta. */
export function AlterarSenha({ aoFechar }: { aoFechar: () => void }) {
  const trocar = useTrocarSenha()
  const avisar = useAviso()
  const [nova, setNova] = useState('')
  const [confirmacao, setConfirmacao] = useState('')
  const pronta = regrasDeSenha(nova, confirmacao).every(([, certa]) => certa)
  return (
    <Painel
      titulo='Alterar senha'
      subtitulo='Os outros aparelhos saem da conta por segurança.'
      aoFechar={aoFechar}
      largura='sm:max-w-460'
      rodape={<Salvar form='alterar-senha'>Salvar nova senha</Salvar>}
    >
      <Formulario
        id='alterar-senha'
        aoEnviar={(d) => {
          if (!pronta)
            return avisar('Confira as regras da senha nova antes de salvar.')
          trocar({ atual: d.atual!, nova }, () => {
            avisar('Senha alterada.')
            aoFechar()
          })
        }}
      >
        <Entrada
          rotulo='Senha atual'
          name='atual'
          type='password'
          autoComplete='current-password'
          required
          maxLength={72}
        />
        <Entrada
          rotulo='Nova senha'
          name='nova'
          type='password'
          autoComplete='new-password'
          required
          maxLength={72}
          value={nova}
          onChange={(e) => setNova(e.target.value)}
        />
        <Entrada
          rotulo='Confirmar nova senha'
          name='confirmacao'
          type='password'
          autoComplete='new-password'
          required
          maxLength={72}
          value={confirmacao}
          onChange={(e) => setConfirmacao(e.target.value)}
        />
        <RegrasDaSenha
          senha={nova}
          confirmacao={confirmacao}
        />
      </Formulario>
    </Painel>
  )
}
