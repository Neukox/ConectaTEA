import { Link } from 'react-router'
import { portaDoRelogio, usePorta } from '~/shared/application/portas'
import { rotas } from '~/shared/config/rotas'
import { destacar } from '~/shared/lib/destaque'
import { Entrada, Escolha, Formulario, Salvar } from '~/shared/ui/formulario'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useCadastrarCrianca } from '../../application/useCriancas'
import { AREAS_DE_APOIO, nascimentoMaisAntigo } from '../../domain/crianca'

export function NovaCrianca({ aoFechar }: { aoFechar: () => void }) {
  const cadastrar = useCadastrarCrianca()
  const avisar = useAviso()
  const hoje = usePorta(portaDoRelogio).hoje()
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
          const nome = d.nome!.trim()
          cadastrar(
            { nome, nascimento: d.nascimento!, area: d.area! },
            ({ id }) => {
              destacar(`crianca-${id}`)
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
          rotulo='Data de nascimento'
          name='nascimento'
          type='date'
          min={nascimentoMaisAntigo(hoje)}
          max={hoje}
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
        <p className='fs-15.5 leading-22'>
          A criança já está no ConectaTEA?{' '}
          <Link
            to={rotas.prof.vincular}
            className='text-primary font-semibold underline underline-offset-3'
          >
            Entrar com o código do convite
          </Link>
        </p>
      </Formulario>
    </Painel>
  )
}
