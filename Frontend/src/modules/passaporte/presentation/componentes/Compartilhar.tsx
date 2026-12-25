import {
  Check,
  Copy,
  EyeOff,
  School,
  Stethoscope,
  UsersRound,
} from 'lucide-react'
import { useState } from 'react'
import { cx } from '~/shared/lib/cx'
import { Botao, type Icone } from '~/shared/ui'
import { Painel } from '~/shared/ui/Painel'
import { useCriarLink, usePassaporte } from '../../application/usePassaporte'
import type { Destino, LinkDoPassaporte } from '../../domain/passaporte'
import { secoes } from './secoes'

const destinos: Array<{ nome: Destino; icone: Icone }> = [
  { nome: 'Escola', icone: School },
  { nome: 'Novo profissional', icone: Stethoscope },
  { nome: 'Familiar ou cuidador', icone: UsersRound },
]
const prazos = [
  { dias: 1, rotulo: '1 dia' },
  { dias: 7, rotulo: '7 dias' },
  { dias: 30, rotulo: '30 dias' },
]

/** Duas escolhas, a conferência do que vai aparecer e o link pronto. */
export function Compartilhar({
  crianca,
  aoFechar,
  aoAbrir,
}: {
  /** Id da criança. */
  crianca: string
  aoFechar: () => void
  aoAbrir: (codigo: string) => void
}) {
  const passaporte = usePassaporte(crianca)
  const criarLink = useCriarLink(crianca)
  const [destino, setDestino] = useState<Destino>('Escola')
  const [dias, setDias] = useState(7)
  const [link, setLink] = useState<LinkDoPassaporte | null>(null)
  const [copiado, setCopiado] = useState(false)
  const partes = passaporte.filter((s) => s.itens.length)
  const visiveis = partes.filter((s) => s.visivel)

  async function copiar(texto: string) {
    try {
      await navigator.clipboard.writeText(texto)
      setCopiado(true)
    } catch {
      // Sem permissão para copiar, o código continua na tela para a pessoa selecionar.
    }
  }

  if (link) {
    const { codigo = '', endereco } = link
    return (
      <Painel
        titulo='Link criado!'
        subtitulo={`${link.destino}, até ${link.ate}`}
        aoFechar={aoFechar}
        largura='sm:max-w-500'
        rodape={
          <Botao
            className='fs-17 rd-15 h-54 w-full'
            onClick={() => aoAbrir(codigo)}
          >
            Ver a página de quem recebe
          </Botao>
        }
      >
        <div className='grid grid-cols-1 justify-items-center gap-14 py-8 text-center'>
          <span className='animate-confirmar grid size-70 place-items-center rounded-full bg-[#0b8a7f] text-white'>
            <Check
              aria-hidden='true'
              className='size-38'
              strokeWidth={3.2}
            />
          </span>
          <p className='fs-16 text-ink leading-22'>
            O acesso termina sozinho nessa data. Você também pode encerrar
            antes.
          </p>
          <p className='rd-15 border-line flex w-full items-center gap-8 border bg-[#f4f8ff] py-6 pr-6 pl-16'>
            <span className='fs-18 text-navy min-w-0 flex-1 truncate text-left font-semibold tracking-wide select-all'>
              {endereco ?? codigo}
            </span>
            <Botao
              variante='neutro'
              onClick={() => copiar(endereco ?? codigo)}
              className='fs-15 rd-12 h-46 gap-8 px-14'
            >
              {copiado ? (
                <Check
                  aria-hidden='true'
                  className='text-teal-strong size-18'
                />
              ) : (
                <Copy
                  aria-hidden='true'
                  className='size-18'
                />
              )}
              <span aria-live='polite'>
                {copiado
                  ? 'Copiado'
                  : endereco
                    ? 'Copiar link'
                    : 'Copiar código'}
              </span>
            </Botao>
          </p>
          <p className='fs-14.5 leading-20'>
            {endereco
              ? 'Copie agora e envie por mensagem. Por segurança, o link não aparece de novo depois.'
              : 'Nesta demonstração o código não abre fora daqui. Na versão final, ele vira um link para enviar por mensagem.'}
          </p>
        </div>
      </Painel>
    )
  }

  return (
    <Painel
      titulo='Enviar passaporte'
      subtitulo='Escolha para quem e por quanto tempo.'
      aoFechar={aoFechar}
      largura='sm:max-w-560'
      rodape={
        <Botao
          disabled={!visiveis.length}
          className='fs-17 rd-15 h-54 w-full'
          onClick={() => criarLink({ destino, dias }, setLink)}
        >
          Criar link
        </Botao>
      }
    >
      <fieldset>
        <legend className='fs-15.5 text-navy font-semibold'>Para quem?</legend>
        <div className='mt-8 grid grid-cols-3 gap-8'>
          {destinos.map((d) => (
            <button
              key={d.nome}
              type='button'
              aria-pressed={destino === d.nome}
              onClick={() => setDestino(d.nome)}
              className={cx(
                'fs-15 rd-16 text-navy flex min-h-88 flex-col items-center justify-center gap-7 border-2 px-6 leading-18 font-semibold transition-colors',
                destino === d.nome
                  ? 'border-primary bg-[#eaf3ff]'
                  : 'border-line hover:border-[#a9c5f3]',
              )}
            >
              <d.icone className='text-primary size-27' />
              {d.nome}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className='mt-16'>
        <legend className='fs-15.5 text-navy font-semibold'>
          Por quanto tempo?
        </legend>
        <div className='mt-8 grid grid-cols-3 gap-8'>
          {prazos.map((p) => (
            <button
              key={p.dias}
              type='button'
              aria-pressed={dias === p.dias}
              onClick={() => setDias(p.dias)}
              className={cx(
                'fs-16 rd-14 text-navy h-50 border-2 font-semibold transition-colors',
                dias === p.dias
                  ? 'border-primary bg-[#eaf3ff]'
                  : 'border-line hover:border-[#a9c5f3]',
              )}
            >
              {p.rotulo}
            </button>
          ))}
        </div>
      </fieldset>
      <h3 className='fs-15.5 mt-16 font-semibold'>O que vai aparecer</h3>
      <ul className='mt-8 grid gap-6 sm:grid-cols-2'>
        {partes.map((s) => (
          <li
            key={s.id}
            className={cx(
              'fs-15.5 flex items-center gap-9 leading-21',
              s.visivel ? 'text-ink' : 'text-body',
            )}
          >
            {s.visivel ? (
              <Check
                aria-hidden='true'
                className='text-teal-strong size-19 shrink-0'
                strokeWidth={3}
              />
            ) : (
              <EyeOff
                aria-hidden='true'
                className='size-19 shrink-0'
              />
            )}
            <span>
              {secoes[s.id].titulo}
              {!s.visivel && ' (não aparece)'}
            </span>
          </li>
        ))}
      </ul>
    </Painel>
  )
}
