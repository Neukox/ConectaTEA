import { Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import {
  Avatar,
  Botao,
  Cartao,
  EstadoVazio,
  BotaoSeta,
  Selo,
  SetaCircular,
} from '~/shared/ui'
import { GroupIcon } from '~/shared/ui/icones'
import type { FichaDaEquipe } from '../../domain/ficha'

/** Toca para ligar quando a pessoa informou o telefone. */
function Contato({
  contato: { nome, telefone },
  ...props
}: {
  contato: FichaDaEquipe['responsaveis'][number]
  className: string
  children: ReactNode
}) {
  if (!telefone) return <div {...props} />
  return (
    <a
      href={`tel:${telefone.replace(/\D/g, '')}`}
      aria-label={`Ligar para ${nome}, ${telefone}`}
      {...props}
    />
  )
}

export function ResponsaveisVinculados({
  className,
  ficha,
  aoAbrirCirculo,
  aoConvidar,
}: {
  className?: string
  ficha: FichaDaEquipe
  aoAbrirCirculo: () => void
  aoConvidar: () => void
}) {
  return (
    <Cartao
      id='responsaveis'
      className={cx(
        'atraso-2 animate-surgir px-14 pt-7 pb-9 lg:min-h-243 lg:pb-6',
        className,
      )}
    >
      <TituloCartao
        className='gap-14 pr-2'
        tituloClassName='fs-17'
        selo={
          <Selo
            tom='gelo'
            icone={GroupIcon}
            className='size-38'
          />
        }
        titulo='Responsáveis vinculados'
        acao={
          <BotaoSeta
            contexto='os membros do círculo'
            onClick={aoAbrirCirculo}
          >
            Ver todos
          </BotaoSeta>
        }
      />
      {!ficha.responsaveis.length && (
        <EstadoVazio>Convide a família para o círculo de cuidado.</EstadoVazio>
      )}
      <ul className='mt-5 grid gap-5'>
        {ficha.responsaveis.map((r) => (
          <li key={r.nome}>
            <Contato
              contato={r}
              className='group linha-interativa rd-14 border-line flex h-68 items-center border pr-11 pl-12'
            >
              <Avatar
                src={r.foto}
                className='size-58'
              />
              <span className='ml-15 min-w-0'>
                <span className='fs-14.75 text-navy block leading-20 font-semibold'>
                  {r.nome}
                </span>
                <span className='fs-13.75 block leading-18 whitespace-pre'>
                  {r.papel}
                </span>
                <span className='fs-13.75 block leading-18'>{r.telefone}</span>
              </span>
              {r.telefone && <SetaCircular className='ml-auto size-32' />}
            </Contato>
          </li>
        ))}
      </ul>
      <Botao
        variante='suave'
        data-treino='convidar-familia'
        className='fs-14 rd-10 mt-10 h-34 w-full gap-14'
        onClick={aoConvidar}
      >
        <Plus
          aria-hidden='true'
          className='size-17'
        />
        Adicionar responsável
      </Botao>
    </Cartao>
  )
}
