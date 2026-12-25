import { portaDoRelogio, usePorta } from '~/shared/application/portas'
import { paraIso } from '~/shared/lib/datas'
import { destacar } from '~/shared/lib/destaque'
import { Entrada, Formulario, Salvar } from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useReagendarSessao } from '../../application/useSessoes'
import type { Sessao } from '../../domain/sessao'

export function Reagendar({
  sessao,
  aoFechar,
}: {
  sessao: Sessao
  aoFechar: () => void
}) {
  const reagendar = useReagendarSessao()
  const hoje = usePorta(portaDoRelogio).hoje()
  const avisar = useAviso()
  return (
    <Painel
      titulo='Reagendar'
      subtitulo={`${sessao.crianca}, marcada para ${sessao.data} às ${sessao.hora}.`}
      aoFechar={aoFechar}
      largura='sm:max-w-460'
      rodape={<Salvar form='reagendar'>Salvar novo horário</Salvar>}
    >
      <Formulario
        id='reagendar'
        aoEnviar={(d) => {
          reagendar({ id: sessao.id, data: d.data!, hora: d.hora! }, () => {
            destacar(`sessao-${sessao.id}`)
            avisar(`Sessão de ${sessao.crianca} reagendada.`)
            aoFechar()
          })
        }}
      >
        <div className='grid grid-cols-2 gap-12'>
          <Entrada
            rotulo='Dia'
            type='date'
            name='data'
            required
            min={hoje}
            defaultValue={paraIso(sessao.data)}
          />
          <Entrada
            rotulo='Horário'
            type='time'
            name='hora'
            required
            defaultValue={sessao.hora}
          />
        </div>
      </Formulario>
    </Painel>
  )
}
