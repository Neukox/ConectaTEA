import { History } from 'lucide-react'
import { useState } from 'react'
import { noDia } from '~/shared/lib/datas'
import { Botao, EstadoVazio } from '~/shared/ui'
import { Painel } from '~/shared/ui/Painel'
import { useVersoes } from '../../application/useAnotacoes'
import type { VersaoAnterior } from '../../domain/anotacao'

interface AnotacaoAlterada {
  id: string
  titulo: string
}

/** Quem leu a anotação antes da correção consegue ver o que mudou e por quê. */
export function VersoesAnteriores({
  anotacao,
}: {
  anotacao: AnotacaoAlterada
}) {
  const [aberto, setAberto] = useState(false)
  return (
    <>
      <button
        type='button'
        aria-label={`Ver versões anteriores: ${anotacao.titulo}`}
        onClick={() => setAberto(true)}
        className='fs-15 text-primary-strong relative z-1 mt-4 flex min-h-44 items-center gap-8 rounded-md font-medium hover:underline'
      >
        <History
          aria-hidden='true'
          className='size-18'
        />
        Ver versões anteriores
      </button>
      {aberto && (
        <PainelDeVersoes
          anotacao={anotacao}
          aoFechar={() => setAberto(false)}
        />
      )}
    </>
  )
}

function PainelDeVersoes({
  anotacao,
  aoFechar,
}: {
  anotacao: AnotacaoAlterada
  aoFechar: () => void
}) {
  const { dado: versoes, falha, tentarDeNovo } = useVersoes(anotacao.id)
  return (
    <Painel
      titulo='Versões anteriores'
      subtitulo={`O que estava escrito antes em "${anotacao.titulo}".`}
      aoFechar={aoFechar}
    >
      {versoes?.length ? (
        <ol className='grid gap-12 pt-4'>
          {versoes.map((versao) => (
            <Versao
              key={versao.numero}
              versao={versao}
            />
          ))}
        </ol>
      ) : (
        <EstadoVazio>
          {versoes
            ? 'O texto não mudou desde que foi compartilhado.'
            : falha
              ? 'Não deu para abrir as versões agora.'
              : 'Carregando…'}
        </EstadoVazio>
      )}
      {falha && !versoes && (
        <Botao
          variante='contorno'
          className='fs-15.5 rd-12 mx-auto h-44 px-18'
          onClick={tentarDeNovo}
        >
          Tentar de novo
        </Botao>
      )}
    </Painel>
  )
}

const Versao = ({ versao }: { versao: VersaoAnterior }) => (
  <li className='border-line rd-16 border px-16 py-14'>
    <p className='fs-14 leading-19'>
      Versão {versao.numero}, corrigida{' '}
      {noDia(versao.trocadaEm.replace(/\s+•\s+/, ', '))}
    </p>
    <h3 className='fs-17 mt-4 leading-22'>{versao.titulo}</h3>
    <p className='fs-15.5 mt-3 leading-22 whitespace-pre-line'>
      {versao.texto}
    </p>
    {versao.motivo && (
      <p className='fs-15 rd-10 mt-10 bg-[#eef5ff] px-12 py-9 leading-21'>
        <strong className='text-navy font-semibold'>Motivo da correção:</strong>{' '}
        {versao.motivo}
      </p>
    )}
  </li>
)
