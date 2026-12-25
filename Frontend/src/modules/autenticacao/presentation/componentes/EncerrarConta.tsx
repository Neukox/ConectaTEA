import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useSimulacao } from '~/shared/application/simulacao'
import { rotas } from '~/shared/config/rotas'
import { Botao } from '~/shared/ui'
import { AcaoDelicada } from '~/shared/ui/Confirmar'
import { Entrada, Formulario } from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useEncerrarConta } from '../../application/useAcesso'

/** Escrever a palavra evita encerrar a conta com um toque sem querer. */
const PALAVRA = 'ENCERRAR'

export function EncerrarConta({ className }: { className?: string }) {
  const [aberto, setAberto] = useState(false)
  return (
    <div className={className}>
      <AcaoDelicada aoTocar={() => setAberto(true)}>
        Encerrar minha conta
      </AcaoDelicada>
      {aberto && <ConfirmarEncerramento aoFechar={() => setAberto(false)} />}
    </div>
  )
}

function ConfirmarEncerramento({ aoFechar }: { aoFechar: () => void }) {
  const { encerrar, ocupado } = useEncerrarConta()
  const [palavra, setPalavra] = useState('')
  const avisar = useAviso()
  const navegar = useNavigate()
  const simulacao = useSimulacao()
  const confirmou = palavra.trim().toUpperCase() === PALAVRA

  function concluir() {
    if (simulacao.ativa) return simulacao.sair(rotas.home)
    void navegar(rotas.home, { replace: true })
    avisar('Sua conta foi encerrada.')
  }

  return (
    <Painel
      titulo='Encerrar sua conta?'
      subtitulo='Esta ação não tem volta pelo aplicativo.'
      aoFechar={aoFechar}
      largura='sm:max-w-500'
      rodape={
        <div className='flex gap-10'>
          <Botao
            variante='neutro'
            className='fs-17 rd-15 h-54 flex-1'
            onClick={aoFechar}
          >
            Voltar
          </Botao>
          <Botao
            type='submit'
            form='encerrar-conta'
            variante='perigo'
            disabled={ocupado || !confirmou}
            className='fs-17 rd-15 h-54 flex-1'
          >
            Encerrar conta
          </Botao>
        </div>
      }
    >
      <ul className='fs-15.5 grid list-disc gap-6 pl-18 leading-22'>
        <li>Você não consegue mais entrar com este e-mail.</li>
        <li>Você sai do círculo de todas as crianças.</li>
        <li>O que já foi compartilhado continua com quem cuida delas.</li>
        <li>
          Se só você cuida da gestão de uma criança, passe essa gestão para
          outra pessoa antes.
        </li>
      </ul>
      <div className='mt-12'>
        <Formulario
          id='encerrar-conta'
          aoEnviar={() => confirmou && encerrar(undefined, concluir)}
        >
          <Entrada
            rotulo={`Digite ${PALAVRA} para confirmar`}
            value={palavra}
            onChange={(e) => setPalavra(e.target.value)}
            autoComplete='off'
            autoCapitalize='characters'
            spellCheck={false}
          />
        </Formulario>
      </div>
    </Painel>
  )
}
