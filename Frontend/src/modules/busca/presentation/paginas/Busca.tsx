import { Search } from 'lucide-react'
import { useSearchParams } from 'react-router'
import type { Perfil } from '~/shared/domain/perfil'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { useEspera } from '~/shared/lib/useEspera'
import { useTitulo } from '~/shared/lib/useTitulo'
import { Cartao, EstadoVazio } from '~/shared/ui'
import { CampoBusca } from '~/shared/ui/CampoBusca'
import { useBusca } from '../../application/useBusca'
import { agrupar, MINIMO_PARA_BUSCAR } from '../../domain/achado'
import { GrupoDeAchados } from '../componentes/GrupoDeAchados'

const linhas = ['Escreva um nome', 'ou uma palavra que', 'eu ajudo a achar.']

function Resultados({ texto, perfil }: { texto: string; perfil: Perfil }) {
  const { dado, falha } = useBusca(texto, perfil)
  const grupos = agrupar(dado ?? [])
  if (grupos.length)
    return grupos.map(({ tipo, itens }) => (
      <GrupoDeAchados
        key={tipo}
        tipo={tipo}
        itens={itens}
        perfil={perfil}
      />
    ))

  let aviso = 'Buscando…'
  if (texto.length < MINIMO_PARA_BUSCAR)
    aviso = 'Escreva pelo menos duas letras para buscar.'
  else if (falha)
    aviso = 'Não deu para buscar agora. Confira a conexão e tente de novo.'
  else if (dado) aviso = `Nada encontrado para “${texto}”.`
  return (
    <Cartao
      role='status'
      className='mt-16'
    >
      <EstadoVazio>{aviso}</EstadoVazio>
    </Cartao>
  )
}

function Busca({ perfil }: { perfil: Perfil }) {
  useTitulo('Busca')
  const [parametros, setParametros] = useSearchParams()
  const digitado = parametros.get('q') ?? ''
  const texto = useEspera(digitado.trim())
  return (
    <AppShell
      perfil={perfil}
      capi={
        perfil === 'profissional' ? (
          <CapiDoMenu
            perfil='profissional'
            linhas={linhas}
          />
        ) : (
          <CapiDoMenu
            perfil='responsavel'
            linhas={linhas}
          />
        )
      }
    >
      <div className='lg:pr-31 lg:pl-23'>
        <CabecalhoPagina
          titulo='Busca'
          subtitulo={
            texto
              ? `Resultados para “${texto}”.`
              : 'Procure por nome, título ou palavra.'
          }
          className='lg:h-117 lg:pl-5'
        />
        {/* Em telas grandes, o campo do topo da página faz este papel. */}
        <CampoBusca
          rotulo='O que você procura?'
          placeholder='Nome, título ou palavra'
          icone={Search}
          valor={digitado}
          aoMudar={(q) => setParametros(q ? { q } : {}, { replace: true })}
          className='h-52 lg:hidden'
          inputClassName='fs-16 rd-13 pr-14 pl-46'
        />
        <Resultados
          texto={texto}
          perfil={perfil}
        />
      </div>
    </AppShell>
  )
}

export const BuscaDaEquipe = () => <Busca perfil='profissional' />
export const BuscaDaFamilia = () => <Busca perfil='responsavel' />
