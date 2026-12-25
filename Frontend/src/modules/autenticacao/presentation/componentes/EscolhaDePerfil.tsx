import perfilProf from '~/assets/avatar/perfil-prof.webp'
import perfilResp from '~/assets/avatar/perfil-resp.webp'
import { cx } from '~/shared/lib/cx'
import { Linhas } from '~/shared/ui'
import type { Erros } from '../../domain/validacao'

const perfis = [
  {
    valor: 'profissional',
    nome: 'Profissional',
    texto: ['Sou da área da saúde,', 'educação ou assistência.'],
    foto: perfilProf,
    fotoClassName: 'w-98',
    estilo: 'border-[#a8d3fa] bg-[linear-gradient(110deg,#f1f8ff,#eaf4ff)]',
    selecionado:
      'has-checked:border-primary has-checked:ring-2 has-checked:ring-primary',
  },
  {
    valor: 'responsavel',
    nome: 'Responsável',
    texto: ['Sou familiar ou cuidador', 'de uma criança com TEA.'],
    foto: perfilResp,
    fotoClassName: 'w-110',
    estilo: 'border-[#fce3b4] bg-[linear-gradient(110deg,#fffaf0,#fff6e6)]',
    selecionado:
      'has-checked:border-[#e29200] has-checked:ring-2 has-checked:ring-[#e29200]',
  },
] as const

export function EscolhaDePerfil({ erros }: { erros: Erros }) {
  return (
    <fieldset className='mt-18'>
      <legend className='fs-17.25 text-navy mb-12 leading-24 font-bold'>
        Qual é o seu perfil?
      </legend>
      <div className='grid gap-16 sm:grid-cols-2'>
        {perfis.map((p) => (
          <label
            key={p.valor}
            className={cx(
              'rd-13 hover:shadow-lift has-focus-visible:outline-primary relative flex min-h-96 items-center overflow-hidden border pl-8 transition transition-transform active:scale-98 has-focus-visible:outline-3 lg:min-h-121',
              p.estilo,
              p.selecionado,
            )}
          >
            <img
              src={p.foto}
              alt=''
              className={cx(
                'shrink-0 transition-transform duration-300',
                p.fotoClassName,
              )}
            />
            <span className='ml-14 pt-8 pb-6'>
              <span className='fs-18.25 text-navy block leading-26 font-bold'>
                {p.nome}
              </span>
              <span className='fs-16 mt-4 block leading-21.5'>
                <Linhas>{[...p.texto]}</Linhas>
              </span>
            </span>
            <input
              type='radio'
              id={`perfil-${p.valor}`}
              name='perfil'
              value={p.valor}
              className='accent-primary absolute top-18 right-17 size-23 outline-none'
            />
          </label>
        ))}
      </div>
      {erros['perfil-profissional'] && (
        <p
          role='alert'
          className='fs-14.5 text-rose mt-6'
        >
          {erros['perfil-profissional']}
        </p>
      )}
    </fieldset>
  )
}
