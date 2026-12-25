import { HousePlus, Lightbulb, MessageCircleHeart } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import {
  ComCriancaEmFoco,
  TrocarCrianca,
  type CriancaEmFoco,
} from '~/modules/foco'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina, TituloCartao } from '~/shared/layout/Pagina'
import { Avatar, Botao, Cartao, EstadoVazio, Etiqueta, Selo } from '~/shared/ui'
import { BotaoOuvir } from '~/shared/ui/BotaoOuvir'
import { useAviso } from '~/shared/ui/useAviso'
import { useVoz } from '~/shared/voz'
import { useDeixarRecado, useMissaoAtual } from '../../application/useMissoes'
import { lerMissao } from '../../domain/leituras'
import { textoDaMissao, type Missao } from '../../domain/missao'
import { RespostaDeHoje } from '../componentes/RespostaDeHoje'
import { Trilha } from '../componentes/Trilha'
import { useResponder } from '../componentes/useResponder'

export function MissaoResponsavel() {
  return (
    <ComCriancaEmFoco
      perfil='responsavel'
      titulo='Missão da semana'
    >
      {(crianca) => <PaginaDaMissao crianca={crianca} />}
    </ComCriancaEmFoco>
  )
}

function PaginaDaMissao({ crianca }: { crianca: CriancaEmFoco }) {
  const missao = useMissaoAtual(crianca.id)
  return (
    <AppShell
      perfil='responsavel'
      capi={
        <CapiDoMenu
          perfil='responsavel'
          linhas={[
            'Um pouquinho por dia',
            'já ajuda. E tudo bem',
            'se hoje não der!',
          ]}
        />
      }
    >
      <div className='lg:pr-26 lg:pl-22'>
        <CabecalhoPagina
          titulo='Missão da semana'
          subtitulo='Uma atividade curta para continuar em casa o que foi treinado na sessão.'
          tituloClassName='fs-37.75'
          subtituloClassName='fs-18.75'
          className='lg:h-116 lg:pt-18 lg:pl-14'
        />
        <TrocarCrianca />
        {missao ? (
          <Atividade
            key={missao.id}
            missao={missao}
          />
        ) : (
          <Cartao className='animate-surgir px-20'>
            <EstadoVazio>
              Quando a equipe enviar uma atividade para casa, ela aparece aqui.
            </EstadoVazio>
          </Cartao>
        )}
      </div>
    </AppShell>
  )
}

function Atividade({ missao }: { missao: Missao }) {
  const deixarRecado = useDeixarRecado(missao.id)
  const responder = useResponder(missao)
  const avisar = useAviso()
  const voz = useVoz()
  const [recado, setRecado] = useState(missao.recado ?? '')
  const leitura = textoDaMissao(missao)

  function enviar(e: FormEvent) {
    e.preventDefault()
    deixarRecado(recado, () =>
      avisar(
        recado.trim() ? 'Recado enviado para a equipe.' : 'Recado retirado.',
      ),
    )
  }

  return (
    <div className='grid grid-cols-1 gap-12 lg:grid-cols-[790fr_537fr] lg:gap-14'>
      <Cartao
        aria-labelledby='missao'
        className='animate-surgir px-16 pt-16 pb-18 lg:px-26 lg:pt-22 lg:pb-26'
      >
        <div className='flex items-start gap-14'>
          <Selo
            icone={HousePlus}
            tom='teal'
            className='size-52 lg:size-62'
          />
          <div className='min-w-0 flex-1'>
            <h2
              id='missao'
              className='fs-23 lg:fs-27 leading-28 lg:leading-34'
            >
              {missao.titulo}
            </h2>
            <p className='fs-16 lg:fs-17 mt-2 leading-22'>{missao.quando}</p>
          </div>
          <BotaoOuvir
            voz={voz}
            texto={leitura}
            className='rd-13 text-primary-strong h-44 bg-[#eaf4ff] px-12 hover:bg-[#d9eaff]'
          />
        </div>
        <ol
          data-treino='passos-missao'
          className='mt-16 grid gap-8 lg:gap-10'
        >
          {missao.passos.map((p, i) => (
            <li
              key={p}
              className='rd-16 fs-16.5 lg:fs-18 animate-surgir text-ink flex items-center gap-13 bg-[#f2f7ff] px-14 py-11 leading-22 lg:py-17 lg:leading-26'
              style={{ animationDelay: `${150 + i * 110}ms` }}
            >
              <span
                aria-hidden='true'
                className='fs-16 text-primary-strong grid size-32 shrink-0 place-items-center rounded-full bg-[#dcebff] font-bold'
              >
                {i + 1}
              </span>
              {p}
            </li>
          ))}
        </ol>
        <h3 className='fs-18 lg:fs-20 mt-20 leading-25'>Como foi hoje?</h3>
        <RespostaDeHoje
          missao={missao}
          aoResponder={responder}
          className='mt-10 [&_button]:lg:min-h-104'
        />
        <p className='fs-14.5 mt-10 leading-20'>
          Um toque basta. Se mudar de ideia, toque em outra opção.
        </p>
      </Cartao>

      <div className='grid grid-cols-1 content-start gap-12 lg:gap-14'>
        <Cartao className='atraso-1 animate-surgir px-16 pt-14 pb-18 lg:px-20'>
          <h2 className='fs-18.25 leading-24'>A semana até aqui</h2>
          <Trilha
            missao={missao}
            className='mt-12'
          />
          <p className='fs-15.5 text-ink mt-14 leading-21'>
            {lerMissao(missao, 'responsavel')
              .slice(0, 2)
              .map((f) => f.texto)
              .join(' ')}
          </p>
        </Cartao>
        <Cartao className='atraso-2 animate-surgir px-16 pt-14 pb-16 lg:px-20'>
          <TituloCartao
            className='gap-12'
            tituloClassName='fs-18.25'
            selo={
              <Selo
                icone={Lightbulb}
                tom='ambar'
                className='size-40'
              />
            }
            titulo='Por que isso ajuda'
          />
          <p className='fs-16 text-ink mt-10 leading-22'>{missao.porque}</p>
          <p className='mt-12 flex flex-wrap items-center gap-10'>
            <Avatar
              src={missao.autorFoto}
              className='size-38'
            />
            <span className='fs-15 leading-19'>Enviada por {missao.autor}</span>
            <Etiqueta
              tom='azul'
              className='fs-14 h-28 px-12'
            >
              {missao.meta}
            </Etiqueta>
          </p>
        </Cartao>
        <Cartao className='atraso-3 animate-surgir px-16 pt-14 pb-16 lg:px-20'>
          <form onSubmit={enviar}>
            <label
              htmlFor='recado'
              className='fs-18.25 text-navy flex items-center gap-12 leading-24 font-bold'
            >
              <Selo
                icone={MessageCircleHeart}
                tom='roxo'
                className='size-40'
              />
              Quer contar algo?
            </label>
            <textarea
              id='recado'
              value={recado}
              maxLength={400}
              onChange={(e) => setRecado(e.target.value)}
              placeholder='Opcional. Ex.: hoje apontou para a banana.'
              className='fs-16 rd-13 text-ink mt-10 block h-84 w-full resize-y border border-[#c3cfec] bg-white px-14 py-10 leading-22'
            />
            <Botao
              type='submit'
              variante='suave'
              disabled={recado.trim() === (missao.recado ?? '')}
              className='fs-16 rd-13 mt-10 h-48 w-full'
            >
              Enviar recado
            </Botao>
          </form>
        </Cartao>
      </div>
    </div>
  )
}
