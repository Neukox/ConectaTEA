import { ArrowLeft, CalendarDays, UserRound } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { useFocar } from '~/modules/foco'
import { Avancos, ExplicarProgresso } from '~/modules/progresso'
import { PedidosDeEntrada } from '~/modules/vinculos'
import { rotas } from '~/shared/config/rotas'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiResponsavel } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina, TituloCartao } from '~/shared/layout/Pagina'
import { chamar } from '~/shared/lib/chamar'
import { cx } from '~/shared/lib/cx'
import { Cartao, Linhas, Selo } from '~/shared/ui'
import { AbasMoveis } from '~/shared/ui/AbasMoveis'
import { GroupIcon, HeartIcon, TargetIcon } from '~/shared/ui/icones'
import { useAbas } from '~/shared/ui/useAbas'
import { useFichaDaFamilia } from '../../application/useCriancas'
import { informacoesDe, linhasOuNaoInformado } from '../../domain/ficha'
import { AtividadesCompartilhadas } from '../componentes/AtividadesCompartilhadas'
import { CicloDaCrianca } from '../componentes/CicloDaCrianca'
import { LapisDeEditar } from '../componentes/LapisDeEditar'
import { PerfilDaCrianca } from '../componentes/PerfilDaCrianca'
import { ProfissionaisEnvolvidos } from '../componentes/ProfissionaisEnvolvidos'
import { SessoesDaCrianca } from '../componentes/SessoesDaCrianca'
import { useJanelasDaFicha } from '../componentes/useJanelasDaFicha'

