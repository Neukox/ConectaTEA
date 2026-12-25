import { Archive, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { fichaDe } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import { Avatar, Botao } from '~/shared/ui'
import { Painel } from '~/shared/ui/Painel'
import { useCriancasArquivadas } from '../../application/useArquivo'

/** Só aparece quando existe alguma criança arquivada. */
export function Arquivadas({ perfil }: { perfil: Perfil }) {
  const criancas = useCriancasArquivadas()
  const [aberta, setAberta] = useState(false)
  if (!criancas.length) return null
  return (
    <>
      <div className='mt-16 text-center'>
        <Botao
          variante='suave'
          className='fs-16 rd-13 h-46 gap-10 px-20'
          onClick={() => setAberta(true)}
        >
          <Archive
            aria-hidden='true'
            className='size-19'
          />
          Ver arquivadas ({criancas.length})
        </Botao>
      </div>
      {aberta && (
        <Painel
          titulo='Crianças arquivadas'
          subtitulo='A ficha continua aberta para leitura.'
          aoFechar={() => setAberta(false)}
        >
          <ul className='grid gap-8 pt-4'>
            {criancas.map(({ id, nome, idade, foto }) => (
              <li key={id}>
                <Link
                  to={fichaDe(perfil, id)}
                  className='rd-16 border-line hover:border-primary flex items-center gap-13 border p-10 transition-colors'
                >
                  <Avatar
                    src={foto}
                    className='size-50'
                  />
                  <span className='min-w-0 flex-1'>
                    <span className='fs-16.5 text-navy block leading-21 font-semibold'>
                      {nome}
                    </span>
                    <span className='fs-15 leading-20'>{idade}</span>
                  </span>
                  <ChevronRight
                    aria-hidden='true'
                    className='text-primary size-20'
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Painel>
      )}
    </>
  )
}
