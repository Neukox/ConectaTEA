/** Trilha que se preenche a cada lição. */
export function Estrelas({ total, feitas }: { total: number; feitas: number }) {
  return (
    <span
      aria-hidden='true'
      className='mt-8 flex gap-5'
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className='h-8 flex-1 overflow-hidden rounded-full bg-[#e3e9f7]'
        >
          {i < feitas && (
            <span
              className='animate-crescer block h-full origin-left rounded-full bg-[#12a698]'
              style={{ animationDelay: `${i * 120}ms` }}
            />
          )}
        </span>
      ))}
    </span>
  )
}
