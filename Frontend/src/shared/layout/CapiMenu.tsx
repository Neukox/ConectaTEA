import { useState } from 'react'
import logo from '~/assets/brand/logo.svg'
import brilhosConfig from '~/assets/decor/brilhos-config.webp'
import brilhosProf from '~/assets/decor/brilhos-prof.webp'
import { CapiInterativo } from '~/shared/capi/CapiInterativo'
import type { Perfil } from '~/shared/domain/perfil'
import { LightbulbIcon } from '~/shared/ui/icones'

/** Cada toque no Capi traz outra dica para o balão. */
const dicas = {
  profissional: [
    ['Terminou o atendimento?', 'Registre na hora, com', 'três toques.'],
    [
      'Só você lê as anotações',
      'privadas. Confira as fotos',
      'antes de salvar.',
    ],
    ['O botão de ajuda, lá em', 'cima, explica cada tela', 'para você.'],
  ],
  responsavel: [
    ['Prefere ouvir?', 'Abra uma anotação e', 'toque em “Ouvir”.'],
    ['O ponto azul mostra', 'o que você ainda', 'não leu.'],
    ['O botão de ajuda, lá', 'em cima, explica cada', 'tela para você.'],
  ],
}

function useDicas(perfil: keyof typeof dicas, primeira: string[]) {
  const [toque, setToque] = useState(0)
  const lista = [primeira, ...dicas[perfil]]
  return {
    linhas: lista[toque % lista.length]!,
    trocar: () => setToque((t) => t + 1),
  }
}

/** Capi do menu lateral, igual nos dois perfis. Sem `linhas`, aparece sem o balão. */
export function CapiDoMenu({
  perfil,
  linhas: primeira,
  icone = 'marca',
}: {
  perfil: Perfil
  linhas?: string[]
  icone?: 'marca' | 'lampada'
}) {
  const { linhas, trocar } = useDicas(perfil, primeira ?? [])
  if (!primeira)
    return (
      <div className='relative pb-24 pl-30'>
        <CapiInterativo className='w-168' />
        <img
          src={brilhosConfig}
          alt=''
          className='absolute -top-6 left-183 w-44'
        />
      </div>
    )
  return (
    <div className='pb-6'>
      <div className='rd-18 border-line relative mx-16 border bg-white/90 pt-19 pr-10 pb-12 pl-59 lg:ml-26 lg:min-h-118'>
        {icone === 'marca' ? (
          <img
            src={logo}
            alt=''
            className='absolute top-9 left-12 size-44 object-contain'
          />
        ) : (
          <LightbulbIcon className='absolute top-11 left-17 size-36' />
        )}
        <p className='fs-16.5 text-navy leading-22 font-bold whitespace-nowrap'>
          Oi, eu sou o Capi!
        </p>
        <p
          key={linhas[0]}
          className='fs-13.75 animate-surgir leading-19'
        >
          {linhas.join(' ')}
        </p>
        <span
          aria-hidden='true'
          className='border-line absolute -bottom-9 left-1/2 size-17 rotate-45 border-r border-b bg-white'
        />
      </div>
      <div className='relative mt-7 pl-30'>
        <CapiInterativo
          className='w-172'
          aoTocar={trocar}
        />
        <img
          src={brilhosProf}
          alt=''
          className='absolute top-3 left-192 w-42'
        />
      </div>
    </div>
  )
}
