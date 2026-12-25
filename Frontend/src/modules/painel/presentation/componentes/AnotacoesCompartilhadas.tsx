import { Link } from 'react-router'
import { useUltimasDaEquipe } from '~/modules/anotacoes'
import { rotas } from '~/shared/config/rotas'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import {
  Avatar,
  Cartao,
  EstadoVazio,
  Linhas,
  LinkSeta,
  Selo,
  SetaCircular,
} from '~/shared/ui'
import { DocIcon } from '~/shared/ui/icones'

export function AnotacoesCompartilhadas({ className }: { className?: string }) {
  const anotacoes = useUltimasDaEquipe()
  return (
    <Cartao
      className={cx('atraso-2 animate-surgir px-10 pt-9 pb-2', className)}
    >
      <TituloCartao
        className='mb-6 pr-11 pl-5'
        selo={
          <Selo
            quadrado
            tom='azul'
            icone={DocIcon}
            className='size-40'
          />
        }
        titulo='Anotações compartilhadas'
        acao={
          <LinkSeta
            to={rotas.prof.anotacoes}
            contexto='as anotações'
          >
            Ver todas
          </LinkSeta>
        }
      />
      {!anotacoes.length && (
        <EstadoVazio>As anotações da equipe aparecem aqui.</EstadoVazio>
      )}
      <ul className='grid grid-cols-1 gap-5'>
        {anotacoes.map((a) => (
          <li key={a.id}>
            <Link
              to={rotas.prof.anotacoes}
              className='group linha-interativa rd-14 border-line relative flex min-h-94 border px-5 pt-8 pb-5'
            >
              <Avatar
                src={a.foto}
                className='mt-3 size-52'
              />
              <span className='ml-15 min-w-0 flex-1 pr-40'>
                <span className='fs-15 text-navy block leading-18 font-semibold'>
                  {a.autor}
                </span>
                <span className='fs-13.25 block leading-18'>{a.area}</span>
                <span className='fs-13.75 line-clamp-2 leading-19'>
                  <Linhas>{a.texto}</Linhas>
                </span>
              </span>
              <span className='fs-13 absolute top-9 right-50 whitespace-pre'>
                {a.quando}
              </span>
              <SetaCircular className='absolute top-25 right-6 size-33' />
            </Link>
          </li>
        ))}
      </ul>
    </Cartao>
  )
}
