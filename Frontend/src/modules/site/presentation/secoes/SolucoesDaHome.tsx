import { ArrowRight, Check, UserRound } from 'lucide-react'
import arteProf from '~/assets/art/home-prof.webp'
import arteResp from '~/assets/art/home-resp.webp'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { BotaoLink, Linhas } from '~/shared/ui'
import { AbasMoveis } from '~/shared/ui/AbasMoveis'
import { GroupIcon } from '~/shared/ui/icones'
import { useAbas } from '~/shared/ui/useAbas'
import { Faixa } from '../componentes/Faixa'

const solucoes = [
  {
    titulo: 'Para profissionais',
    texto: [
      'Organize atendimentos, acompanhe o progresso',
      'das crianças e colabore com as famílias de forma',
      'segura e eficiente.',
    ],
    itens: [
      'Gestão de sessões e anotações',
      'Acompanhamento de metas e evolução',
      'Compartilhamento de informações com a equipe',
      'Recursos e materiais de apoio',
    ],
    acao: 'Conheça a solução profissional',
    para: `${rotas.homeAmpliada}#para-quem-e`,
    arte: arteProf,
    arteClassName: 'lg:left-6 lg:top-18 lg:w-210',
    estilo: 'bg-[linear-gradient(110deg,#e9f5fe,#eef7fe)]',
    conteudo: 'lg:pl-243',
    botao: 'lg:w-388 !border-2 !border-[#9cc2fa]',
    check: 'bg-[#cdf3ec]',
  },
  {
    titulo: 'Para responsáveis',
    texto: [
      'Acompanhe o desenvolvimento do seu filho,',
      'participe ativamente e tenha mais segurança',
      'em cada etapa.',
    ],
    itens: [
      'Acompanhe o progresso em tempo real',
      'Receba orientações dos profissionais',
      'Registre observações do dia a dia',
      'Acesse recursos e conteúdos confiáveis',
    ],
    acao: 'Conheça a solução para famílias',
    para: `${rotas.homeAmpliada}#para-quem-e`,
    arte: arteResp,
    arteClassName: 'lg:left-10 lg:top-18 lg:w-245',
    estilo: 'bg-[linear-gradient(110deg,#fef6e4,#fff8e7)]',
    conteudo: 'lg:pl-293',
    botao: 'lg:w-371 !border-2 !border-[#fbdc9c]',
    check: 'bg-[#efeadb]',
  },
]

/** As jornadas da família e do profissional. */
export function SolucoesDaHome() {
  const abas = useAbas<'0' | '1'>('0')
  return (
    <Faixa
      id='para-quem-e'
      titulo='Soluções para cada jornada'
      texto='O ConectaTEA foi criado para apoiar todos que fazem parte dessa história.'
      className='lg:h-560'
    >
      <AbasMoveis
        rotulo='Escolha o perfil'
        className='static mt-14 mb-0'
        abas={abas}
        itens={[
          { id: '0', rotulo: 'Profissionais', icone: UserRound },
          { id: '1', rotulo: 'Famílias', icone: GroupIcon },
        ]}
      />
      <div className='mt-12 grid gap-18 lg:mt-19 lg:-mr-0 lg:grid-cols-[757fr_758fr] lg:gap-24'>
        {solucoes.map((s, i) => (
          <article
            key={s.titulo}
            className={cx(
              'rd-22 relative overflow-hidden p-16 lg:h-422 lg:p-0 lg:pt-26',
              s.estilo,
              abas.em(i ? '1' : '0'),
            )}
          >
            <img
              src={s.arte}
              alt=''
              className={cx(
                'esmaecer-bordas mx-auto w-130 lg:absolute',
                s.arteClassName,
              )}
            />
            <div className={s.conteudo}>
              <h3 className='fs-21 lg:fs-29.5 leading-28 font-extrabold lg:leading-38'>
                {s.titulo}
              </h3>
              <p className='fs-16 lg:fs-20.25 mt-4 leading-[1.4] lg:mt-8 lg:leading-27.5'>
                <Linhas>{s.texto}</Linhas>
              </p>
              <ul className='mt-12 grid gap-6 lg:mt-15 lg:gap-10'>
                {s.itens.map((item) => (
                  <li
                    key={item}
                    className='fs-16 lg:fs-19 flex items-center gap-10 leading-22 lg:gap-14 lg:leading-29.5'
                  >
                    <span
                      aria-hidden='true'
                      className={cx(
                        'grid size-28 shrink-0 place-items-center rounded-full text-[#077e76]',
                        s.check,
                      )}
                    >
                      <Check
                        className='size-21'
                        strokeWidth={3.4}
                      />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <BotaoLink
                to={s.para}
                variante='contorno'
                className={cx(
                  'group fs-17.5 lg:fs-20.25 rd-16 mt-18 h-60 w-full gap-17 !font-medium lg:tracking-[-0.03em]',
                  s.botao,
                )}
              >
                {s.acao}
                <ArrowRight
                  aria-hidden='true'
                  className='size-23 transition-transform group-hover:translate-x-4'
                />
              </BotaoLink>
            </div>
          </article>
        ))}
      </div>
    </Faixa>
  )
}
