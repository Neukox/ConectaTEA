import { Crown } from 'lucide-react'
import { useState } from 'react'
import { Seletor } from '~/shared/ui'
import { useAviso } from '~/shared/ui/useAviso'
import { useConta } from '../../application/useConta'
import { nomeDoRegistro, PROFISSOES } from '../../domain/conta'
import { Campo, campoBase, CampoDeEmail } from './CampoDoPerfil'
import { MolduraDoPerfil } from './MolduraDoPerfil'

export function PerfilProfissional() {
  const avisar = useAviso()
  const { conta, salvar, trocarFoto } = useConta()
  const [profissao, setProfissao] = useState(conta.profissao)
  const profissoes = [...new Set([conta.profissao, ...PROFISSOES])]
  return (
    <MolduraDoPerfil
      titulo='Perfil profissional'
      nome={conta.nome}
      foto={conta.foto}
      detalhe={conta.profissao || 'Profissão não informada'}
      selo='Perfil profissional'
      insignia={Crown}
      aoTrocarFoto={(foto) =>
        trocarFoto(foto, () => avisar('Foto atualizada.'))
      }
      aoSalvar={(valor, aoConcluir) =>
        salvar(
          {
            nome: valor('nome'),
            profissao,
            registro: valor('registro'),
            telefone: valor('telefone'),
          },
          () => {
            avisar('Perfil atualizado.')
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
              readOnly={!editando}
              name='nome'
              required
              maxLength={150}
              defaultValue={conta.nome}
              autoComplete='name'
              className={campoBase}
            />
          </Campo>
          <Campo
            id='perfil-profissao'
            rotulo='Profissão'
          >
            <Seletor
              id='perfil-profissao'
              rotulo='Profissão'
              disabled={!editando}
              value={profissao}
              onChange={(e) => setProfissao(e.target.value)}
              className='h-39 w-full'
              selectClassName='fs-14.75 rd-10 !border-[#d5dff3] pl-14 disabled:cursor-default'
            >
              {profissoes.map((p) => (
                <option
                  key={p}
                  value={p}
                >
                  {p || 'Não informada'}
                </option>
              ))}
            </Seletor>
          </Campo>
          <Campo
            id='perfil-registro'
            rotulo={nomeDoRegistro(profissao)}
          >
            <input
              id='perfil-registro'
              name='registro'
              maxLength={80}
              readOnly={!editando}
              defaultValue={conta.registro}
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
              maxLength={20}
              readOnly={!editando}
              defaultValue={conta.telefone}
              autoComplete='tel'
              className={campoBase}
            />
          </Campo>
          <CampoDeEmail
            rotulo='E-mail profissional'
            email={conta.email}
          />
        </>
      )}
    </MolduraDoPerfil>
  )
}
