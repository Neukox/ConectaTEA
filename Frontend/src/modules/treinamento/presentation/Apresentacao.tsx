import { useEffect, useState } from 'react'
import { Capi, type Gesto } from '~/shared/capi/Capi'
import { useSimulacao } from '~/shared/application/simulacao'
import type { Perfil } from '~/shared/domain/perfil'
import { Marca } from '~/shared/layout/Marca'
import { cx } from '~/shared/lib/cx'
import { usePreferencias } from '~/shared/lib/preferencias'
import { useNarracao } from '~/shared/voz/useNarracao'
import { Cena } from './Cena'
import { ControlesDaApresentacao } from './componentes/ControlesDaApresentacao'
import { FalaDaCena } from './componentes/FalaDaCena'
import {
  apresentacao,
  apresentacaoDaSimulacao,
  type IdDaCena,
} from './conteudo/falas'
import { SeloDeSimulacao } from './componentes/SeloDeSimulacao'
import { BotaoVoz } from './partes'

const gestos: Record<IdDaCena, Gesto> = {
  ola: 'acenar',
  simulacao: 'explicar',
  nome: 'explicar',
  conexao: 'carinho',
  perfil: 'explicar',
  escolha: 'apontar',
}

/** O Capi se apresenta, conta o que é o ConectaTEA e oferece a visita guiada. */
export function Apresentacao({
  perfil,
  aoVisitar,
  aoFechar,
}: {
  perfil: Perfil
  aoVisitar: () => void
  aoFechar: () => void
}) {
  const { ativa } = useSimulacao()
  const cenas = (ativa ? apresentacaoDaSimulacao : apresentacao)[perfil]
  const [indice, setIndice] = useState(0)
  const { vozDoCapi } = usePreferencias()
  const cena = cenas[indice]!
  const ultima = indice === cenas.length - 1
  const narracao = useNarracao(cena.fala, {
    ligada: vozDoCapi,
    espera: indice ? 350 : 900,
  })
  const { estado, palavras } = narracao

  useEffect(() => {
    if (estado !== 'fim' || ultima) return
    const seguir = window.setTimeout(() => setIndice((i) => i + 1), 750)
    return () => window.clearTimeout(seguir)
  }, [estado, ultima])

  return (
    <Cena
      rotulo='Oi, eu sou o Capi!'
      aoSair={aoFechar}
      className='bg-[radial-gradient(90%_70%_at_50%_100%,#c9f3ec,transparent),linear-gradient(170deg,#d3e8ff,#f1f8ff_55%,#e3f6f6)]'
    >
      <div className='flex shrink-0 items-center gap-4 px-14 pt-12 sm:px-28 sm:pt-20'>
        <Marca
          simboloClassName='size-38'
          textoClassName='fs-21 ml-7'
          className='mr-auto'
        />
        <SeloDeSimulacao className='max-sm:hidden' />
        <BotaoVoz />
        {!ultima && (
          <button
            type='button'
            onClick={() => setIndice(cenas.length - 1)}
            className='fs-15 text-primary-strong h-44 rounded-full px-14 font-semibold hover:bg-white/70'
          >
            Pular
          </button>
        )}
      </div>

      <div className='mx-auto flex w-full max-w-1180 flex-1 flex-col items-center justify-center gap-8 px-16 lg:flex-row lg:gap-50'>
        <Capi
          fala
          gesto={estado === 'pausada' ? 'calmo' : gestos[cena.id]}
          className={cx(
            'shrink-0 transition-[width] duration-700 ease-out motion-reduce:transition-none',
            cena.id === 'ola'
              ? 'baixa:w-230 w-280 sm:w-400 lg:w-440'
              : cena.id === 'escolha'
                ? 'baixa:w-84 w-170 sm:w-260 lg:w-370'
                : 'baixa:w-112 w-170 sm:w-260 lg:w-370',
          )}
        />
        {cena.id !== 'ola' && (
          <FalaDaCena
            key={cena.id}
            cena={cena}
            perfil={perfil}
          />
        )}
      </div>

      <ControlesDaApresentacao
        cena={cena}
        palavras={palavras}
        ultima={ultima}
        aoVisitar={aoVisitar}
        aoFechar={aoFechar}
        narracao={narracao}
        cenas={cenas}
        indice={indice}
        aoMudarCena={setIndice}
      />
    </Cena>
  )
}
