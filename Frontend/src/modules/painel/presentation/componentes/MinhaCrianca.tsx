import { ChevronRight } from 'lucide-react'
import { retratoNa, type CriancaEmFoco } from '~/modules/foco'
import { fichaDe } from '~/shared/config/rotas'
import { Avatar, BotaoLink, Cartao } from '~/shared/ui'
import { GroupIcon } from '~/shared/ui/icones'
import { Titulo } from './Titulo'

export function MinhaCrianca({ crianca }: { crianca: CriancaEmFoco }) {
  return (
    <Cartao
      data-treino='minha-crianca'
      className='animate-surgir p-12 lg:h-222 lg:px-16 lg:pt-11 lg:pb-15'
    >
      <Titulo
        icone={GroupIcon}
        tom='azul'
        titulo='Minha criança'
        texto='Informações da criança vinculada à sua conta.'
        className='max-lg:hidden [&_h2]:text-[length:1.4rem]'
        selo='size-61'
      />
      <div className='rd-16 lg:border-line flex items-center gap-14 lg:mt-13 lg:h-113 lg:gap-0 lg:border lg:py-0 lg:pr-10 lg:pl-15'>
        <Avatar
          src={retratoNa(crianca, 'painel')}
          className='size-66 lg:size-98'
        />
        <div className='lg:ml-17'>
          <p className='fs-20 lg:fs-22.75 text-navy leading-26 font-bold lg:leading-28'>
            {crianca.nome}
          </p>
          <p className='fs-16 lg:fs-18 leading-22 lg:leading-26'>
            {crianca.anos} anos
          </p>
        </div>
        <BotaoLink
          to={fichaDe('responsavel', crianca.id)}
          variante='suave'
          className='fs-16 ml-auto h-44 w-152 shrink-0 gap-13 rounded-full font-medium max-sm:w-44'
        >
          <span className='max-sm:sr-only'>Ver detalhes</span>
          <ChevronRight
            aria-hidden='true'
            className='size-19'
            strokeWidth={2.5}
          />
        </BotaoLink>
      </div>
    </Cartao>
  )
}
