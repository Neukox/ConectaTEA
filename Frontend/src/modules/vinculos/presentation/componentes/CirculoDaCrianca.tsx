import { ArrowLeft, UserPlus } from 'lucide-react'
import { useState } from 'react'
import type { Perfil } from '~/shared/domain/perfil'
import { Botao } from '~/shared/ui'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useCirculo, useMudarCirculo } from '../../application/useVinculos'
import { papeisParaConvidar } from '../../domain/circulo'
import { ConvidarPessoa } from './ConvidarPessoa'
import { nomeDoPapel } from './papeis'
import { PessoaDoCirculo } from './PessoaDoCirculo'

const acao = 'fs-15 rd-12 h-44 px-15'
const subtitulo = 'fs-17.5 mt-18 mb-8 leading-23'

const comPapel = (papel: string, detalhe: string) =>
  detalhe ? `${detalhe} • ${papel}` : papel

/** O que ainda precisa de uma segunda resposta antes de acontecer. */
interface Confirmacao {
  pergunta: string
  sim: string
  fazer: () => void
}

/** Quem acompanha a criança: pessoas, pedidos de entrada e convites enviados. */
export function CirculoDaCrianca({
  crianca,
  perfil,
  comecarConvidando = false,
  aoFechar,
  aoSair,
}: {
  crianca: { id: string; nome: string }
  perfil: Perfil
  comecarConvidando?: boolean
  aoFechar: () => void
  /** Depois de sair, a ficha deixa de abrir para a pessoa. */
  aoSair: () => void
}) {
  const circulo = useCirculo(crianca.id, perfil)
  const mudar = useMudarCirculo(crianca.id)
  const avisar = useAviso()
  const papeis = papeisParaConvidar(circulo, perfil)
  const [convidando, setConvidando] = useState(comecarConvidando)
  const [confirmacao, setConfirmacao] = useState<Confirmacao | null>(null)

  if (confirmacao)
    return (
      <Painel
        titulo={confirmacao.pergunta}
        aoFechar={() => setConfirmacao(null)}
        largura='sm:max-w-460'
      >
        <div className='flex gap-10 pt-6'>
          <Botao
            variante='neutro'
            className='fs-17 rd-15 h-54 flex-1'
            onClick={() => setConfirmacao(null)}
          >
            Voltar
          </Botao>
          <Botao
            variante='perigo'
            disabled={mudar.ocupado}
            className='fs-17 rd-15 h-54 flex-1'
            onClick={confirmacao.fazer}
          >
            {confirmacao.sim}
          </Botao>
        </div>
      </Painel>
    )

  if (convidando && papeis.length)
    return (
      <Painel
        titulo='Convidar para o círculo'
        subtitulo={`A pessoa passa a acompanhar ${crianca.nome}.`}
        aoFechar={aoFechar}
      >
        <ConvidarPessoa
          crianca={crianca.id}
          papeis={papeis}
        />
        <Botao
          variante='suave'
          className='fs-16 rd-13 mt-14 h-48 w-full gap-10'
          onClick={() => setConvidando(false)}
        >
          <ArrowLeft
            aria-hidden='true'
            className='size-18'
          />
          Ver quem está no círculo
        </Botao>
      </Painel>
    )

  const concluir = (texto: string) => () => {
    setConfirmacao(null)
    avisar(texto)
  }
  return (
    <Painel
      titulo='Círculo de cuidado'
      subtitulo={`Pessoas que acompanham ${crianca.nome}.`}
      aoFechar={aoFechar}
      rodape={
        papeis.length > 0 && (
          <Botao
            className='fs-17 rd-15 h-54 w-full gap-12'
            onClick={() => setConvidando(true)}
          >
            <UserPlus
              aria-hidden='true'
              className='size-20'
            />
            Convidar pessoa
          </Botao>
        )
      }
    >
      {circulo.pedidos.length > 0 && (
        <section aria-labelledby='pedidos-do-circulo'>
          <h3
            id='pedidos-do-circulo'
            className={subtitulo}
          >
            Pedidos para entrar
          </h3>
          <ul className='grid gap-8'>
            {circulo.pedidos.map(({ id, papel, detalhe, ...pessoa }) => {
              const responder = (aprovar: boolean) =>
                mudar.responderPedido(
                  { pedido: id, aprovar },
                  concluir(
                    aprovar
                      ? `${pessoa.nome} entrou no círculo.`
                      : 'Pedido recusado.',
                  ),
                )
              return (
                <PessoaDoCirculo
                  key={id}
                  {...pessoa}
                  detalhe={comPapel(nomeDoPapel[papel], detalhe)}
                >
                  <Botao
                    variante='neutro'
                    disabled={mudar.ocupado}
                    aria-label={`Recusar ${pessoa.nome}`}
                    className={acao}
                    onClick={() => responder(false)}
                  >
                    Recusar
                  </Botao>
                  <Botao
                    disabled={mudar.ocupado}
                    aria-label={`Aprovar ${pessoa.nome}`}
                    className={acao}
                    onClick={() => responder(true)}
                  >
                    Aprovar
                  </Botao>
                </PessoaDoCirculo>
              )
            })}
          </ul>
        </section>
      )}

      <ul className='mt-6 grid gap-8'>
        {circulo.membros.map((m) => (
          <PessoaDoCirculo
            key={m.id}
            nome={m.nome}
            foto={m.foto}
            detalhe={comPapel(nomeDoPapel[m.papel], m.detalhe)}
          >
            {(m.podeRemover || m.podeReceberGestao) && (
              <>
                {m.podeReceberGestao && (
                  <Botao
                    variante='suave'
                    aria-label={`Passar a gestão para ${m.nome}`}
                    className={acao}
                    onClick={() =>
                      setConfirmacao({
                        pergunta: `${m.nome} passa a decidir quem entra no círculo e a cuidar do cadastro. Continuar?`,
                        sim: 'Passar a gestão',
                        fazer: () =>
                          mudar.passarGestao(
                            m.id,
                            concluir(
                              `${m.nome} agora é responsável principal.`,
                            ),
                          ),
                      })
                    }
                  >
                    Passar gestão
                  </Botao>
                )}
                {m.podeRemover && (
                  <Botao
                    variante='neutro'
                    aria-label={`Remover ${m.nome}`}
                    className={acao}
                    onClick={() =>
                      setConfirmacao({
                        pergunta: `${m.nome} deixa de ver as informações da criança. Remover?`,
                        sim: 'Remover',
                        fazer: () =>
                          mudar.remover(
                            m.id,
                            concluir(`${m.nome} saiu do círculo.`),
                          ),
                      })
                    }
                  >
                    Remover
                  </Botao>
                )}
              </>
            )}
          </PessoaDoCirculo>
        ))}
      </ul>

      {circulo.convites.length > 0 && (
        <section aria-labelledby='convites-do-circulo'>
          <h3
            id='convites-do-circulo'
            className={subtitulo}
          >
            Convites sem resposta
          </h3>
          <ul className='grid gap-8'>
            {circulo.convites.map(({ id, papel, email, ate }) => (
              <li
                key={id}
                className='rd-16 border-line flex items-center gap-12 border border-dashed p-12'
              >
                <p className='fs-15.5 min-w-0 flex-1 leading-21 break-words'>
                  <strong className='text-navy block font-semibold'>
                    {email || 'Por código'}
                  </strong>
                  {nomeDoPapel[papel]}, vale até {ate}
                </p>
                <Botao
                  variante='neutro'
                  disabled={mudar.ocupado}
                  className={acao}
                  onClick={() =>
                    mudar.cancelarConvite(id, concluir('Convite cancelado.'))
                  }
                >
                  Cancelar
                </Botao>
              </li>
            ))}
          </ul>
        </section>
      )}

      {circulo.podeSair && (
        <button
          type='button'
          className='fs-15.5 text-rose mx-auto mt-16 block min-h-44 rounded-md font-medium underline underline-offset-3'
          onClick={() =>
            setConfirmacao({
              pergunta: `Você deixa de ver as informações de ${crianca.nome}. Sair do círculo?`,
              sim: 'Sair do círculo',
              fazer: () =>
                mudar.sair(undefined, () => {
                  avisar('Você saiu do círculo.')
                  aoSair()
                }),
            })
          }
        >
          Sair do círculo
        </button>
      )}
    </Painel>
  )
}
