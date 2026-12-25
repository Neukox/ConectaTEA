import { useState } from 'react'
import { useNavigate } from 'react-router'
import { CirculoDaCrianca } from '~/modules/vinculos'
import { rotas } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import type { FichaDaEquipe, FichaDaFamilia } from '../../domain/ficha'
import { EditarCrianca } from './EditarCrianca'
import { FichaArquivada } from './FichaArquivada'
import { MotivoDoArquivo } from './MotivoDoArquivo'

type Janela = 'editar' | 'arquivar' | 'reativar' | 'circulo' | 'convidar' | null

/** Janelas que a ficha abre nos dois perfis, e a faixa que aparece quando ela está arquivada. */
export function useJanelasDaFicha(
  ficha: FichaDaEquipe | FichaDaFamilia,
  perfil: Perfil,
) {
  const navegar = useNavigate()
  const [janela, setJanela] = useState<Janela>(null)
  const fechar = () => setJanela(null)
  const lista =
    perfil === 'profissional' ? rotas.prof.criancas : rotas.resp.criancas
  return {
    editar: () => setJanela('editar'),
    faixa: ficha.arquivada && (
      <FichaArquivada
        aoReativar={
          ficha.podeReativar ? () => setJanela('reativar') : undefined
        }
      />
    ),
    abrirCirculo: () => setJanela('circulo'),
    convidar: () => setJanela('convidar'),
    janelas: (
      <>
        {janela === 'editar' && (
          <EditarCrianca
            crianca={ficha.id}
            aoArquivar={() => setJanela('arquivar')}
            aoFechar={fechar}
          />
        )}
        {(janela === 'arquivar' || janela === 'reativar') && (
          <MotivoDoArquivo
            ficha={ficha}
            acao={janela}
            aoFechar={fechar}
          />
        )}
        {(janela === 'circulo' || janela === 'convidar') && (
          <CirculoDaCrianca
            crianca={ficha}
            perfil={perfil}
            comecarConvidando={janela === 'convidar'}
            aoFechar={fechar}
            aoSair={() => navegar(lista)}
          />
        )}
      </>
    ),
  }
}
