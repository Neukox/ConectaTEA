import { Search } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { useEspera } from '~/shared/lib/useEspera'
import { useTitulo } from '~/shared/lib/useTitulo'
import { Seletor } from '~/shared/ui'
import { CampoBusca } from '~/shared/ui/CampoBusca'
import { useAreas, useConexoes } from '../../application/useProfissionais'
import type { Conexao } from '../../domain/profissional'
import { CartaoDeProfissional } from '../componentes/CartaoDeProfissional'
import { ListaDoDiretorio } from '../componentes/ListaDoDiretorio'

const subtitulo = 'fs-20 mt-22 mb-10 leading-26 lg:pl-5'

function Conexoes({
  titulo,
  conexoes,
}: {
  titulo: string
  conexoes: Conexao[]
}) {
  if (!conexoes.length) return null
  return (
    <section aria-label={titulo}>
      <h2 className={subtitulo}>{titulo}</h2>
      <ul className='grid gap-12 lg:grid-cols-2'>
        {conexoes.map((c) => (
          <li key={c.id}>
            <CartaoDeProfissional
              profissional={c.profissional}
              conexao={c}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

export function RedeDeProfissionais() {
  useTitulo('Rede de profissionais')
  const areas = useAreas()
  const conexoes = useConexoes()
  const [parametros] = useSearchParams()
  const [texto, setTexto] = useState(parametros.get('busca') ?? '')
  const [area, setArea] = useState('')
  const procurado = useEspera(texto.trim())
  return (
    <AppShell
      perfil='profissional'
      capi={
        <CapiDoMenu
          perfil='profissional'
          linhas={['Conheça colegas', 'e aproxime quem', 'cuida junto.']}
        />
      }
    >
      <div className='lg:pr-31 lg:pl-23'>
        <CabecalhoPagina
          titulo='Rede de profissionais'
          subtitulo='A conexão aproxima vocês, mas não dá acesso às crianças de ninguém.'
          className='lg:h-117 lg:pl-5'
        />
        <Conexoes
          titulo='Pedidos para você'
          conexoes={conexoes.filter((c) => c.situacao === 'recebida')}
        />
        <Conexoes
          titulo='Suas conexões'
          conexoes={conexoes.filter((c) => c.situacao === 'aceita')}
        />
        <section aria-label='Todos os profissionais'>
          <h2 className={subtitulo}>Todos os profissionais</h2>
          <div className='mb-12 grid gap-10 sm:grid-cols-[1fr_18rem]'>
            <CampoBusca
              rotulo='Buscar profissional'
              placeholder='Nome ou profissão'
              icone={Search}
              valor={texto}
              aoMudar={setTexto}
              className='h-50'
              inputClassName='fs-16 rd-13 pr-14 pl-46'
            />
            <Seletor
              rotulo='Área de atuação'
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className='h-50'
              selectClassName='fs-16 rd-13 pl-16'
            >
              <option value=''>Todas as áreas</option>
              {areas.map(({ id, nome }) => (
                <option
                  key={id}
                  value={id}
                >
                  {nome}
                </option>
              ))}
            </Seletor>
          </div>
          <ListaDoDiretorio
            // Outro filtro começa de novo da primeira página.
            key={`${procurado}|${area}`}
            filtro={{ texto: procurado, area }}
            conexoes={conexoes}
          />
        </section>
      </div>
    </AppShell>
  )
}
