import {
  BookOpen,
  Cake,
  House,
  IdCard,
  Mars,
  Pencil,
  UserRound,
  Venus,
} from 'lucide-react'
import { chamar } from '~/shared/lib/chamar'
import { cx } from '~/shared/lib/cx'
import {
  Avatar,
  Botao,
  Cartao,
  Etiqueta,
  Selo,
  type Icone,
  type Tom,
} from '~/shared/ui'
import { anosPorExtenso } from '../../domain/crianca'
import type { FichaDaEquipe } from '../../domain/ficha'

const iconeDoGenero: Record<string, Icone> = {
  Masculino: Mars,
  Feminino: Venus,
}

const resumoDe = (
  f: FichaDaEquipe,
): Array<{
  valor: string
  rotulo: string
  icone: Icone
  tom: Tom
  largura: string
}> => [
  {
    valor: anosPorExtenso(f.anos),
    rotulo: 'Idade',
    icone: Cake,
    tom: 'azul',
    largura: 'lg:min-w-max lg:shrink-50 lg:basis-135',
  },
  {
    valor: f.genero,
    rotulo: 'Gênero',
    icone: iconeDoGenero[f.genero] ?? UserRound,
    tom: 'azul',
    largura: 'lg:min-w-max lg:shrink-50 lg:basis-155',
  },
  {
    valor: f.serie,
    rotulo: 'Escolaridade',
    icone: BookOpen,
    tom: 'ambar',
    largura: 'lg:min-w-0',
  },
  {
    // A sigla do estado nunca fica sozinha na linha de baixo.
    valor: f.cidade.replace(' - ', '\u00a0-\u00a0'),
    rotulo: 'Localização',
    icone: House,
    tom: 'roxo',
    largura: 'lg:min-w-0',
  },
]

export function ResumoDaCrianca({
  ficha,
  aoAbrirPassaporte,
  aoEditar,
}: {
  ficha: FichaDaEquipe
  /** Ausente quando a família ainda não montou o passaporte. */
  aoAbrirPassaporte?: () => void
  aoEditar: () => void
}) {
  return (
    <Cartao
      aria-label='Resumo da criança'
      data-treino='resumo-da-crianca'
      className='animate-surgir relative flex items-center gap-x-14 gap-y-10 p-14 lg:h-154 lg:gap-0 lg:pt-0 lg:pb-3 lg:pl-17'
    >
      <Avatar
        src={ficha.foto}
        className='size-72 lg:size-124'
      />
      <div className='lg:ml-26'>
        <h1 className='fs-22 lg:fs-30.5 leading-27 lg:leading-37'>
          {ficha.nome}
        </h1>
        <p className='fs-15.5 lg:fs-17.75 leading-22 lg:leading-27'>
          {anosPorExtenso(ficha.anos)}&nbsp; • &nbsp;{ficha.nascimento}
        </p>
        <div className='fs-14 lg:fs-15.25 mt-5 flex flex-wrap gap-6 lg:mt-13 lg:gap-12'>
          {ficha.diagnostico && (
            <Etiqueta
              tom='azul'
              className='h-28 px-11 lg:h-34 lg:px-16'
            >
              {ficha.diagnostico}
            </Etiqueta>
          )}
          <Etiqueta
            tom='teal'
            className='h-28 px-11 lg:h-34 lg:px-15'
          >
            {ficha.status}
          </Etiqueta>
          {ficha.escola && (
            <Etiqueta
              tom='roxo'
              className='h-34 px-16 max-lg:hidden'
            >
              {ficha.escola}
            </Etiqueta>
          )}
        </div>
      </div>
      <ul className='lg:border-line hidden lg:absolute lg:top-29 lg:right-18 lg:left-611 lg:flex lg:h-101 lg:flex-nowrap lg:items-start lg:border-l lg:pt-45 lg:pl-20'>
        {resumoDe(ficha)
          .filter((r) => r.valor)
          .map((r) => (
            <li
              key={r.rotulo}
              className={cx('flex min-w-150 lg:pr-16 lg:last:pr-0', r.largura)}
            >
              <Selo
                tom={r.tom}
                icone={r.icone}
                className='mt-1 size-43 shrink-0'
                strokeWidth={2}
              />
              <div className='ml-12 flex min-w-0 flex-col'>
                <span className='fs-14.5 order-2 leading-21'>{r.rotulo}</span>
                <span className='fs-15.75 text-navy pt-1 pb-2 leading-20 font-semibold'>
                  {r.valor}
                </span>
              </div>
            </li>
          ))}
      </ul>
      {ficha.podeEditar && (
        <Botao
          variante='suave'
          className='fs-15.5 rd-12 h-39 w-150 gap-13 max-lg:hidden lg:absolute lg:top-18 lg:right-18'
          onClick={aoEditar}
        >
          <Pencil
            aria-hidden='true'
            className='size-18'
          />
          Editar perfil
        </Botao>
      )}
      {aoAbrirPassaporte && (
        <Botao
          variante='suave'
          aria-label={`Ler o passaporte ${chamar(ficha).do}`}
          className='fs-15.5 rd-12 ml-auto h-44 shrink-0 gap-10 px-14 max-sm:w-44 max-sm:px-0 lg:absolute lg:top-18 lg:right-178 lg:h-39 lg:w-140'
          onClick={aoAbrirPassaporte}
        >
          <IdCard
            aria-hidden='true'
            className='size-20'
          />
          <span className='max-sm:hidden'>Passaporte</span>
        </Botao>
      )}
    </Cartao>
  )
}
