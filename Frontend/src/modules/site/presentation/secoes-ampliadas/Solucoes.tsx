import { ArrowRight, Check } from 'lucide-react'
import arteProf from '~/assets/art/profissional.webp'
import arteResp from '~/assets/art/responsavel.webp'
import fundo from '~/assets/bg/solucoes.webp'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { BotaoLink, Linhas } from '~/shared/ui'
import { Quadro } from './Quadro'

export function Solucoes() {
  return (
    <Quadro
      id='para-quem-e'
      fundo={fundo}
      className='lg:pt-115 lg:pr-42 lg:pl-49'
    >
      <h2
        id='para-quem-e-titulo'
        className='fs-34 lg:fs-66.5 leading-[1.12] font-extrabold tracking-[-0.022em] lg:pl-31 lg:leading-78'
      >
        Soluções para{' '}
        <span className='texto-degrade bg-[linear-gradient(90deg,#0a35ea,#0a5cff)]'>
          cada jornada
        </span>
      </h2>
      <p className='fs-18.5 lg:fs-31 mt-10 leading-[1.35] lg:mt-9 lg:pl-31'>
        O ConectaTEA foi criado para apoiar todos que fazem parte dessa
        história.
      </p>
      <div className='mt-28 grid gap-24 lg:mt-39 lg:grid-cols-[773fr_780fr] lg:gap-28'>
        <article className='rd-30 animate-surgir shadow-card relative overflow-hidden border-2 border-white bg-[linear-gradient(110deg,#e7f6fe,#ecf6fe_45%,#e8f6fe)] p-22 lg:h-608 lg:p-0'>
          <img
            src={arteProf}
            alt=''
            className='mx-auto w-230 lg:absolute lg:top-15 lg:left-0 lg:w-308'
          />
          <div className='mt-18 lg:mt-0 lg:pt-28 lg:pl-319'>
            <h3 className='fs-27 lg:fs-43.5 leading-[1.4] font-extrabold tracking-[-0.03em]'>
              Para{' '}
              <span className='texto-degrade bg-[linear-gradient(90deg,#0a35ea,#0a55ff)]'>
                profissionais
              </span>
            </h3>
            <p className='fs-18.5 lg:fs-25.25 mt-10 leading-[1.35] lg:mt-9 lg:pl-3 lg:leading-32'>
              <Linhas>
                {[
                  'Organize atendimentos, acompanhe',
                  'o progresso das crianças e colabore',
                  'com as famílias de forma segura',
                  'e eficiente.',
                ]}
              </Linhas>
            </p>
            <Lista
              cor='bg-[#1cc7a2]'
              className='lg:mt-25 lg:gap-7 lg:pl-13'
              itens={[
                ['Gestão de sessões e anotações'],
                ['Acompanhamento de metas', 'e evolução'],
                ['Compartilhamento de informações', 'com a equipe'],
                ['Recursos e materiais de apoio'],
              ]}
            />
            <BotaoLink
              to={rotas.prof.dashboard}
              className='group fs-18 lg:fs-23 rd-22 mt-22 h-60 w-full gap-21 !font-medium lg:absolute lg:top-493 lg:left-309 lg:mt-0 lg:h-69 lg:w-438'
            >
              Conheça a solução profissional
              <ArrowRight
                aria-hidden='true'
                className='size-32 transition-transform group-hover:translate-x-4'
              />
            </BotaoLink>
          </div>
        </article>
        <article className='rd-30 atraso-1 animate-surgir shadow-card relative overflow-hidden border-2 border-white bg-[linear-gradient(110deg,#fef8e5,#fffaee_50%,#fef8e8)] p-22 lg:h-608 lg:p-0'>
          <img
            src={arteResp}
            alt=''
            className='mx-auto w-230 lg:absolute lg:top-11 lg:left-1 lg:w-310'
          />
          <div className='mt-18 lg:mt-0 lg:pt-34 lg:pl-326'>
            <h3 className='fs-27 lg:fs-43.5 leading-[1.4] font-extrabold tracking-[-0.03em]'>
              Para{' '}
              <span className='text-[#c26a00] lg:text-[#f59a00]'>
                responsáveis
              </span>
            </h3>
            <p className='fs-18.5 lg:fs-25 mt-10 leading-[1.35] lg:mt-9 lg:leading-33'>
              <Linhas>
                {[
                  'Acompanhe o desenvolvimento do',
                  'seu filho, participe ativamente e tenha',
                  'mais segurança em cada etapa.',
                ]}
              </Linhas>
            </p>
            <Lista
              cor='bg-[#f9b62c]'
              className='lg:mt-38 lg:gap-18.75 lg:pl-8'
              itens={[
                ['Acompanhe o progresso em tempo real'],
                ['Receba orientações dos profissionais'],
                ['Registre observações do dia a dia'],
                ['Acesse recursos e conteúdos confiáveis'],
              ]}
            />
            <BotaoLink
              to={rotas.resp.dashboard}
              variante='contorno'
              className='group fs-18 lg:fs-23 rd-22 mt-22 h-60 w-full gap-20 !border-2 !border-[#3d8bff] !font-medium lg:absolute lg:top-493 lg:left-311 lg:mt-0 lg:h-69 lg:w-441'
            >
              Conheça a solução para famílias
              <ArrowRight
                aria-hidden='true'
                className='size-32 transition-transform group-hover:translate-x-4'
              />
            </BotaoLink>
          </div>
        </article>
      </div>
    </Quadro>
  )
}

function Lista({
  itens,
  cor,
  className,
}: {
  itens: string[][]
  cor: string
  className?: string
}) {
  return (
    <ul className={cx('mt-18 grid gap-13', className)}>
      {itens.map((linhas) => (
        <li
          key={linhas[0]}
          className='fs-18 lg:fs-22.5 flex items-center gap-15 leading-[1.38] tracking-[-0.035em]'
        >
          <span
            aria-hidden='true'
            className={cx(
              'grid size-34 shrink-0 place-items-center rounded-full text-white',
              cor,
            )}
          >
            <Check
              className='size-23'
              strokeWidth={3.2}
            />
          </span>
          <span>
            <Linhas>{linhas}</Linhas>
          </span>
        </li>
      ))}
    </ul>
  )
}
