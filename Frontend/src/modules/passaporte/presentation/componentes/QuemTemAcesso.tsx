import { Botao, Cartao } from '~/shared/ui'
import { useAviso } from '~/shared/ui/useAviso'
import { useLinks } from '../../application/usePassaporte'

export function QuemTemAcesso({
  crianca,
  abrir,
}: {
  /** Id da criança. */
  crianca: string
  abrir: (codigo: string) => void | Promise<void>
}) {
  const { links, encerrar, reativar } = useLinks(crianca)
  const avisar = useAviso()
  return (
    <Cartao className='atraso-2 animate-surgir px-18 pt-14 pb-14'>
      <h2 className='fs-18.25 leading-24'>Quem tem acesso</h2>
      {links.length ? (
        <ul className='mt-6 grid gap-8'>
          {links.map(({ codigo, ...l }) => (
            <li
              key={l.id}
              className='rd-15 animate-surgir border-line border p-13'
            >
              <p className='fs-16 text-navy leading-21 font-semibold'>
                {l.destino}
              </p>
              <p className='fs-14.5 leading-20'>Até {l.ate}</p>
              <div className='mt-8 grid grid-cols-2 gap-8'>
                {codigo ? (
                  <Botao
                    variante='suave'
                    className='fs-15 rd-12 h-44'
                    onClick={() => abrir(codigo)}
                  >
                    Ver página
                  </Botao>
                ) : (
                  <p className='fs-14.5 self-center leading-19'>
                    Código terminado em {l.final}
                  </p>
                )}
                <Botao
                  variante='perigo'
                  aria-label={`Encerrar o acesso: ${l.destino}`}
                  className='fs-15 rd-12 h-44'
                  onClick={() =>
                    encerrar(l.id, () =>
                      avisar(`Acesso encerrado: ${l.destino}.`, () =>
                        reativar(l.id),
                      ),
                    )
                  }
                >
                  Encerrar
                </Botao>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className='fs-15.5 mt-8 leading-21'>
          Ninguém de fora vê o passaporte agora.
        </p>
      )}
    </Cartao>
  )
}
