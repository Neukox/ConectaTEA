import { ArrowLeft, Lock, Search } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { contar, contem } from '~/shared/lib/texto'
import { CampoBusca, Cartao, EstadoVazio, Etiqueta, Seletor } from '~/shared/ui'
import { DuoIcon } from '~/shared/ui/icones'
import { useArquivo } from '../../application/useAnotacoes'
import type { AnotacaoArquivada } from '../../domain/anotacao'

const TODAS = ''

/** Tudo o que o profissional escreveu, só para leitura. */
export function ArquivoDeAnotacoes() {
  const escritas = useArquivo()
  const [busca, setBusca] = useState('')
  const [crianca, setCrianca] = useState(TODAS)
  const criancas = [...new Set(escritas.map((a) => a.crianca))].sort((a, b) =>
    a.localeCompare(b, 'pt-BR'),
  )
  const visiveis = escritas.filter(
    (a) =>
      (crianca === TODAS || a.crianca === crianca) &&
      contem(
        [a.titulo, a.crianca, ...a.texto, ...a.temas.map((t) => t.nome)].join(
          ' ',
        ),
        busca,
      ),
  )
  return (
    <AppShell
      perfil='profissional'
      capi={
        <CapiDoMenu
          perfil='profissional'
          icone='lampada'
          linhas={['O que você escreveu', 'continua guardado', 'aqui.']}
        />
      }
    >
      <div className='lg:pr-34 lg:pl-22'>
        <CabecalhoPagina
          titulo='Tudo o que eu escrevi'
          subtitulo='Suas anotações de todas as crianças, até das que você não acompanha mais. Aqui é só para ler.'
          className='lg:pb-20 lg:pl-5'
        />
        <Link
          to={rotas.prof.anotacoes}
          className='fs-16 text-primary-strong mb-8 inline-flex min-h-44 items-center gap-8 rounded-md font-medium hover:underline lg:ml-5'
        >
          <ArrowLeft
            aria-hidden='true'
            className='size-18'
          />
          Voltar para as anotações
        </Link>
        <Cartao
          aria-label='Filtros'
          className='flex flex-wrap items-center gap-10 p-12 lg:px-16'
        >
          <CampoBusca
            rotulo='Buscar no que eu escrevi'
            placeholder='Buscar no que eu escrevi...'
            icone={Search}
            valor={busca}
            aoMudar={setBusca}
            className='h-48 w-full sm:w-auto sm:flex-1'
            inputClassName='fs-16 rd-14 pr-10 pl-48'
            iconeClassName='left-15 size-21'
          />
          <Seletor
            rotulo='Criança'
            value={crianca}
            onChange={(e) => setCrianca(e.target.value)}
            className='h-48 w-full sm:w-260'
            selectClassName='fs-16 rd-14 pl-14'
          >
            <option value={TODAS}>Todas as crianças</option>
            {criancas.map((nome) => (
              <option key={nome}>{nome}</option>
            ))}
          </Seletor>
        </Cartao>
        <p
          className='sr-only'
          role='status'
        >
          {contar(visiveis.length, 'anotação', 'anotações')} na lista
        </p>
        <ul className='mt-12 grid gap-10'>
          {visiveis.map((anotacao) => (
            <li key={anotacao.id}>
              <Arquivada anotacao={anotacao} />
            </li>
          ))}
        </ul>
        {visiveis.length === 0 && (
          <EstadoVazio>
            {escritas.length
              ? 'Nenhuma anotação encontrada com esse filtro.'
              : 'O que você escrever fica guardado aqui.'}
          </EstadoVazio>
        )}
      </div>
    </AppShell>
  )
}

function Arquivada({ anotacao }: { anotacao: AnotacaoArquivada }) {
  const privada = anotacao.visibilidade === 'Privada'
  return (
    <Cartao
      aria-label={anotacao.titulo}
      className='rd-20 animate-surgir px-18 py-15 lg:px-24'
    >
      <div className='flex items-center gap-12'>
        <p className='fs-15 min-w-0 flex-1 leading-20'>
          <strong className='text-navy font-semibold'>
            {anotacao.crianca}
          </strong>
          {' · '}
          {anotacao.quando.replace(/\s+•\s+/, ', ')}
        </p>
        <Etiqueta
          tom={privada ? 'roxo' : 'teal'}
          className='fs-14 h-32 gap-7 px-11 lg:px-14'
        >
          {privada ? (
            <Lock
              aria-hidden='true'
              className='size-15'
              strokeWidth={2.6}
            />
          ) : (
            <DuoIcon className='size-18' />
          )}
          {anotacao.visibilidade}
        </Etiqueta>
      </div>
      <h2 className='fs-17.5 mt-6 leading-23'>{anotacao.titulo}</h2>
      <p className='fs-15.5 mt-3 leading-22 whitespace-pre-line'>
        {anotacao.texto.join(' ')}
      </p>
      {anotacao.temas.length > 0 && (
        <ul
          aria-label='Temas'
          className='mt-10 flex flex-wrap gap-8'
        >
          {anotacao.temas.map((tema) => (
            <li key={tema.nome}>
              <Etiqueta
                tom={tema.tom}
                className='fs-14 h-28 px-12'
              >
                {tema.nome}
              </Etiqueta>
            </li>
          ))}
        </ul>
      )}
    </Cartao>
  )
}
