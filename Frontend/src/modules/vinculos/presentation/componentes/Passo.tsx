import type { ReactNode } from 'react'

export function Passo({
  numero,
  titulo,
  children,
}: {
  numero: number
  titulo: string
  children: ReactNode
}) {
  return (
    <section className='flex gap-14 lg:gap-22'>
      <span
        aria-hidden='true'
        className='fs-19.5 grid size-39 shrink-0 place-items-center rounded-full bg-[#eadffd] font-semibold text-[#5a2fd0]'
      >
        {numero}
      </span>
      <div className='min-w-0 flex-1'>
        <h2 className='fs-18.75 leading-26 lg:mt-4'>{titulo}</h2>
        {children}
      </div>
    </section>
  )
}
