import { Heart } from 'lucide-react'
import { useAviso } from '~/shared/ui/useAviso'
import { useContaDaFamilia } from '../../application/useContaDaFamilia'
import { Campo, campoBase, CampoDeEmail } from './CampoDoPerfil'
import { MolduraDoPerfil } from './MolduraDoPerfil'

export function PerfilDaFamilia() {
  const avisar = useAviso()
  const { conta, salvar, trocarFoto } = useContaDaFamilia()
  return (
    <MolduraDoPerfil
      titulo='Seus dados'
      nome={conta.nome}
      foto={conta.foto}
      detalhe='Responsável'
      selo='Família'
      insignia={Heart}
      aoTrocarFoto={(foto) =>
        trocarFoto(foto, () => avisar('Foto atualizada.'))
      }
      aoSalvar={(valor, aoConcluir) =>
        salvar(
          {
            nome: valor('nome'),
            telefone: valor('telefone'),
            endereco: valor('endereco'),
          },
          () => {
            avisar('Dados atualizados.')
            aoConcluir()
          },
        )
      }
    >
      {(editando) => (
        <>
          <Campo
            id='perfil-nome'
            rotulo='Nome completo'
          >
            <input
              id='perfil-nome'
              name='nome'
              readOnly={!editando}
              required
              maxLength={150}
              defaultValue={conta.nome}
              autoComplete='name'
              className={campoBase}
            />
          </Campo>
          <Campo
            id='perfil-telefone'
            rotulo='Telefone'
          >
            <input
              id='perfil-telefone'
              name='telefone'
              type='tel'
              readOnly={!editando}
              maxLength={20}
              defaultValue={conta.telefone}
              autoComplete='tel'
              className={campoBase}
            />
          </Campo>
          <Campo
            id='perfil-endereco'
            rotulo='Endereço'
            className='sm:col-span-2'
          >
            <input
              id='perfil-endereco'
              name='endereco'
              readOnly={!editando}
              maxLength={255}
              defaultValue={conta.endereco}
              autoComplete='street-address'
              className={campoBase}
            />
          </Campo>
          <CampoDeEmail
            rotulo='E-mail'
            email={conta.email}
          />
        </>
      )}
    </MolduraDoPerfil>
  )
}
