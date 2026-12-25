import { cx } from '~/shared/lib/cx'

const estiloBotao = {
  primario: 'bg-primary text-white hover:bg-primary-strong hover:shadow-lift',
  contorno:
    'border border-[#8dbbff] bg-white text-primary hover:border-primary hover:bg-[#f2f8ff]',
  teal: 'bg-[linear-gradient(100deg,#1b8b96,#12808b)] text-white hover:brightness-92 hover:shadow-lift',
  suave: 'bg-[#e6f1ff] text-primary-strong hover:bg-[#d6e8ff]',
  neutro:
    'border border-line bg-white text-ink hover:border-line-strong hover:bg-[#f7fbff]',
  perigo: 'border border-[#ffcdd3] bg-[#fff1f2] text-rose hover:bg-[#ffe3e6]',
} as const

export type VarianteBotao = keyof typeof estiloBotao

export function classeBotao(variante: VarianteBotao, className?: string) {
  return cx(
    'inline-flex items-center justify-center font-semibold whitespace-nowrap transition duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55',
    estiloBotao[variante],
    className,
  )
}
