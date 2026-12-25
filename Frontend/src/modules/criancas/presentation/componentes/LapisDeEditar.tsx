import { Pencil } from 'lucide-react'

export const LapisDeEditar = ({ aoEditar }: { aoEditar: () => void }) => (
  <button
    type='button'
    onClick={aoEditar}
    aria-label='Editar informações da criança'
    className='text-primary grid size-36 place-items-center rounded-full bg-[#eaf4ff] hover:bg-[#d3e6ff]'
  >
    <Pencil
      aria-hidden='true'
      className='size-16'
    />
  </button>
)
