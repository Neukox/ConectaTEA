import { ArrowLeft, Clock, UserRound } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { useFocar } from '~/modules/foco'
import { Folha, ResumoDoPassaporte, usePassaporte } from '~/modules/passaporte'
import { rotas } from '~/shared/config/rotas'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { chamar } from '~/shared/lib/chamar'
import { cx } from '~/shared/lib/cx'
import { useTitulo } from '~/shared/lib/useTitulo'
import { Cartao, Selo } from '~/shared/ui'
import { AbasMoveis } from '~/shared/ui/AbasMoveis'
import { GroupIcon, HeartIcon } from '~/shared/ui/icones'
import { Painel } from '~/shared/ui/Painel'
import { useAbas } from '~/shared/ui/useAbas'
import { useFichaDaEquipe } from '../../application/useCriancas'
import { AgendaDaCrianca } from '../componentes/AgendaDaCrianca'
import { AtalhosDaCrianca } from '../componentes/AtalhosDaCrianca'
import { CicloDaCrianca } from '../componentes/CicloDaCrianca'
import { InformacoesDaCrianca } from '../componentes/InformacoesDaCrianca'
import { ResponsaveisVinculados } from '../componentes/ResponsaveisVinculados'
import { ResumoDaCrianca } from '../componentes/ResumoDaCrianca'
import { UltimaAtividade } from '../componentes/UltimaAtividade'
import { useJanelasDaFicha } from '../componentes/useJanelasDaFicha'

export function DetalheCriancaProfissional() {
  const { crianca = '' } = useParams()
  const ficha = useFichaDaEquipe(crianca)
  useFocar(ficha.id)
  useTitulo(ficha.nome)
  const nome = chamar(ficha)
  const passaporte = usePassaporte(ficha.id)
  const [passaporteAberto, setPassaporteAberto] = useState(false)
  const { editar, abrirCirculo, convidar, faixa, janelas } = useJanelasDaFicha(
    ficha,
    'profissional',
  )
  const abas = useAbas<'agora' | 'equipe' | 'dados'>('agora')

  return (
    <AppShell
      perfil='profissional'
      capi={
        <CapiDoMenu
          perfil='profissional'
          linhas={[
            'Estou aqui para',
            'apoiar o seu dia a dia',
            'no ConectaTEA.',
          ]}
        />
      }
    >
      <div className='lg:pr-28 lg:pl-23'>
        <Link
          to={rotas.prof.criancas}
          className='fs-16.5 group text-primary inline-flex h-44 items-center gap-12 rounded-md font-medium hover:underline lg:h-60 lg:pl-3'
        >
          <ArrowLeft
            aria-hidden='true'
            className='size-18 transition-transform group-hover:-translate-x-3'
          />
          Voltar para crianças
        </Link>

        {faixa}
        <ResumoDaCrianca
          ficha={ficha}
          aoAbrirPassaporte={
            passaporte.some(({ itens }) => itens.length)
              ? () => setPassaporteAberto(true)
              : undefined
          }
          aoEditar={editar}
        />

        <AtalhosDaCrianca />

        <AbasMoveis
          rotulo='Partes do perfil'
          className='mt-10'
          abas={abas}
          itens={[
            { id: 'agora', rotulo: 'Agora', icone: Clock },
            { id: 'equipe', rotulo: 'Equipe', icone: GroupIcon },
            { id: 'dados', rotulo: 'Dados', icone: UserRound },
          ]}
        />
        <ResumoDoPassaporte
          className={cx('lg:mt-17', abas.em('agora'))}
          passaporte={passaporte}
          aoAbrir={() => setPassaporteAberto(true)}
        />
        <div className='grid gap-13 lg:mt-13 lg:grid-cols-[385fr_538fr_415fr]'>
          <div className='grid content-start gap-13'>
            <InformacoesDaCrianca
              aoEditar={editar}
              className={abas.em('dados')}
              ficha={ficha}
            />
            <ResponsaveisVinculados
              aoAbrirCirculo={abrirCirculo}
              aoConvidar={convidar}
              className={abas.em('dados')}
              ficha={ficha}
            />
          </div>

          <Cartao
            className={cx(
              'atraso-2 animate-surgir px-13 pt-8 pb-16 lg:h-546',
              abas.em('equipe'),
            )}
          >
            <div className='flex gap-16'>
              <Selo
                tom='gelo'
                icone={HeartIcon}
                className='size-40 [&_svg]:text-[#ff9d16]'
              />
              <div>
                <h2 className='fs-18.25 leading-24 lg:mt-7'>
                  Ciclo de cuidado {nome.do}
                </h2>
                <p className='fs-15.75 leading-22'>
                  Trabalho colaborativo para um desenvolvimento integral
                </p>
              </div>
            </div>
            <div className='mt-14 lg:mt-12'>
              <CicloDaCrianca
                ficha={ficha}
                relacoes={{
                  familia: [
                    'Participa ativamente',
                    'e traz informações',
                    'do contexto familiar',
                  ],
                  psicologia: ['Compartilha', 'observações do dia a dia'],
                  terapia: [
                    'Orienta estratégias',
                    'e acompanha',
                    'o desenvolvimento',
                  ],
                  fonoaudiologia: [
                    'Compartilha avanços',
                    'e desafios da comunicação',
                  ],
                  outra: ['Acompanha', 'o desenvolvimento'],
                }}
              />
            </div>
          </Cartao>

          <div className='grid content-start gap-13'>
            <UltimaAtividade
              className={abas.em('agora')}
              ficha={ficha}
            />
            <AgendaDaCrianca
              className={abas.em('agora')}
              ficha={ficha}
            />
          </div>
        </div>
      </div>
      {janelas}
      {passaporteAberto && (
        <Painel
          titulo={`Passaporte ${nome.do}`}
          subtitulo='Montado pela família para quem cuida da criança.'
          aoFechar={() => setPassaporteAberto(false)}
          largura='sm:max-w-860'
        >
          <Folha
            equipe
            passaporte={passaporte}
            className='pt-4'
          />
        </Painel>
      )}
    </AppShell>
  )
}
