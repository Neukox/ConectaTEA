import { UserPlus } from 'lucide-react'
import { useState } from 'react'
import { Botao } from '~/shared/ui'
import { Confirmar } from '~/shared/ui/Confirmar'
import { useAviso } from '~/shared/ui/useAviso'
import { useMudarConexoes } from '../../application/useProfissionais'
import type { Conexao } from '../../domain/profissional'

const acao = 'fs-15.5 rd-12 h-44 gap-8 px-16'

/** O que dá para fazer com um profissional, conforme a conexão que já existe. */
export function AcoesDaConexao({
  profissional,
  conexao,
}: {
  profissional: Conexao['profissional']
  conexao?: Conexao
}) {
  const { pedir, responder, desfazer, ocupado } = useMudarConexoes()
  const avisar = useAviso()
  const [desfazendo, setDesfazendo] = useState(false)
  const { nome } = profissional

  if (!conexao)
    return (
      <Botao
        variante='suave'
        disabled={ocupado}
        aria-label={`Conectar com ${nome}`}
        className={acao}
        onClick={() =>
          pedir(profissional.id, () => avisar(`Pedido enviado para ${nome}.`))
        }
      >
        <UserPlus
          aria-hidden='true'
          className='size-18'
        />
        Conectar
      </Botao>
    )

  if (conexao.situacao === 'recebida')
    return (
      <>
        <Botao
          variante='neutro'
          disabled={ocupado}
          aria-label={`Recusar ${nome}`}
          className={acao}
          onClick={() =>
            responder({ id: conexao.id, aceitar: false }, () =>
              avisar('Pedido recusado.'),
            )
          }
        >
          Recusar
        </Botao>
        <Botao
          disabled={ocupado}
          aria-label={`Aceitar ${nome}`}
          className={acao}
          onClick={() =>
            responder({ id: conexao.id, aceitar: true }, () =>
              avisar(`Você e ${nome} agora estão conectados.`),
            )
          }
        >
          Aceitar
        </Botao>
      </>
    )

  const enviada = conexao.situacao === 'enviada'
  return (
    <>
      <Botao
        variante='neutro'
        disabled={ocupado}
        aria-label={`${enviada ? 'Cancelar pedido para' : 'Desfazer conexão com'} ${nome}`}
        className={acao}
        onClick={() =>
          enviada
            ? desfazer(conexao.id, () => avisar('Pedido cancelado.'))
            : setDesfazendo(true)
        }
      >
        {enviada ? 'Cancelar pedido' : 'Desfazer'}
      </Botao>
      {desfazendo && (
        <Confirmar
          pergunta={`Desfazer a conexão com ${nome}?`}
          detalhe='As crianças que vocês acompanham não mudam.'
          sim='Desfazer'
          ocupado={ocupado}
          aoConfirmar={() =>
            desfazer(conexao.id, () => avisar('Conexão desfeita.'))
          }
          aoVoltar={() => setDesfazendo(false)}
        />
      )}
    </>
  )
}
