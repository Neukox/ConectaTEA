import { ChevronRight, Lightbulb } from 'lucide-react'
import { useState } from 'react'
import {
  ComCriancaEmFoco,
  retratoNa,
  TrocarCrianca,
  type CriancaEmFoco,
} from '~/modules/foco'
import brilhos from '~/assets/decor/brilhos-resp.webp'
import { Capi } from '~/shared/capi/Capi'
import { fichaDe } from '~/shared/config/rotas'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { contar, contem } from '~/shared/lib/texto'
import { Avatar, BotaoLink, Cartao, EstadoVazio, Linhas } from '~/shared/ui'
import { useVoz } from '~/shared/voz'
import { useAnotacoesCompartilhadas } from '../../application/useAnotacoes'
import { CartaoCompartilhado } from '../componentes/CartaoCompartilhado'
import { FiltrosDaFamilia } from '../componentes/FiltrosDaFamilia'

export function AnotacoesResponsavel() {
  return (
    <ComCriancaEmFoco
      perfil='responsavel'
      titulo='Anotações compartilhadas'
    >
      {(crianca) => <AnotacoesDaCrianca crianca={crianca} />}
    </ComCriancaEmFoco>
  )
}

function AnotacoesDaCrianca({ crianca }: { crianca: CriancaEmFoco }) {
  const primeiroNome = crianca.nome.split(' ')[0]
  const anotacoes = useAnotacoesCompartilhadas(crianca.id)
  const [busca, setBusca] = useState('')
  const [periodo, setPeriodo] = useState('')
  const [autor, setAutor] = useState('')
  const [tema, setTema] = useState('')
  const [aberta, setAberta] = useState<string | null>(null)
  const voz = useVoz()

  const visiveis = anotacoes.filter(
    (a) =>
      contem([a.titulo, a.autor, ...a.texto].join(' '), busca) &&
      (!autor || a.autor === autor) &&
      (!tema || a.temas.some((t) => t.nome === tema)) &&
      (!periodo || a.mes === periodo),
  )

  return (
    <AppShell
      perfil='responsavel'
      capi={
        <CapiDoMenu
          perfil='responsavel'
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
      <div className='lg:pr-26 lg:pl-22'>
        <CabecalhoPagina
          titulo='Anotações compartilhadas'
          subtitulo={
            <Linhas>
              {[
                'Registros e observações dos profissionais sobre o desenvolvimento',
                `de ${primeiroNome} no ConectaTEA.`,
              ]}
            </Linhas>
          }
          tituloClassName='fs-41'
          subtituloClassName='fs-19 leading-22.25'
          className='lg:h-122 lg:pt-17 lg:pl-15'
        />
        <TrocarCrianca className='lg:hidden' />
        <div className='relative'>
          <Cartao
            aria-label='Criança'
            className='animate-surgir flex items-center gap-12 px-18 py-8 max-lg:hidden lg:h-113 lg:w-641 lg:py-0'
          >
            <Avatar
              src={retratoNa(crianca, 'compartilhadas')}
              className='size-99'
            />
            <div>
              <h2 className='fs-23.75 leading-30'>{crianca.nome}</h2>
              <p className='fs-17 leading-24'>{crianca.anos} anos</p>
            </div>
            <BotaoLink
              to={fichaDe('responsavel', crianca.id)}
              variante='suave'
              className='fs-16 ml-auto h-45 gap-12 rounded-full px-22 font-medium lg:w-157'
            >
              Ver detalhes
              <ChevronRight
                aria-hidden='true'
                className='size-19'
                strokeWidth={2.5}
              />
            </BotaoLink>
          </Cartao>
          <div className='animate-surgir mt-14 hidden lg:absolute lg:-top-23 lg:right-0 lg:mt-0 lg:flex'>
            <img
              src={brilhos}
              alt=''
              className='absolute top-12 -left-152 hidden w-44 -scale-x-100 rotate-[14deg] lg:block'
            />
            <Capi
              gesto='explicar'
              className='relative z-1 hidden w-124 self-end sm:block lg:absolute lg:top-26 lg:-left-134 lg:w-124'
            />
            <div className='rd-24 shadow-card border border-white bg-[linear-gradient(110deg,#eaf3ff,#e6eefd)] px-20 py-16 lg:h-137 lg:w-518 lg:pt-20 lg:pl-73'>
              <Lightbulb
                aria-hidden='true'
                className='text-primary absolute top-15 left-28 hidden size-32 lg:block'
              />
              <h2 className='fs-18.25 leading-25 text-[#0a4df5]'>
                Dica do Capi
              </h2>
              <p className='fs-15.75 mt-7 leading-21.75'>
                <Linhas>
                  {[
                    'As anotações compartilhadas ajudam toda a família',
                    `a acompanhar a evolução de ${primeiroNome} e mantêm todos`,
                    'no time de cuidado alinhados.',
                  ]}
                </Linhas>
              </p>
            </div>
          </div>
        </div>

        <FiltrosDaFamilia
          busca={busca}
          aoBuscar={setBusca}
          periodo={periodo}
          autor={autor}
          tema={tema}
          aoMudarPeriodo={setPeriodo}
          aoMudarAutor={setAutor}
          aoMudarTema={setTema}
          anotacoes={anotacoes}
        />

        <p
          className='sr-only'
          role='status'
        >
          {contar(
            visiveis.length,
            'anotação encontrada',
            'anotações encontradas',
          )}
        </p>
        <ul className='mt-11 grid gap-8 lg:gap-1'>
          {visiveis.map((a, i) => (
            <li
              key={a.id}
              className='animate-surgir'
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <CartaoCompartilhado
                anotacao={a}
                posicao={i}
                aberta={aberta === a.id}
                aoAlternar={() => setAberta((v) => (v === a.id ? null : a.id))}
                voz={voz}
              />
            </li>
          ))}
        </ul>
        {visiveis.length === 0 && (
          <Cartao>
            <EstadoVazio>
              {anotacoes.length
                ? 'Nenhuma anotação encontrada com esses filtros.'
                : 'Quando a equipe compartilhar uma anotação, ela aparece aqui.'}
            </EstadoVazio>
          </Cartao>
        )}
      </div>
    </AppShell>
  )
}
