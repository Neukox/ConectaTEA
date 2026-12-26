import { MessageCircleHeart } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Botao, Cartao, Selo } from '~/shared/ui'
import { Confirmar } from '~/shared/ui/Confirmar'
import { useAviso } from '~/shared/ui/useAviso'
import { useApagarRecado, useDeixarRecado } from '../../application/useMissoes'
import { MAXIMO_DO_RECADO, type Missao, type Recado } from '../../domain/missao'
import { ListaDeRecados } from './ListaDeRecados'

/** A família conta quantas coisas quiser; cada envio vira um recado, e os anteriores ficam. */
export function ContarAlgo({ missao }: { missao: Missao }) {
  const deixarRecado = useDeixarRecado(missao.id)
  const { apagar, ocupado } = useApagarRecado(missao.id)
  const avisar = useAviso()
  const [texto, setTexto] = useState('')
  const [apagando, setApagando] = useState<Recado | null>(null)
  const { recados } = missao

  function enviar(e: FormEvent) {
    e.preventDefault()
    deixarRecado(texto.trim(), () => {
      // Quem já começou o próximo recado enquanto este era enviado não perde o que escreveu.
      setTexto((agora) => (agora === texto ? '' : agora))
      avisar('Recado enviado para a equipe.')
    })
  }

  return (
    <Cartao className='atraso-3 animate-surgir px-16 pt-14 pb-16 lg:px-20'>
      <form onSubmit={enviar}>
        <label
          htmlFor='recado'
          className='fs-18.25 text-navy flex items-center gap-12 leading-24 font-bold'
        >
          <Selo
            icone={MessageCircleHeart}
            tom='roxo'
            className='size-40'
          />
          {recados.length
            ? 'Quer contar mais alguma coisa?'
            : 'Quer contar algo?'}
        </label>
        {recados.length > 0 && (
          <ListaDeRecados
            recados={recados}
            aoApagar={setApagando}
            className='mt-12'
          />
        )}
        <textarea
          id='recado'
          value={texto}
          maxLength={MAXIMO_DO_RECADO}
          onChange={(e) => setTexto(e.target.value)}
          placeholder='Opcional. Ex.: hoje apontou para a banana.'
          className='fs-16 rd-13 text-ink mt-10 block h-84 w-full resize-y border border-[#c3cfec] bg-white px-14 py-10 leading-22'
        />
        <Botao
          type='submit'
          variante='suave'
          disabled={!texto.trim() || ocupado}
          className='fs-16 rd-13 mt-10 h-48 w-full'
        >
          Enviar recado
        </Botao>
      </form>
      {apagando && (
        <Confirmar
          pergunta='Apagar este recado?'
          detalhe='A equipe deixa de ver, e não dá para recuperar.'
          sim='Apagar'
          ocupado={ocupado}
          aoConfirmar={() =>
            apagar(apagando.id, () => {
              setApagando(null)
              avisar('Recado apagado.')
            })
          }
          aoVoltar={() => setApagando(null)}
        />
      )}
    </Cartao>
  )
}
