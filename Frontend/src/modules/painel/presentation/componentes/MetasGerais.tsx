import { BotaoInterpretar } from '~/modules/interpretador'
import type { ContagemDeMetas } from '~/modules/metas'
import { RoscaDeMetas } from '~/modules/metas'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Cartao, Seletor, Selo } from '~/shared/ui'
import { BarsSolidIcon, TargetIcon } from '~/shared/ui/icones'
import { useResumoDaEquipe } from '../../application/usePainel'

export function MetasGerais({
  className,
  contagem,
  aoExplicar,
}: {
  className?: string
  contagem: ContagemDeMetas
  aoExplicar: () => void
}) {
  const { periodos } = useResumoDaEquipe()
  return (
    <Cartao
      className={cx('atraso-3 animate-surgir px-17 pt-9 pb-14', className)}
    >
      <TituloCartao
        className='-mr-2'
        tituloClassName='fs-17.25 lg:whitespace-nowrap'
        selo={
          <Selo
            tom='teal'
            icone={TargetIcon}
            className='size-46'
          />
        }
        titulo='Progresso geral das metas'
        acao={
          periodos.length > 0 && (
            <Seletor
              rotulo='Período do progresso'
              className='h-36'
              selectClassName='fs-13 rd-11 pl-10 !pr-28'
            >
              {periodos.map((periodo) => (
                <option key={periodo}>{periodo}</option>
              ))}
            </Seletor>
          )
        }
      />
      <div className='mt-13 flex items-center justify-center gap-24 lg:justify-start lg:gap-34 lg:pl-26'>
        <RoscaDeMetas contagem={contagem} />
      </div>
      <div className='rd-16 mt-16 flex min-h-90 items-center gap-14 bg-[linear-gradient(100deg,#e9f2ff,#e3ecfd)] px-15 py-10'>
        <Selo
          tom='azul'
          icone={BarsSolidIcon}
          className='size-54'
        />
        <span className='fs-14.5 flex-1 leading-20'>
          Quer uma leitura rápida desta rosca?
        </span>
        <BotaoInterpretar
          contexto='Progresso geral das metas'
          className='shrink-0 !bg-white'
          onClick={aoExplicar}
        >
          Entender
        </BotaoInterpretar>
      </div>
    </Cartao>
  )
}
