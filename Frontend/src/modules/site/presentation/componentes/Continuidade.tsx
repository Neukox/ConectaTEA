import { ArrowRight, ChartSpline, HousePlus, IdCard } from 'lucide-react'
import { useTreino } from '~/modules/treinamento'
import { cx } from '~/shared/lib/cx'
import { Botao, Cartao, Selo, type Icone, type Tom } from '~/shared/ui'

const partes: Array<{
  titulo: string
  texto: string
  exemplo: string
  acao: string
  licao: string
  icone: Icone
  tom: Tom
  fundo: string
}> = [
  {
    titulo: 'Gráficos que se explicam',
    texto:
      'O Capi conta em frases simples o que os números mostram, para a equipe e para a família.',
    exemplo: '“O avanço mais visível foi em comunicação.”',
    acao: 'Ver uma explicação',
    licao: 'prof-interpretar',
    icone: ChartSpline,
    tom: 'azul',
    fundo: 'bg-[#eef6ff]',
  },
  {
    titulo: 'Missão da semana',
    texto:
      'O profissional envia uma atividade curta. A família responde como foi com um toque.',
    exemplo: '“Hoje escolheu o lanche com ajuda.”',
    acao: 'Responder uma missão',
    licao: 'resp-missao',
    icone: HousePlus,
    tom: 'teal',
    fundo: 'bg-[#e9f9f6]',
  },
  {
    titulo: 'Passaporte da criança',
    texto:
      'O que acalma, o que incomoda e como ajudar, em um link que a família encerra quando quiser.',
    exemplo: '“Avise antes de trocar de atividade.”',
    acao: 'Montar um passaporte',
    licao: 'resp-passaporte',
    icone: IdCard,
    tom: 'roxo',
    fundo: 'bg-[#f6f1ff]',
  },
]

/** A promessa do ConectaTEA e as três partes que a cumprem, cada uma pronta para experimentar. */
export function Continuidade() {
  const { comecar } = useTreino()
  return (
    <Cartao
      id='depois-da-sessao'
      aria-labelledby='titulo-continuidade'
      className='rd-26 animate-surgir mt-18 px-18 pt-20 pb-20 lg:mt-21 lg:px-40 lg:pt-30 lg:pb-34'
    >
      <h2
        id='titulo-continuidade'
        className='fs-26 lg:fs-38 leading-[1.18] font-extrabold lg:text-center'
      >
        O cuidado continua depois da sessão
      </h2>
      <p className='fs-16.5 lg:fs-21 mt-6 leading-[1.4] lg:text-center'>
        Em casa, na escola e com cada novo profissional.
      </p>
      <ul className='mt-18 grid gap-12 md:grid-cols-3 lg:mt-26 lg:gap-22'>
        {partes.map((p) => (
          <li
            key={p.licao}
            className={cx('rd-22 flex flex-col p-18 lg:p-26', p.fundo)}
          >
            <div className='flex items-center gap-14 md:block'>
              <Selo
                icone={p.icone}
                tom={p.tom}
                className='size-54 !bg-white lg:size-68'
              />
              <h3 className='fs-19 lg:fs-24 leading-[1.25] font-bold md:mt-14'>
                {p.titulo}
              </h3>
            </div>
            <p className='fs-16 lg:fs-18.5 text-ink mt-10 leading-[1.42]'>
              {p.texto}
            </p>
            <p className='fs-15.5 lg:fs-17.5 text-navy mt-10 mb-16 leading-[1.4] font-semibold'>
              {p.exemplo}
            </p>
            <Botao
              variante='neutro'
              onClick={() => comecar(p.licao)}
              className='group fs-16 lg:fs-17.5 rd-14 text-primary-strong mt-auto min-h-50 w-full gap-10 px-12 lg:min-h-56'
            >
              {p.acao}
              <ArrowRight
                aria-hidden='true'
                className='size-20 transition-transform group-hover:translate-x-3'
              />
            </Botao>
          </li>
        ))}
      </ul>
    </Cartao>
  )
}
