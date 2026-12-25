import { Lock, ShieldCheck, UsersRound } from 'lucide-react'
import fundoCapi from '~/assets/bg/app-resp.webp'
import brilhos from '~/assets/decor/brilhos-resp.webp'
import coracao from '~/assets/decor/coracao-resp.webp'
import { Capi } from '~/shared/capi/Capi'
import { Linhas, type Icone } from '~/shared/ui'
import { LightbulbIcon } from '~/shared/ui/icones'

const garantias: Array<{ icone: Icone; texto: string[] }> = [
  {
    icone: ShieldCheck,
    texto: [
      'Use o código de vínculo ou o QR Code',
      'gerado pelo profissional responsável.',
    ],
  },
  {
    icone: UsersRound,
    texto: ['Somente pessoas autorizadas podem', 'realizar o vínculo.'],
  },
  {
    icone: Lock,
    texto: [
      'As informações são protegidas e',
      'seguem a Lei Geral de Proteção de',
      'Dados (LGPD).',
    ],
  },
]

export function QuemPodeVincular({ crianca }: { crianca?: string }) {
  return (
    <aside
      aria-labelledby='quem-pode-vincular'
      className='cartao rd-22 atraso-2 animate-surgir relative self-start overflow-hidden bg-[#e9f6fe] lg:h-722'
    >
      <div
        className='relative h-191 bg-cover bg-right-top max-lg:hidden'
        style={{ backgroundImage: `url(${fundoCapi})` }}
      >
        <span className='absolute right-112 bottom-0 h-182 overflow-hidden'>
          <Capi
            gesto='acenar'
            className='w-210'
          />
        </span>
        <img
          src={brilhos}
          alt=''
          className='absolute top-52 left-62 hidden w-52 -scale-x-100 rotate-6 sm:block'
        />
        <img
          src={coracao}
          alt=''
          className='absolute top-14 right-69 hidden w-66 sm:block'
        />
      </div>
      <div className='rd-22 relative -mt-1 bg-white/90 px-20 pt-18 pb-16 lg:px-18'>
        <h2
          id='quem-pode-vincular'
          className='fs-23.75 leading-29.25 lg:pl-15'
        >
          <Linhas>
            {['Apenas pessoas autorizadas', 'podem vincular uma criança']}
          </Linhas>
        </h2>
        <p className='fs-17.5 mt-12 leading-22 lg:pl-15'>
          <Linhas>
            {[
              `O vínculo garante que as informações ${crianca ? `de ${crianca}` : 'da criança'}`,
              'sejam compartilhadas de forma segura apenas',
              'com pessoas autorizadas pelo responsável e',
              'pelo profissional.',
            ]}
          </Linhas>
        </p>
        <ul className='mt-17 grid gap-13 lg:pl-15'>
          {garantias.map((g) => (
            <li
              key={g.texto[0]}
              className='flex items-center gap-21'
            >
              <span
                aria-hidden='true'
                className='rd-15 grid size-53 shrink-0 place-items-center bg-[#e2effe] text-[#0b46e8]'
              >
                <g.icone
                  className='size-29'
                  strokeWidth={2}
                />
              </span>
              <p className='fs-15.75 leading-20'>
                <Linhas>{g.texto}</Linhas>
              </p>
            </li>
          ))}
        </ul>
        <div className='rd-18 mt-28 flex items-center gap-17 bg-[linear-gradient(110deg,#e1effe,#d3e7fe)] px-17 py-14 lg:h-102'>
          <span
            aria-hidden='true'
            className='grid size-56 shrink-0 place-items-center rounded-full bg-white'
          >
            <LightbulbIcon className='size-42' />
          </span>
          <div>
            <h3 className='fs-17 leading-23'>Dica do Capi</h3>
            <p className='fs-15.75 mt-3 leading-21'>
              <Linhas>
                {[
                  'Em caso de dúvidas, converse com o',
                  'profissional responsável pela criança.',
                ]}
              </Linhas>
            </p>
          </div>
        </div>
      </div>
    </aside>
  )
}
