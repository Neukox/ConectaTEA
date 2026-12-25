import { Plus } from 'lucide-react'
import { rotas } from '~/shared/config/rotas'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import {
  Avatar,
  Botao,
  Cartao,
  LinkSeta,
  Selo,
  SetaCircular,
} from '~/shared/ui'
import { GroupIcon } from '~/shared/ui/icones'
import { useEmBreve } from '~/shared/ui/useEmBreve'
import type { FichaDaEquipe } from '../../domain/ficha'

export function ResponsaveisVinculados({
  className,
  ficha,
}: {
  className?: string
  ficha: FichaDaEquipe
}) {
  const emBreve = useEmBreve()
  return (
    <Cartao
      id='responsaveis'
      className={cx(
        'atraso-2 animate-surgir px-14 pt-7 pb-9 lg:h-243',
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
          <LinkSeta
            to={`${rotas.prof.crianca}#responsaveis`}
            contexto='os responsáveis'
          >
            Ver todos
          </LinkSeta>
        }
      />
      <ul className='mt-5 grid gap-5'>
        {ficha.responsaveis.map((r) => (
          <li key={r.nome}>
            <a
              href={`tel:${r.telefone.replace(/\D/g, '')}`}
              aria-label={`Ligar para ${r.nome}, ${r.telefone}`}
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
              <SetaCircular className='ml-auto size-32' />
            </a>
          </li>
        ))}
      </ul>
      <Botao
        variante='suave'
        className='fs-14 rd-10 mt-10 h-34 w-full gap-14'
        onClick={emBreve('Adicionar responsável')}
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
