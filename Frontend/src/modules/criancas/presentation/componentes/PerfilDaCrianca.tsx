import { IdCard } from 'lucide-react'
import { usePassaporte } from '~/modules/passaporte'
import { rotas } from '~/shared/config/rotas'
import { chamar } from '~/shared/lib/chamar'
import { Avatar, BotaoLink, Cartao, Etiqueta } from '~/shared/ui'
import { anosPorExtenso } from '../../domain/crianca'
import type { FichaDaFamilia } from '../../domain/ficha'

export function PerfilDaCrianca({ ficha }: { ficha: FichaDaFamilia }) {
  const temPassaporte = usePassaporte(ficha.id).some(
    ({ itens }) => itens.length > 0,
  )
  return (
    <Cartao
      aria-label={ficha.nome}
      data-treino='perfil-da-crianca'
      className='animate-surgir flex items-center gap-14 p-12 lg:h-193 lg:flex-nowrap lg:items-start lg:gap-18 lg:pt-13'
    >
      <Avatar
        src={ficha.foto}
        className='size-72 lg:size-127'
      />
      <div className='lg:mt-6'>
        <h2 className='fs-22 lg:fs-28.5 leading-27 lg:leading-36'>
          {ficha.nome}
        </h2>
        <p className='fs-15.5 lg:fs-17.75 leading-22 lg:leading-25'>
          {anosPorExtenso(ficha.anos)}&nbsp; •&nbsp; {ficha.nascimento}
        </p>
        <p className='mt-5 flex flex-wrap gap-6 lg:mt-13 lg:flex-nowrap lg:gap-10'>
          {ficha.diagnostico && (
            <Etiqueta
              tom='azul'
              className='fs-14.5 h-28 px-11 lg:h-32 lg:px-14'
            >
              {ficha.diagnostico}
            </Etiqueta>
          )}
          <Etiqueta
            tom='teal'
            className='fs-14.25 h-28 px-11 tracking-[-0.03em] lg:h-32 lg:px-14'
          >
            {ficha.status}
          </Etiqueta>
          {ficha.escola && (
            <Etiqueta
              tom='roxo'
              className='fs-14.5 h-32 px-15 max-lg:hidden'
            >
              {ficha.escola}
            </Etiqueta>
          )}
        </p>
      </div>
      {temPassaporte && (
        <BotaoLink
          to={rotas.resp.passaporte}
          variante='suave'
          aria-label={`Abrir o passaporte ${chamar(ficha).do}`}
          className='fs-15 rd-13 ml-auto h-44 shrink-0 gap-9 px-14 max-sm:w-44 max-sm:px-0 lg:mt-2 lg:mr-6'
        >
          <IdCard
            aria-hidden='true'
            className='size-20'
          />
          <span className='max-sm:hidden'>Passaporte</span>
        </BotaoLink>
      )}
    </Cartao>
  )
}
