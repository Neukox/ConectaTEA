import { useCriancas } from '~/modules/criancas'
import { portaDoRelogio, usePorta } from '~/shared/application/portas'
import { destacar } from '~/shared/lib/destaque'
import { Entrada, Escolha, Formulario, Salvar } from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useAgendarSessao } from '../../application/useSessoes'
import type { TipoSessao } from '../../domain/sessao'
import { nomeDoTipo, tipos } from './estilos'

export function NovaSessao({ aoFechar }: { aoFechar: () => void }) {
  const criancas = useCriancas()
  const agendar = useAgendarSessao()
  const hoje = usePorta(portaDoRelogio).hoje()
  const avisar = useAviso()
  return (
    <Painel
      titulo='Nova sessão'
      subtitulo='Três escolhas e a sessão entra na agenda.'
      aoFechar={aoFechar}
      rodape={<Salvar form='nova-sessao'>Agendar sessão</Salvar>}
    >
      <Formulario
        id='nova-sessao'
        aoEnviar={(d) => {
          const crianca = criancas.find((c) => c.id === d.crianca)
          if (!crianca) return
          agendar(
            {
              crianca,
              data: d.data!,
              hora: d.hora!,
              tipo: d.tipo as TipoSessao,
              online: d.onde === 'online',
            },
            (sessao) => {
              destacar(`sessao-${sessao.id}`)
              avisar(`Sessão de ${crianca.nome} agendada.`)
              aoFechar()
            },
          )
        }}
      >
        <Escolha
          rotulo='Criança'
          name='crianca'
        >
          {criancas.map((c) => (
            <option
              key={c.id}
              value={c.id}
            >
              {c.nome}
            </option>
          ))}
        </Escolha>
        <div className='grid grid-cols-2 gap-12'>
          <Entrada
            rotulo='Dia'
            type='date'
            name='data'
            required
            defaultValue={hoje}
            min={hoje}
          />
          <Entrada
            rotulo='Horário'
            type='time'
            name='hora'
            required
            defaultValue='17:00'
          />
        </div>
        <Escolha
          rotulo='Tipo'
          name='tipo'
        >
          {(Object.keys(tipos) as TipoSessao[]).map((tipo) => (
            <option
              key={tipo}
              value={tipo}
            >
              {nomeDoTipo(tipo)}
            </option>
          ))}
        </Escolha>
        <Escolha
          rotulo='Onde'
          name='onde'
        >
          <option value='presencial'>Presencial</option>
          <option value='online'>Online</option>
        </Escolha>
      </Formulario>
    </Painel>
  )
}
