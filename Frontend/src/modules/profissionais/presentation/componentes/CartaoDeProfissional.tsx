import { Avatar, Cartao, Etiqueta } from '~/shared/ui'
import type { Conexao, Profissional } from '../../domain/profissional'
import { AcoesDaConexao } from './AcoesDaConexao'

export function CartaoDeProfissional({
  profissional,
  conexao,
}: {
  profissional: Conexao['profissional'] &
    Partial<Pick<Profissional, 'registro' | 'areas'>>
  conexao?: Conexao
}) {
  const { nome, profissao, registro, foto, areas = [] } = profissional
  return (
    <Cartao
      aria-label={nome}
      className='animate-surgir flex h-full flex-wrap items-center gap-x-14 gap-y-10 p-14'
    >
      <Avatar
        src={foto}
        className='size-60 lg:size-72'
      />
      <div className='min-w-180 flex-1'>
        <h3 className='fs-18 leading-23 break-words'>{nome}</h3>
        <p className='fs-15.5 leading-21'>
          {[profissao, registro].filter(Boolean).join(' · ')}
        </p>
        {conexao?.situacao === 'aceita' && (
          <p className='fs-15 leading-20 font-medium text-[#0b7f72]'>
            Vocês estão conectados
          </p>
        )}
      </div>
      <div className='flex flex-wrap gap-8'>
        <AcoesDaConexao
          profissional={profissional}
          conexao={conexao}
        />
      </div>
      {areas.length > 0 && (
        <ul
          aria-label='Áreas'
          className='flex w-full flex-wrap gap-8'
        >
          {areas.map((area) => (
            <li key={area}>
              <Etiqueta
                tom='azul'
                className='fs-14 h-28 px-12'
              >
                {area}
              </Etiqueta>
            </li>
          ))}
        </ul>
      )}
    </Cartao>
  )
}
