import { FotoEditavel } from '~/shared/ui/FotoEditavel'
import { useAviso } from '~/shared/ui/useAviso'
import { useFotoDaCrianca } from '../../application/useCriancas'
import type { FotoNoCadastro } from '../../domain/cadastro'

/** A foto muda na hora, sem esperar o botão de salvar. */
export function FotoDaCrianca({
  crianca,
  nome,
  foto,
}: {
  crianca: string
  nome: string
  foto: FotoNoCadastro
}) {
  const { trocar, remover } = useFotoDaCrianca(crianca)
  const avisar = useAviso()
  return (
    <div className='flex flex-wrap items-center gap-x-18 gap-y-8 pt-4 pb-14'>
      <FotoEditavel
        src={foto.endereco}
        nome={nome}
        rotulo='foto da criança'
        className='size-96'
        aoEscolher={(arquivo) =>
          trocar(arquivo, () => avisar('Foto atualizada.'))
        }
      />
      <div className='min-w-0 flex-1'>
        <p className='fs-15 leading-20'>
          JPG, PNG ou WebP de até 5 MB. Só o círculo de cuidado vê a foto.
        </p>
        {foto.enviada && (
          <button
            type='button'
            onClick={() => remover(undefined, () => avisar('Foto removida.'))}
            className='fs-15.5 text-primary min-h-44 rounded-md font-medium underline underline-offset-3'
          >
            Remover foto
          </button>
        )}
      </div>
    </div>
  )
}
