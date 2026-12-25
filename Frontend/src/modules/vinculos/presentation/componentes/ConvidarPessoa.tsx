import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { Botao } from '~/shared/ui'
import { Entrada, Escolha, Formulario, Salvar } from '~/shared/ui/formulario'
import { useMudarCirculo } from '../../application/useVinculos'
import {
  convitePara,
  type ConviteCriado,
  type ConviteEnviado,
  type NovoConvite,
} from '../../domain/circulo'
import type { PapelNoCirculo } from '../../domain/convite'
import { nomeDoPapel } from './papeis'
import { QrDoConvite } from './QrDoConvite'

/** O código aparece uma única vez, pronto para copiar ou ditar. */
function CodigoDoConvite({
  convite: { codigo, ate, email },
}: {
  convite: ConviteCriado & { email: string }
}) {
  const [copiado, setCopiado] = useState(false)
  async function copiar() {
    try {
      await navigator.clipboard.writeText(codigo)
      setCopiado(true)
    } catch {
      // Sem permissão para copiar, o código continua na tela para a pessoa selecionar.
    }
  }
  return (
    <div
      role='status'
      className='rd-18 animate-surgir grid justify-items-center gap-10 bg-[#eef6ff] px-18 py-20 text-center'
    >
      <p className='fs-16.5'>Código do convite</p>
      <QrDoConvite codigo={codigo} />
      <p className='fs-29 text-navy font-extrabold tracking-wide select-all'>
        {codigo}
      </p>
      <Botao
        variante='contorno'
        className='fs-16 rd-13 h-46 gap-10 px-20'
        onClick={copiar}
      >
        {copiado ? <Check className='size-18' /> : <Copy className='size-18' />}
        {copiado ? 'Copiado' : 'Copiar código'}
      </Botao>
      <p className='fs-15.5 leading-22'>
        {email
          ? `O convite também vai por e-mail para ${email} e só vale para essa pessoa.`
          : 'Quem usar o código entra depois que o responsável principal aprovar.'}{' '}
        Guarde agora: ele não aparece de novo e vale até {ate}.
      </p>
    </div>
  )
}

/** O código antigo não pode ser mostrado de novo: a saída é trocar o convite. */
function JaConvidado({
  anterior,
  ocupado,
  aoTrocar,
  aoVoltar,
}: {
  anterior: ConviteEnviado
  ocupado: boolean
  aoTrocar: () => void
  aoVoltar: () => void
}) {
  return (
    <div className='rd-18 animate-surgir grid gap-14 bg-[#fff7e6] px-18 py-18'>
      <p
        role='status'
        className='fs-16 leading-23'
      >
        <strong className='text-navy block break-words'>
          {anterior.email} já tem um convite
        </strong>
        Ele vale até {anterior.ate}. Se a pessoa perdeu o código, crie outro: o
        antigo deixa de funcionar.
      </p>
      <div className='flex flex-wrap gap-10'>
        <Botao
          className='fs-16 rd-13 h-48 px-18'
          disabled={ocupado}
          onClick={aoTrocar}
        >
          Cancelar o antigo e criar outro
        </Botao>
        <Botao
          variante='contorno'
          className='fs-16 rd-13 h-48 px-18'
          disabled={ocupado}
          onClick={aoVoltar}
        >
          Voltar
        </Botao>
      </div>
    </div>
  )
}

export function ConvidarPessoa({
  crianca,
  papeis,
  convites,
}: {
  crianca: string
  papeis: PapelNoCirculo[]
  /** Convites sem resposta. */
  convites: ConviteEnviado[]
}) {
  const { convidar, cancelarConvite, ocupado } = useMudarCirculo(crianca)
  const [criado, setCriado] = useState<
    (ConviteCriado & { email: string }) | null
  >(null)
  const [repetido, setRepetido] = useState<{
    anterior: ConviteEnviado
    novo: NovoConvite
  } | null>(null)
  const criar = (convite: NovoConvite) =>
    convidar(convite, (novo) => setCriado({ ...novo, email: convite.email }))
  const soGestor = papeis[0] === 'gestor'

  if (criado) return <CodigoDoConvite convite={criado} />
  if (repetido)
    return (
      <JaConvidado
        anterior={repetido.anterior}
        ocupado={ocupado}
        aoVoltar={() => setRepetido(null)}
        aoTrocar={() =>
          cancelarConvite(repetido.anterior.id, () => {
            setRepetido(null)
            criar(repetido.novo)
          })
        }
      />
    )
  return (
    <>
      {soGestor && (
        <p className='rd-14 fs-15.5 bg-[#fff7e6] px-16 py-12 leading-22'>
          Comece pelo responsável principal. É essa pessoa quem aprova todas as
          outras que entram no círculo.
        </p>
      )}
      <Formulario
        id='convidar'
        aoEnviar={({ papel, email = '' }) => {
          if (ocupado) return
          const convite = {
            papel: papel as PapelNoCirculo,
            email: email.trim(),
          }
          const anterior = convite.email && convitePara(convites, convite.email)
          if (anterior) setRepetido({ anterior, novo: convite })
          else criar(convite)
        }}
      >
        <Escolha
          rotulo='Quem vai entrar?'
          name='papel'
        >
          {papeis.map((papel) => (
            <option
              key={papel}
              value={papel}
            >
              {nomeDoPapel[papel]}
            </option>
          ))}
        </Escolha>
        <Entrada
          rotulo={soGestor ? 'E-mail da pessoa' : 'E-mail da pessoa (opcional)'}
          name='email'
          type='email'
          autoComplete='off'
          required={soGestor}
        />
        <Salvar form='convidar'>Criar convite</Salvar>
      </Formulario>
    </>
  )
}