export function DetalheCriancaResponsavel() {
  const { crianca = '' } = useParams()
  const ficha = useFichaDaFamilia(crianca)
  useFocar(ficha.id)
  const abas = useAbas<'progresso' | 'sessoes' | 'equipe' | 'dados'>(
    'progresso',
  )
  const { editar, abrirCirculo, faixa, janelas } = useJanelasDaFicha(
    ficha,
    'responsavel',
  )
  return (
    <AppShell
      perfil='responsavel'
      folgado
      capi={
        <CapiResponsavel
          elevado
          linhas={[
            'Aqui você acompanha',
            'tudo o que os profissionais',
            'compartilham sobre',
            'o desenvolvimento',
            'do seu filho.',
          ]}
        />
      }
    >
      <div className='lg:pr-20 lg:pl-20'>
        <div className='lg:h-122'>
          <Link
            to={rotas.resp.criancas}
            className='fs-16.5 group text-primary inline-flex h-40 items-center gap-13 rounded-md font-medium hover:underline lg:pl-12'
          >
            <ArrowLeft
              aria-hidden='true'
              className='size-19 transition-transform group-hover:-translate-x-3'
            />
            Voltar para minhas crianças
          </Link>
          <CabecalhoPagina
            titulo='Detalhes da criança'
            subtitulo='Acompanhe aqui as informações compartilhadas pelos profissionais.'
            tituloClassName='fs-38'
            subtituloClassName='fs-19'
            className='!pt-0 max-lg:sr-only lg:!pt-6 lg:pl-23'
          />
        </div>

        {faixa}
        <PedidosDeEntrada
          crianca={ficha.id}
          perfil='responsavel'
          aoAbrir={abrirCirculo}
        />
        <div className='grid lg:grid-cols-[571fr_767fr] lg:gap-11'>
          <PerfilDaCrianca ficha={ficha} />
          <AbasMoveis
            rotulo='Partes da página'
            className='my-10'
            abas={abas}
            itens={[
              { id: 'progresso', rotulo: 'Progresso', icone: TargetIcon },
              { id: 'sessoes', rotulo: 'Sessões', icone: CalendarDays },
              { id: 'equipe', rotulo: 'Equipe', icone: GroupIcon },
              { id: 'dados', rotulo: 'Dados', icone: UserRound },
            ]}
          />
          <Cartao
            className={cx(
              'atraso-1 animate-surgir px-9 pt-8 pb-8 lg:min-h-195 lg:pb-6',
              abas.em('progresso'),
            )}
          >
            <div className='flex items-start'>
              <Selo
                tom='roxo'
                icone={TargetIcon}
                className='size-51 lg:ml-4'
              />
              <div className='mt-3 ml-16'>
                <h2 className='fs-18.5 leading-23'>Progresso compartilhado</h2>
                <p className='fs-14.75 leading-22'>
                  Resumo dos avanços compartilhados pelos profissionais.
                </p>
              </div>
              <ExplicarProgresso
                crianca={{ id: ficha.id, o: chamar(ficha).o }}
                className='mr-6 ml-auto max-lg:hidden'
              />
            </div>
            <div className='mt-10'>
              <Avancos
                compacto
                crianca={ficha.id}
              />
            </div>
            <ExplicarProgresso
              crianca={{ id: ficha.id, o: chamar(ficha).o }}
              className='fs-16 mt-12 h-50 w-full lg:hidden'
            />
          </Cartao>
        </div>

        <div className='mt-10 grid gap-11 lg:mt-13 lg:grid-cols-[347fr_514fr_466fr]'>
          <div className='grid content-start gap-13'>
            <Cartao
              className={cx(
                'atraso-1 animate-surgir px-10 pt-7 pb-14 lg:min-h-268 lg:pb-8',
                abas.em('dados'),
              )}
            >
              <TituloCartao
                className='gap-16'
                tituloClassName='fs-18'
                selo={
                  <Selo
                    tom='azul'
                    icone={UserRound}
                    className='size-40'
                  />
                }
                titulo='Informações da criança'
                acao={ficha.podeEditar && <LapisDeEditar aoEditar={editar} />}
              />
              <dl className='fs-14.5 mt-11 px-9'>
                {[
                  ...informacoesDe(ficha),
                  [
                    'Interesses',
                    linhasOuNaoInformado(ficha.interesses),
                  ] as const,
                ].map(([rotulo, valor]) => (
                  <div
                    key={rotulo}
                    className='flex py-4 leading-21.75'
                  >
                    <dt className='w-154 shrink-0 text-[#4a50b0]'>{rotulo}</dt>
                    <dd>
                      <Linhas>{valor}</Linhas>
                    </dd>
                  </div>
                ))}
              </dl>
            </Cartao>
            <ProfissionaisEnvolvidos
              aoAbrirCirculo={abrirCirculo}
              className={abas.em('equipe')}
              ficha={ficha}
            />
          </div>

          <Cartao
            className={cx(
              'atraso-2 animate-surgir px-10 pt-8 pb-16 lg:h-538',
              abas.em('equipe'),
            )}
          >
            <div className='flex gap-13'>
              <Selo
                tom='ambar'
                icone={HeartIcon}
                className='size-41'
              />
              <div>
                <h2 className='fs-18.25 mt-5 leading-22'>
                  Ciclo de cuidado {chamar(ficha).do}
                </h2>
                <p className='fs-15 leading-22'>
                  Trabalho colaborativo para um desenvolvimento integral.
                </p>
              </div>
            </div>
            <div className='mt-12 lg:mt-11 lg:-ml-1'>
              <CicloDaCrianca
                className='origin-top-left lg:scale-[0.962]'
                ficha={ficha}
                relacoes={{
                  familia: [
                    'Compartilha',
                    'observações do dia a dia',
                    'e contexto familiar',
                  ],
                  psicologia: [
                    'Recebe orientações',
                    'e acompanha',
                    'a evolução',
                  ],
                  terapia: [
                    'Trabalha habilidades',
                    'socioemocionais',
                    'e interação social',
                  ],
                  fonoaudiologia: ['Trabalha a comunicação', 'e linguagem'],
                  outra: ['Acompanha', 'o desenvolvimento'],
                }}
              />
            </div>
          </Cartao>

          <div className='grid content-start gap-12'>
            <SessoesDaCrianca
              className={abas.em('sessoes')}
              ficha={ficha}
            />
            <AtividadesCompartilhadas
              className={abas.em('progresso')}
              ficha={ficha}
            />
          </div>
        </div>
      </div>
      {janelas}
    </AppShell>
  )
}
