import { CalendarDays, Crown, UserRound, UsersRound } from 'lucide-react'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Botao, Cartao, Selo, type Icone } from '~/shared/ui'
import { BarsIcon } from '~/shared/ui/icones'
import { useEmBreve } from '~/shared/ui/useEmBreve'
import { useConta } from '../../application/useConta'

/** Dados de acesso da conta. */
export function Conta({ className }: { className?: string }) {
  const emBreve = useEmBreve()
  const { conta } = useConta()
  const dadosDaConta: Array<[Icone, string, string | undefined]> = [
    [CalendarDays, 'Membro desde', conta.desde],
    [UsersRound, 'Crianças acompanhadas', String(conta.criancas)],
    [BarsIcon, 'Sessões realizadas', String(conta.sessoesRealizadas)],
  ]
  return (
    <Cartao
      className={cx(
        'atraso-1 animate-surgir px-18 pt-15 pb-10 lg:h-325',
        className,
      )}
    >
      <TituloCartao
        className='gap-17'
        tituloClassName='fs-19.25'
        selo={
          <Selo
            quadrado
            tom='roxo'
            icone={UserRound}
            className='size-48'
          />
        }
        titulo='Conta'
      />
      <p className='fs-14.75 mt-4 leading-20 text-[#454f9a] lg:pl-9'>
        Tipo de conta
      </p>
      <div className='rd-13 mt-3 flex min-h-68 items-center gap-19 bg-[linear-gradient(100deg,#f6f3fe,#f2f0fd)] pr-12 pl-20'>
        <Crown
          aria-hidden='true'
          className='size-32 shrink-0 fill-[#b98cf8] text-[#8a46ee]'
        />
        <div className='min-w-0 flex-1'>
          <p className='fs-14.75 text-navy leading-20 font-semibold'>
            Profissional
          </p>
          <p className='fs-13.25 leading-19 max-lg:hidden'>
            Acesso completo a todos os recursos
          </p>
        </div>
        <Botao
          variante='contorno'
          className='fs-14 rd-11 h-40 w-131 border-[#c9dcfb]'
          onClick={emBreve('Gerenciar plano')}
        >
          Gerenciar plano
        </Botao>
      </div>
      <dl className='mt-12 lg:pr-13 lg:pl-9'>
        {dadosDaConta
          .filter(([, , valor]) => valor)
          .map(([Icon, rotulo, valor]) => (
            <div
              key={rotulo}
              className='fs-14.75 border-line flex h-47 items-center border-b last:border-0'
            >
              <Icon
                aria-hidden='true'
                className='size-23 text-[#454f9a]'
                strokeWidth={2}
              />
              <dt className='ml-21'>{rotulo}</dt>
              <dd className='ml-auto text-[#37418f]'>{valor}</dd>
            </div>
          ))}
      </dl>
    </Cartao>
  )
}
