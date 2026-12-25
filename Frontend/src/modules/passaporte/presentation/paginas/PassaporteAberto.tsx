import { ArrowLeft, CalendarClock, LinkIcon, ShieldCheck } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router'
import lucas from '~/assets/avatar/lucas.webp'
import { Capi } from '~/shared/capi/Capi'
import { rotas } from '~/shared/config/rotas'
import { LinkPular } from '~/shared/layout/LinkPular'
import { Marca } from '~/shared/layout/Marca'
import { useTitulo } from '~/shared/lib/useTitulo'
import { Avatar, BotaoLink } from '~/shared/ui'
import { useLinks, usePassaporte } from '../../application/usePassaporte'
import { Folha } from '../componentes/Folha'

/** O que a escola ou um novo profissional abre pelo link: sem conta e só com o que foi liberado. */
export function PassaporteAberto() {
  const { codigo } = useParams()
  const { links } = useLinks()
  const passaporte = usePassaporte()
  const { state } = useLocation() as { state: { previa?: boolean } | null }
  const link = links.find((l) => l.codigo === codigo)
  useTitulo(link ? 'Passaporte do Lucas' : 'Passaporte indisponível')

  return (
    <div className='min-h-dvh bg-[linear-gradient(180deg,#e4f2ff,#f6fbff_28rem)]'>
      <LinkPular />
      {state?.previa && (
        <p className='fs-15 bg-navy flex flex-wrap items-center justify-center gap-x-16 px-16 py-4 text-center text-white'>
          Você está vendo a página de quem recebe o link.
          <Link
            to={rotas.resp.passaporte}
            className='inline-flex min-h-40 items-center gap-7 font-semibold underline underline-offset-3'
          >
            <ArrowLeft
              aria-hidden='true'
              className='size-17'
            />
            Voltar para editar
          </Link>
        </p>
      )}
      <div className='mx-auto max-w-960 px-16 pb-40'>
        <header className='flex items-center justify-between py-14'>
          <Link
            to={rotas.home}
            aria-label='ConectaTEA, ir para o início'
            className='rd-12'
          >
            <Marca
              simboloClassName='size-38'
              textoClassName='fs-21 ml-7'
            />
          </Link>
          <span className='fs-15 text-teal-strong font-semibold'>
            Passaporte
          </span>
        </header>
        <main
          id='conteudo'
          tabIndex={-1}
          className='outline-none'
        >
          {link ? (
            <>
              <div className='cartao rd-26 animate-surgir flex items-center gap-16 px-18 py-18 sm:gap-24 sm:px-28 sm:py-24'>
                <Avatar
                  src={lucas}
                  className='size-92 sm:size-124'
                />
                <div className='min-w-0'>
                  <h1 className='fs-27 sm:fs-36 leading-32 sm:leading-42'>
                    Oi, eu sou o Lucas!
                  </h1>
                  <p className='fs-17 sm:fs-19 mt-4 leading-24'>
                    Tenho 8 anos. Isto aqui ajuda você a me conhecer melhor.
                  </p>
                </div>
              </div>
              <Folha
                passaporte={passaporte}
                className='mt-14'
              />
              <ul className='fs-15 mt-16 grid gap-8 leading-21'>
                <li className='flex gap-9'>
                  <ShieldCheck
                    aria-hidden='true'
                    className='text-teal-strong size-20 shrink-0'
                  />
                  Compartilhado por Mariana, mãe do Lucas. Use só para cuidar
                  dele e não repasse.
                </li>
                <li className='flex gap-9'>
                  <CalendarClock
                    aria-hidden='true'
                    className='text-primary-strong size-20 shrink-0'
                  />
                  Este acesso termina em {link.ate}.
                </li>
              </ul>
              <section
                aria-labelledby='conheca'
                className='rd-26 mt-28 flex items-center gap-18 overflow-hidden bg-[linear-gradient(105deg,#dcedff,#dcf6f1)] px-18 pt-18 sm:px-28'
              >
                <div className='min-w-0 flex-1 pb-20'>
                  <h2
                    id='conheca'
                    className='fs-21 sm:fs-24 leading-27 sm:leading-30'
                  >
                    O cuidado continua depois da sessão
                  </h2>
                  <p className='fs-16 text-ink mt-6 leading-22'>
                    Você trabalha com crianças autistas? O ConectaTEA aproxima
                    família, escola e profissionais.
                  </p>
                  <BotaoLink
                    to={rotas.home}
                    className='fs-16 rd-14 mt-14 h-50 px-22'
                  >
                    Conhecer o ConectaTEA
                  </BotaoLink>
                </div>
                <Capi
                  gesto='acenar'
                  className='w-170 shrink-0 self-end max-sm:hidden'
                />
              </section>
            </>
          ) : (
            <div className='cartao rd-26 mt-20 grid justify-items-center gap-14 px-20 py-40 text-center'>
              <span className='text-primary grid size-72 place-items-center rounded-full bg-[#eaf3ff]'>
                <LinkIcon
                  aria-hidden='true'
                  className='size-34'
                />
              </span>
              <h1 className='fs-26 leading-32'>
                Este passaporte não está mais disponível
              </h1>
              <p className='fs-17 max-w-520 leading-24'>
                O acesso terminou ou foi encerrado pela família. Se você ainda
                precisa dele, peça um novo link a quem enviou.
              </p>
              <BotaoLink
                to={rotas.home}
                variante='contorno'
                className='fs-16 rd-14 h-50 px-22'
              >
                Conhecer o ConectaTEA
              </BotaoLink>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
