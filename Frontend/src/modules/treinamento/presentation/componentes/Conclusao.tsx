import { ArrowRight } from 'lucide-react'
import { Capi } from '~/shared/capi/Capi'
import { usePreferencias } from '~/shared/lib/preferencias'
import { Botao } from '~/shared/ui'
import { Painel } from '~/shared/ui/Painel'
import { useNarracao } from '~/shared/voz/useNarracao'
import { despedida, licaoConcluida } from '../conteudo/falas'
import { licoes, type Licao } from '../conteudo/roteiros'
import { perfilDaLicao } from '../licoes'
import { ControlesDaFala, Legenda } from '../partes'
import { Estrelas } from './Estrelas'

export function Conclusao({
  licao,
  visita,
  feitas,
  aoComecar,
  aoFechar,
}: {
  licao: Licao
  visita: boolean
  feitas: string[]
  aoComecar: (id: string) => void
  aoFechar: () => void
}) {
  const perfil = perfilDaLicao(licao)
  const lista = licoes[perfil]
  const prontas = lista.filter((m) => feitas.includes(m.id)).length
  const depois = lista.slice(lista.indexOf(licao) + 1).concat(lista)
  const proxima = visita
    ? undefined
    : depois.find((m) => !feitas.includes(m.id))
  const { vozDoCapi } = usePreferencias()
  const fala = proxima ? licaoConcluida : despedida[perfil]
  const narracao = useNarracao(fala, { ligada: vozDoCapi })
  return (
    <Painel
      titulo={proxima ? 'Lição concluída!' : 'Treinamento concluído!'}
      subtitulo={
        proxima
          ? `Você completou “${licao.titulo}”.`
          : 'Você já conhece o principal.'
      }
      aoFechar={aoFechar}
      largura='sm:max-w-480'
      rodape={
        <div className='grid gap-8'>
          {proxima && (
            <Botao
              className='fs-17 rd-15 h-54 gap-10'
              onClick={() => aoComecar(proxima.id)}
            >
              Próxima: {proxima.titulo}
              <ArrowRight
                aria-hidden='true'
                className='size-21'
              />
            </Botao>
          )}
          <Botao
            variante={proxima ? 'neutro' : 'primario'}
            className='fs-16.5 rd-15 h-50'
            onClick={aoFechar}
          >
            {proxima ? 'Continuar depois' : 'Usar o ConectaTEA'}
          </Botao>
        </div>
      }
    >
      <span
        aria-hidden='true'
        className='pointer-events-none absolute inset-0 overflow-hidden'
      >
        {Array.from({ length: 16 }, (_, i) => (
          <span
            key={i}
            className='animate-papel absolute top-0 h-13 w-8 rounded-xs'
            style={{
              left: `${(i * 37 + 6) % 96}%`,
              background: ['#7fb6ff', '#5fd6c8', '#c3a2fb', '#ffcf7a'][i % 4],
              animationDelay: `${(i % 6) * 140}ms`,
            }}
          />
        ))}
      </span>
      <Capi
        fala
        gesto='festa'
        className='mx-auto w-200'
      />
      <p
        className='fs-17 mt-8 text-center leading-24 font-medium'
        aria-live='polite'
      >
        <Legenda
          texto={fala}
          palavras={narracao.palavras}
        />
      </p>
      <div className='mt-4 flex justify-center'>
        <ControlesDaFala narracao={narracao} />
      </div>
      <Estrelas
        total={lista.length}
        feitas={prontas}
      />
      <p className='fs-15.5 text-teal-strong mt-8 text-center font-semibold'>
        {prontas} de {lista.length} lições
      </p>
    </Painel>
  )
}
