import { useState } from 'react'
import { portaDoRelogio, usePorta } from '~/shared/application/portas'
import {
  Entrada,
  Escolha,
  Formulario,
  Salvar,
  TextoLongo,
} from '~/shared/ui/formulario'
import { AcaoDelicada } from '~/shared/ui/Confirmar'
import { Painel } from '~/shared/ui/Painel'
import { useAviso } from '~/shared/ui/useAviso'
import { useCadastro } from '../../application/useCriancas'
import { camposAlterados, type Cadastro } from '../../domain/cadastro'
import {
  nascimentoMaisAntigo,
  STATUS_DA_CRIANCA,
  type StatusCrianca,
} from '../../domain/crianca'
import { FotoDaCrianca } from './FotoDaCrianca'

const emLista = (texto: string) =>
  texto
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

const lerCampos = (d: Record<string, string>): Cadastro => ({
  nome: d.nome!.trim(),
  nascimento: d.nascimento!,
  genero: d.genero!,
  diagnostico: d.diagnostico!.trim(),
  nivel: d.nivel as Cadastro['nivel'],
  serie: d.serie!.trim(),
  escola: d.escola!.trim(),
  cidade: d.cidade!.trim(),
  uf: d.uf!.trim().toUpperCase(),
  areas: emLista(d.areas!),
  interesses: emLista(d.interesses!),
  observacoes: d.observacoes!.trim(),
})

/** Cadastro completo da criança, para quem cuida dele: a equipe no começo e, depois, a família. */
export function EditarCrianca({
  crianca,
  aoArquivar,
  aoFechar,
}: {
  crianca: string
  aoArquivar: () => void
  aoFechar: () => void
}) {
  const { aberto, salvar } = useCadastro(crianca)
  const { cadastro } = aberto
  const [status, setStatus] = useState(aberto.status)
  const hoje = usePorta(portaDoRelogio).hoje()
  const avisar = useAviso()

  function enviar(d: Record<string, string>) {
    const campos = camposAlterados(cadastro, lerCampos(d))
    const situacao = d.motivo ? { status, motivo: d.motivo.trim() } : undefined
    if (!situacao && !Object.keys(campos).length) return aoFechar()
    salvar({ campos, situacao }, () => {
      avisar('Informações atualizadas.')
      aoFechar()
    })
  }

  return (
    <Painel
      titulo='Editar informações'
      subtitulo='O que ficar vazio aparece como não informado.'
      aoFechar={aoFechar}
      rodape={<Salvar form='editar-crianca'>Salvar informações</Salvar>}
    >
      <FotoDaCrianca
        crianca={crianca}
        nome={cadastro.nome}
        foto={aberto.foto}
      />
      <Formulario
        id='editar-crianca'
        aoEnviar={enviar}
      >
        <Entrada
          rotulo='Nome completo'
          name='nome'
          defaultValue={cadastro.nome}
          maxLength={150}
          required
        />
        <div className='grid gap-14 sm:grid-cols-2'>
          <Entrada
            rotulo='Data de nascimento'
            name='nascimento'
            type='date'
            defaultValue={cadastro.nascimento}
            min={nascimentoMaisAntigo(hoje)}
            max={hoje}
            required
          />
          <Escolha
            rotulo='Gênero'
            name='genero'
            defaultValue={cadastro.genero}
          >
            <option value=''>Não informado</option>
            <option>Feminino</option>
            <option>Masculino</option>
            <option>Outro</option>
          </Escolha>
          <Entrada
            rotulo='Diagnóstico'
            name='diagnostico'
            defaultValue={cadastro.diagnostico}
            maxLength={500}
          />
          <Escolha
            rotulo='Nível de suporte'
            name='nivel'
            defaultValue={cadastro.nivel}
          >
            <option value=''>Não informado</option>
            <option value='1'>Nível 1</option>
            <option value='2'>Nível 2</option>
            <option value='3'>Nível 3</option>
          </Escolha>
          <Entrada
            rotulo='Escolaridade'
            name='serie'
            defaultValue={cadastro.serie}
            maxLength={120}
          />
          <Entrada
            rotulo='Escola'
            name='escola'
            defaultValue={cadastro.escola}
            maxLength={160}
          />
          <Entrada
            rotulo='Cidade'
            name='cidade'
            defaultValue={cadastro.cidade}
            maxLength={120}
          />
          <Entrada
            rotulo='Estado (sigla)'
            name='uf'
            defaultValue={cadastro.uf}
            pattern='[A-Za-z]{2}'
            maxLength={2}
            title='Duas letras, como BA'
            className='uppercase'
          />
        </div>
        <Entrada
          rotulo='Áreas de apoio, separadas por vírgula'
          name='areas'
          defaultValue={cadastro.areas.join(', ')}
        />
        <Entrada
          rotulo='Interesses, separados por vírgula'
          name='interesses'
          defaultValue={cadastro.interesses.join(', ')}
        />
        <TextoLongo
          rotulo='Observações'
          name='observacoes'
          defaultValue={cadastro.observacoes}
          maxLength={5000}
        />
        <Escolha
          rotulo='Situação do acompanhamento'
          name='status'
          value={status}
          onChange={(e) => setStatus(e.target.value as StatusCrianca)}
        >
          {STATUS_DA_CRIANCA.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </Escolha>
        {status !== aberto.status && (
          <Entrada
            rotulo='Motivo da mudança de situação'
            name='motivo'
            maxLength={500}
            required
          />
        )}
      </Formulario>
      <AcaoDelicada aoTocar={aoArquivar}>Arquivar criança</AcaoDelicada>
    </Painel>
  )
}
