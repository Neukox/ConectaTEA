import { Lock, MonitorSmartphone, ShieldCheck } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { AlterarSenha } from '~/modules/autenticacao'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Botao, Cartao, Interruptor, Selo, type Icone } from '~/shared/ui'
import { useEmBreve } from '~/shared/ui/useEmBreve'
import { useDemonstracao } from '../../application/useConta'

function LinhaSeguranca({
  icone,
  titulo,
  texto,
  children,
}: {
  icone: Icone
  titulo: string
  texto: string
  children: ReactNode
}) {
  return (
    <li className='rd-12 border-line [&:nth-child(1)_svg]:text-navy flex min-h-54 items-center border pr-10'>
      <Selo
        tom='gelo'
        icone={icone}
        className='size-45'
        iconeClassName='size-23'
      />
      <div className='mx-20 min-w-0 flex-1'>
        <h3 className='fs-14.75 leading-19 font-semibold'>{titulo}</h3>
        <p className='fs-13.75 leading-18'>{texto}</p>
      </div>
      {children}
    </li>
  )
}

/** Senha, duas etapas e dispositivos. */
export function Seguranca({ className }: { className?: string }) {
  const emBreve = useEmBreve()
  const demonstracao = useDemonstracao()
  // Fora da demonstração nada finge estar ligado: as duas etapas ainda não existem.
  const [duasEtapas, setDuasEtapas] = useState(demonstracao)
  const [trocandoSenha, setTrocandoSenha] = useState(false)
  return (
    <Cartao
      className={cx(
        'atraso-2 animate-surgir px-17 pt-9 pb-7 lg:h-222',
        className,
      )}
    >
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
        titulo='Segurança'
      />
      <ul>
        <LinhaSeguranca
          icone={Lock}
          titulo='Senha'
          texto='Mantenha sua conta segura com uma senha forte.'
        >
          <Botao
            variante='suave'
            className='fs-14.25 rd-9 h-37 w-118 border border-[#cfe1fc] bg-[#f0f6ff]'
            onClick={() => setTrocandoSenha(true)}
          >
            Alterar senha
          </Botao>
        </LinhaSeguranca>
        <LinhaSeguranca
          icone={ShieldCheck}
          titulo='Autenticação em duas etapas'
          texto='Adicione uma camada extra de segurança.'
        >
          <Interruptor
            rotulo='Autenticação em duas etapas'
            ligado={duasEtapas}
            aoMudar={
              demonstracao
                ? setDuasEtapas
                : emBreve('Autenticação em duas etapas')
            }
            className='h-28 w-51'
          />
        </LinhaSeguranca>
        <LinhaSeguranca
          icone={MonitorSmartphone}
          titulo='Dispositivos conectados'
          texto='Gerencie os dispositivos que acessam sua conta.'
        >
          <Botao
            variante='suave'
            className='fs-14.25 rd-9 h-37 w-118 border border-[#cfe1fc] bg-[#f0f6ff]'
            onClick={emBreve('Gerenciar dispositivos')}
          >
            Gerenciar
          </Botao>
        </LinhaSeguranca>
      </ul>
      {trocandoSenha && (
        <AlterarSenha aoFechar={() => setTrocandoSenha(false)} />
      )}
    </Cartao>
  )
}
