import { MailCheck, MailWarning, UserRound, UsersRound } from 'lucide-react'
import { useState } from 'react'
import { useLinksPorEmail } from '~/modules/autenticacao'
import { useCriancaEmFoco } from '~/modules/foco'
import { rotas } from '~/shared/config/rotas'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Botao, BotaoLink, Cartao, Selo } from '~/shared/ui'
import { useContaDaFamilia } from '../../application/useContaDaFamilia'

/** Sem o e-mail confirmado, a pessoa não consegue usar um convite. */
function SituacaoDoEmail() {
  const { email, emailConfirmado } = useContaDaFamilia().conta
  const { pedirConfirmacaoDeEmail, ocupado } = useLinksPorEmail()
  const [enviou, setEnviou] = useState(false)
  const Icone = emailConfirmado ? MailCheck : MailWarning
  return (
    <div
      className={cx(
        'rd-13 mt-10 px-16 py-13',
        emailConfirmado ? 'bg-[#e9f9f5]' : 'bg-[#fff7e6]',
      )}
    >
      <div className='flex items-center gap-14'>
        <Icone
          aria-hidden='true'
          className={cx(
            'size-28 shrink-0',
            emailConfirmado ? 'text-teal-strong' : 'text-[#b56a00]',
          )}
        />
        <div
          role='status'
          className='min-w-0 flex-1'
        >
          <p className='fs-14.75 text-navy leading-20 font-semibold'>
            {emailConfirmado ? 'E-mail confirmado' : 'E-mail não confirmado'}
          </p>
          <p className='fs-13.5 leading-18'>
            {emailConfirmado
              ? 'Você já pode usar convites.'
              : enviou
                ? 'Pedimos um novo link. Abra a mensagem, confirme e recarregue esta página.'
                : 'Confirme para poder usar um convite.'}
          </p>
        </div>
      </div>
      {!emailConfirmado && (
        <Botao
          variante='contorno'
          className='fs-14.25 rd-11 mt-10 h-40 w-full'
          disabled={ocupado}
          onClick={() => pedirConfirmacaoDeEmail(email, () => setEnviou(true))}
        >
          Enviar novo link
        </Botao>
      )}
    </div>
  )
}

export function ContaDaFamilia({ className }: { className?: string }) {
  const { criancas } = useCriancaEmFoco()
  return (
    <Cartao
      className={cx(
        'atraso-1 animate-surgir px-18 pt-15 pb-14 lg:min-h-325',
        className,
      )}
    >
      <TituloCartao
        className='gap-17'
        tituloClassName='fs-19.25'
        selo={
          <Selo
            quadrado
            tom='roxo'
            icone={UserRound}
            className='size-48'
          />
        }
        titulo='Conta'
      />
      <SituacaoDoEmail />
      <div className='fs-14.75 mt-12 flex min-h-47 items-center gap-14 px-9'>
        <UsersRound
          aria-hidden='true'
          className='size-23 shrink-0 text-[#454f9a]'
        />
        <span className='flex-1'>Crianças vinculadas</span>
        <span className='text-[#37418f]'>{criancas.length}</span>
      </div>
      <BotaoLink
        to={criancas.length ? rotas.resp.criancas : rotas.resp.vincular}
        variante='suave'
        className='fs-14.5 rd-11 mt-6 h-42 w-full'
      >
        {criancas.length ? 'Ver minhas crianças' : 'Vincular uma criança'}
      </BotaoLink>
    </Cartao>
  )
}
