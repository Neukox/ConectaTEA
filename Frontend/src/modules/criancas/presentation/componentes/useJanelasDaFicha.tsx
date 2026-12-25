import { useState } from 'react'
import { useNavigate } from 'react-router'
import { CirculoDaCrianca } from '~/modules/vinculos'
import { rotas } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import type { FichaDaEquipe, FichaDaFamilia } from '../../domain/ficha'
import { EditarCrianca } from './EditarCrianca'

type Janela = 'editar' | 'circulo' | 'convidar' | null

/** Janelas que a ficha abre nos dois perfis: o cadastro e o círculo de cuidado. */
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
    abrirCirculo: () => setJanela('circulo'),
    convidar: () => setJanela('convidar'),
    janelas: (
      <>
        {janela === 'editar' && (
          <EditarCrianca
            crianca={ficha.id}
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
