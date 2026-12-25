import { Lock } from 'lucide-react'
import { useState } from 'react'
import { AlterarSenha } from '~/modules/autenticacao'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiResponsavel } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina, TituloCartao } from '~/shared/layout/Pagina'
import { useTitulo } from '~/shared/lib/useTitulo'
import { Botao, Cartao, Selo } from '~/shared/ui'
import { ConfortoDeUso } from '~/shared/ui/ConfortoDeUso'

export function ConfiguracoesResponsavel() {
  useTitulo('Configurações')
  const [trocandoSenha, setTrocandoSenha] = useState(false)
  return (
    <AppShell
      perfil='responsavel'
      capi={
        <CapiResponsavel
          linhas={['Aqui você escolhe', 'como quer usar', 'o ConectaTEA.']}
        />
      }
    >
      <div className='grid gap-14 lg:pr-20 lg:pl-18'>
        <CabecalhoPagina
          titulo='Configurações'
          subtitulo='Cuide da sua senha e deixe o ConectaTEA do seu jeito.'
          className='lg:h-105 lg:pl-18'
        />
        <Cartao className='animate-surgir px-18 py-12'>
          <TituloCartao
            className='gap-17'
            tituloClassName='fs-19.25'
            selo={
              <Selo
                quadrado
                tom='azul'
                icone={Lock}
                className='size-42 lg:w-48'
              />
            }
            titulo='Senha'
            acao={
              <Botao
                variante='suave'
                className='fs-15.5 rd-12 h-44 px-18'
                onClick={() => setTrocandoSenha(true)}
              >
                Alterar senha
              </Botao>
            }
          />
        </Cartao>
        <ConfortoDeUso className='shadow-card bg-white!' />
      </div>
      {trocandoSenha && (
        <AlterarSenha aoFechar={() => setTrocandoSenha(false)} />
      )}
    </AppShell>
  )
}
