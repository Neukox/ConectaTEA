import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { Botao } from '~/shared/ui'
import { Entrada, Escolha, Formulario, Salvar } from '~/shared/ui/formulario'
import { useMudarCirculo } from '../../application/useVinculos'
import type { ConviteCriado } from '../../domain/circulo'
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

export function ConvidarPessoa({
  crianca,
  papeis,
}: {
  crianca: string
  papeis: PapelNoCirculo[]
}) {
  const { convidar, ocupado } = useMudarCirculo(crianca)
  const [criado, setCriado] = useState<
    (ConviteCriado & { email: string }) | null
  >(null)
  const soGestor = papeis[0] === 'gestor'

  if (criado) return <CodigoDoConvite convite={criado} />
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
          convidar(convite, (novo) =>
            setCriado({ ...novo, email: convite.email }),
          )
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
