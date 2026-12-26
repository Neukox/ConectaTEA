import { useState } from 'react'
import { ComCriancaEmFoco, type CriancaEmFoco } from '~/modules/foco'
import { useAviso } from '~/shared/ui/useAviso'
import { useMudarMeta } from '../../application/useMetas'
import { avancar, type Meta, type Situacao } from '../../domain/meta'
import { EditarMeta } from '../componentes/EditarMeta'
import { NovaMeta } from '../componentes/NovaMeta'
import { PainelDasMetas } from '../componentes/PainelDasMetas'
import { PausarMeta } from '../componentes/PausarMeta'

export function MetasProfissional() {
  return (
    <ComCriancaEmFoco
      perfil='profissional'
      titulo='Metas'
    >
      {(crianca) => <MetasDaCrianca crianca={crianca} />}
    </ComCriancaEmFoco>
  )
}

function MetasDaCrianca({ crianca }: { crianca: CriancaEmFoco }) {
  const avisar = useAviso()
  const mudar = useMudarMeta()
  const [criando, setCriando] = useState(false)
  const [pausando, setPausando] = useState<Meta | null>(null)
  const [editando, setEditando] = useState<Meta | null>(null)
  const [festa, setFesta] = useState<string | null>(null)

  /** Muda a situação e oferece o caminho de volta. */
  function mudarComDesfazer(
    meta: Meta,
    mudanca: Partial<Situacao>,
    mensagem: string,
  ) {
    const depois = { ...meta, ...mudanca }
    mudar({ meta, para: depois }, () => {
      if (depois.status === 'Concluída') setFesta(meta.id)
      avisar(mensagem, () => mudar({ meta: depois, para: meta }))
    })
  }

  function subirUmPasso(meta: Meta) {
    const depois = avancar(meta)
    mudarComDesfazer(
      meta,
      depois,
      depois.status === 'Concluída'
        ? `Meta alcançada: ${meta.titulo}!`
        : `${meta.titulo} agora está em ${depois.valor}%.`,
    )
  }

  function pausar(meta: Meta, motivoDaPausa: string) {
    setPausando(null)
    mudarComDesfazer(
      meta,
      { status: 'Pausada', motivoDaPausa },
      `${meta.titulo} foi pausada.`,
    )
  }

  const retomar = (meta: Meta) =>
    mudarComDesfazer(
      meta,
      { status: 'Em andamento' },
      `${meta.titulo} foi retomada.`,
    )

  return (
    <PainelDasMetas
      crianca={crianca}
      perfil='profissional'
      festa={festa}
      aoCriar={() => setCriando(true)}
      acoesDe={(m) => ({
        aoAvancar: () => subirUmPasso(m),
        aoEditar: () => setEditando(m),
        aoPausar: () => (m.status === 'Pausada' ? retomar(m) : setPausando(m)),
      })}
    >
      {criando && (
        <NovaMeta
          crianca={crianca.id}
          aoFechar={() => setCriando(false)}
        />
      )}
      {editando && (
        <EditarMeta
          meta={editando}
          aoFechar={() => setEditando(null)}
        />
      )}
      {pausando && (
        <PausarMeta
          titulo={pausando.titulo}
          aoPausar={(motivo) => pausar(pausando, motivo)}
          aoFechar={() => setPausando(null)}
        />
      )}
    </PainelDasMetas>
  )
}
