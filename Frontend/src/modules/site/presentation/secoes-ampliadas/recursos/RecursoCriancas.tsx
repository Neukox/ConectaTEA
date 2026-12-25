import { Plus } from 'lucide-react'
import { Link } from 'react-router'
import ana from '~/assets/avatar/ana-home.webp'
import lucas from '~/assets/avatar/lucas-home.webp'
import miguel from '~/assets/avatar/miguel-home.webp'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { Avatar } from '~/shared/ui'
import { GroupIcon } from '~/shared/ui/icones'
import { Tracos } from '../../componentes/Tracos'
import { linha } from '../Recursos'
import { painel } from './estilos'
import { Cabecalho, Cartao, Coracao, LinkMini, Seta } from './pecas'

const criancas = [
  [lucas, 'Lucas Silva', '5 anos', 'TEA nível 1'],
  [ana, 'Ana Clara', '7 anos', 'TEA nível 2'],
  [miguel, 'Miguel Santos', '4 anos', 'TEA nível 1'],
] as const

export function RecursoCriancas() {
  return (
    <Cartao estilo='bg-[linear-gradient(130deg,#eff8fe,#ecf7fe_60%,#dcf0fe)]'>
      <Coracao className='top-262 left-14 w-70 text-[#b9d6fb]' />
      <Tracos
        viewBox='0 0 40 40'
        tracos={[[10, 10, 26, 28]]}
        className='absolute bottom-10 left-36 hidden w-38 text-[#a9cbfa] lg:block'
      />
      <Cabecalho
        icone={GroupIcon}
        tom='azul'
        titulo='Crianças'
        texto={['Visualize e gerencie', 'as crianças que você', 'acompanha.']}
        className='lg:pt-17 lg:pl-20'
      />
      <div
        className={cx(
          painel,
          'mt-16 p-12 lg:absolute lg:top-157 lg:left-101 lg:mt-0 lg:h-262 lg:w-402 lg:px-14 lg:pt-12',
        )}
      >
        <div className='mb-10 flex items-center justify-between px-9'>
          <h4 className='fs-17 text-navy font-semibold lg:mt-4'>
            Minhas crianças
          </h4>
          <LinkMini to={rotas.prof.criancas}>
            <Plus
              aria-hidden='true'
              className='size-19'
            />{' '}
            Adicionar
          </LinkMini>
        </div>
        <ul className='grid gap-1'>
          {criancas.map(([foto, nome, idade, nivel]) => (
            <li
              key={nome}
              className={cx(linha, 'h-68 gap-18 pr-10 pl-7')}
            >
              <Avatar
                src={foto}
                className='size-66'
              />
              <p className='fs-14.5 leading-21'>
                <Link
                  to={rotas.prof.crianca}
                  className='fs-16 text-navy block font-semibold after:absolute after:inset-0'
                >
                  {nome}
                </Link>
                {idade} • <span className='text-ink'>{nivel}</span>
              </p>
              <Seta />
            </li>
          ))}
        </ul>
      </div>
    </Cartao>
  )
}
