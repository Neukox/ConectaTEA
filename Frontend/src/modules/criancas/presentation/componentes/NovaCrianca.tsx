import { destacar } from '~/shared/lib/destaque'
import { Entrada, Escolha, Formulario, Salvar } from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useCadastrarCrianca } from '../../application/useCriancas'
import { AREAS_DE_APOIO } from '../../domain/crianca'

export function NovaCrianca({ aoFechar }: { aoFechar: () => void }) {
  const cadastrar = useCadastrarCrianca()
  const avisar = useAviso()
  return (
    <Painel
      titulo='Nova criança'
      subtitulo='Comece com o básico. O restante pode ser preenchido depois.'
      aoFechar={aoFechar}
      rodape={<Salvar form='nova-crianca'>Cadastrar criança</Salvar>}
    >
      <Formulario
        id='nova-crianca'
        aoEnviar={(d) => {
          cadastrar(
            { nome: d.nome!.trim(), anos: Number(d.anos), area: d.area! },
            ({ nome }) => {
              destacar(`crianca-${nome}`)
              avisar(`${nome} entrou na sua lista.`)
              aoFechar()
            },
          )
        }}
      >
        <Entrada
          rotulo='Nome'
          name='nome'
          required
          maxLength={60}
          autoComplete='off'
        />
        <Entrada
          rotulo='Idade, em anos'
          name='anos'
          type='number'
          inputMode='numeric'
          min={0}
          max={17}
          required
        />
        <Escolha
          rotulo='Principal área de apoio'
          name='area'
        >
          {AREAS_DE_APOIO.map((area) => (
            <option key={area}>{area}</option>
          ))}
        </Escolha>
      </Formulario>
    </Painel>
  )
}
