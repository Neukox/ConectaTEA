import {
  ArrowRight,
  GraduationCap,
  Stethoscope,
  UsersRound,
} from 'lucide-react'
import { useSimulacao } from '~/shared/application/simulacao'
import { CapiInterativo } from '~/shared/capi/CapiInterativo'
import type { Perfil } from '~/shared/domain/perfil'
import { cx } from '~/shared/lib/cx'
import { Botao, Cartao, type Icone } from '~/shared/ui'

const opcoes: Array<{
  perfil: Perfil
  titulo: string
  texto: string
  icone: Icone
  cor: string
}> = [
  {
    perfil: 'profissional',
    titulo: 'Sou profissional',
    texto: 'Agenda, metas e registros',
    icone: Stethoscope,
    cor: 'bg-primary text-white',
  },
  {
    perfil: 'responsavel',
    titulo: 'Sou da família',
    texto: 'Progresso e recados da equipe',
    icone: UsersRound,
    cor: 'bg-[#007f78] text-white',
  },
]

/** Convite para conhecer a plataforma por dentro, sem cadastro, guiado pelo Capi. */
export function Experimente() {
  const { abrir } = useSimulacao()
  return (
    <Cartao
      aria-labelledby='titulo-experimente'
      className='rd-26 animate-surgir mt-18 bg-[linear-gradient(105deg,#e4f1ff,#e3f8f5_70%,#eafaf6)] px-18 py-18 lg:mt-21 lg:flex lg:items-center lg:gap-34 lg:px-40 lg:py-14'
    >
      <div className='flex items-center gap-14 lg:contents'>
        <CapiInterativo
          gesto='acenar'
          className='w-120 shrink-0 self-end lg:-mb-14 lg:w-232'
        />
        <div className='min-w-0 lg:flex-1'>
          <p className='fs-15 lg:fs-17 text-teal-strong flex items-center gap-8 font-semibold'>
            <GraduationCap
              aria-hidden='true'
              className='size-22'
            />
            Tour de simulação, sem cadastro
          </p>
          <h2
            id='titulo-experimente'
            className='fs-22 lg:fs-34 mt-3 leading-[1.18] font-extrabold'
          >
            Veja como funciona, na prática
          </h2>
          <p className='fs-16 lg:fs-20 mt-6 leading-[1.4]'>
            O Capi mostra as telas de verdade, passo a passo, com dados
            fictícios.
          </p>
        </div>
      </div>
      <div className='mt-16 grid gap-10 sm:grid-cols-2 lg:mt-0 lg:w-640'>
        {opcoes.map((o) => (
          <Botao
            key={o.perfil}
            variante='neutro'
            onClick={() => abrir(o.perfil)}
            className='group rd-20 eleva h-auto min-h-84 !justify-start gap-14 px-16 py-12 text-left !whitespace-normal lg:min-h-110'
          >
            <span
              className={cx(
                'grid size-50 shrink-0 place-items-center rounded-full',
                o.cor,
              )}
              aria-hidden='true'
            >
              <o.icone className='size-27' />
            </span>
            <span className='min-w-0 flex-1'>
              <span className='fs-18 lg:fs-20 text-navy block leading-25 font-bold'>
                {o.titulo}
              </span>
              <span className='fs-15 lg:fs-16 text-body block leading-20 font-normal'>
                {o.texto}
              </span>
            </span>
            <ArrowRight
              aria-hidden='true'
              className='text-primary size-22 shrink-0 transition-transform group-hover:translate-x-4'
            />
          </Botao>
        ))}
      </div>
    </Cartao>
  )
}
