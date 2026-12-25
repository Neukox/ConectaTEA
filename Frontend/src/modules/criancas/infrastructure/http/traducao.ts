import { fotoDe } from '~/shared/infrastructure/contrato'
import { diaEHora, idadeEm, paraBr } from '~/shared/lib/datas'
import { normalizar } from '~/shared/lib/texto'
import {
  descrever,
  type Cadastro,
  type MudancaNoCadastro,
} from '../../domain/cadastro'
import {
  idadePorExtenso,
  type Crianca,
  type CriancaDaFamilia,
  type StatusCrianca,
} from '../../domain/crianca'
import {
  escolherParaOCiclo,
  type FichaDaEquipe,
  type FichaDaFamilia,
  type PapelNoCuidado,
  type PessoaDoCuidado,
} from '../../domain/ficha'
import type {
  CirculoDaApi,
  CriancaDaApi,
  CriancaResumidaDaApi,
  MembroDaApi,
  StatusDaApi,
} from './contrato'
import {
  novidadesDaEquipe,
  novidadesDaFamilia,
  type Novidades,
} from './novidades'

export interface Contexto {
  hoje: string
  enderecoDe: (caminho: string) => string
}

const statusDaCrianca: Record<StatusDaApi, StatusCrianca> = {
  PENDENTE_CLASSIFICACAO: 'Em avaliação',
  EM_ACOMPANHAMENTO: 'Em acompanhamento',
  PAUSADO: 'Pausado',
  ENCERRADO: 'Encerrado',
}
const tomDoStatus: Record<StatusDaApi, Crianca['tom']> = {
  PENDENTE_CLASSIFICACAO: 'ambar',
  EM_ACOMPANHAMENTO: 'teal',
  PAUSADO: 'roxo',
  ENCERRADO: 'azul',
}

export const statusDe = ({ status }: { status: StatusDaApi }) =>
  statusDaCrianca[status]

export const paraStatusDaApi = (status: StatusCrianca) =>
  (Object.keys(statusDaCrianca) as StatusDaApi[]).find(
    (chave) => statusDaCrianca[chave] === status,
  )!

export function paraCrianca(
  dados: CriancaResumidaDaApi,
  contexto: Contexto,
): Crianca {
  const idade = idadeEm(dados.dataNascimento, contexto.hoje)
  const sessao = dados.proximaSessao
  return {
    id: dados.id,
    nome: dados.nome,
    anos: idade.anos,
    idade: idadePorExtenso(idade),
    status: statusDe(dados),
    tom: tomDoStatus[dados.status],
    areas: dados.areasApoio,
    ativas: dados.metasAtivas,
    total: dados.metasTotal,
    proxima: sessao && {
      ...diaEHora(sessao.dataHora),
      titulo: `Com ${sessao.profissionalNome}`,
    },
    foto: fotoDe(dados, contexto),
  }
}

export function paraCriancaDaFamilia(
  dados: CriancaResumidaDaApi,
  contexto: Contexto,
): CriancaDaFamilia {
  const status = statusDe(dados)
  const novidade = dados.ultimaAtividadeEm
  return {
    id: dados.id,
    nome: dados.nome,
    anos: idadeEm(dados.dataNascimento, contexto.hoje).anos,
    foto: fotoDe(dados, contexto),
    status,
    acompanhamento: status,
    resumo: dados.areasApoio.slice(0, 3),
    atualizacao: novidade && paraBr(diaEHora(novidade).dia),
    nota: novidade ? [] : ['Nenhuma novidade ainda.'],
    profissionais: dados.profissionais.map(({ nome, profissao }) => [
      nome,
      profissao ?? 'Profissional',
    ]),
  }
}

/** A profissão é um texto livre: reconhece as áreas que têm lugar próprio no ciclo. */
function areaDe({ papel, profissao }: MembroDaApi): PapelNoCuidado {
  if (papel !== 'PROFISSIONAL') return 'familia'
  const texto = normalizar(profissao ?? '')
  if (texto.includes('fono')) return 'fonoaudiologia'
  if (texto.includes('psico')) return 'psicologia'
  if (texto.includes('ocupacional')) return 'terapia'
  return 'outra'
}

const papelDe = ({ papel, parentesco, profissao }: MembroDaApi) => {
  if (papel === 'PROFISSIONAL') return profissao ?? 'Profissional'
  return parentesco ? `Responsável (${parentesco})` : 'Responsável'
}

export function paraCadastro(dados: CriancaDaApi): Cadastro {
  return {
    nome: dados.nome,
    nascimento: dados.dataNascimento,
    genero: dados.genero ?? '',
    diagnostico: dados.diagnostico ?? '',
    nivel: String(dados.nivelSuporte ?? '') as Cadastro['nivel'],
    serie: dados.escolaridade ?? '',
    escola: dados.escola ?? '',
    cidade: dados.cidade ?? '',
    uf: dados.uf ?? '',
    areas: dados.areasApoio,
    interesses: dados.interesses,
    observacoes: dados.observacoes ?? '',
  }
}

const NOME_NA_API: Record<keyof Cadastro, string> = {
  nome: 'nome',
  nascimento: 'dataNascimento',
  genero: 'genero',
  diagnostico: 'diagnostico',
  nivel: 'nivelSuporte',
  serie: 'escolaridade',
  escola: 'escola',
  cidade: 'cidade',
  uf: 'uf',
  areas: 'areasApoio',
  interesses: 'interesses',
  observacoes: 'observacoes',
}

/** Campo vazio apaga o valor guardado. */
export const paraAlteracao = (campos: MudancaNoCadastro['campos']) =>
  Object.fromEntries(
    Object.entries(campos).map(([campo, valor]) => [
      NOME_NA_API[campo as keyof Cadastro],
      campo === 'nivel' && valor ? Number(valor) : valor === '' ? null : valor,
    ]),
  )

/** O profissional cuida do cadastro até a família assumir a gestão. */
const cuidaDoCadastro = (
  { souGestor, membros }: CirculoDaApi,
  profissional: boolean,
) =>
  souGestor ||
  (profissional && !membros.some(({ papel }) => papel === 'RESPONSAVEL_GESTOR'))

/** O que a equipe e a família veem igual. */
function paraFicha(
  crianca: CriancaDaApi,
  circulo: CirculoDaApi,
  contexto: Contexto,
  profissional: boolean,
) {
  const { arquivada } = crianca
  const cuidado = circulo.membros.map((membro): PessoaDoCuidado => ({
    nome: membro.nome,
    papel: papelDe(membro),
    foto: fotoDe(membro, contexto),
    area: areaDe(membro),
  }))
  return {
    ...descrever(paraCadastro(crianca), contexto.hoje),
    id: crianca.id,
    status: statusDe(crianca),
    foto: fotoDe(crianca, contexto),
    podeEditar: crianca.podeEditar,
    arquivada,
    podeReativar: arquivada && cuidaDoCadastro(circulo, profissional),
    cuidado: escolherParaOCiclo(cuidado),
  }
}

export function paraFichaDaEquipe(
  crianca: CriancaDaApi,
  circulo: CirculoDaApi,
  novidades: Novidades,
  contexto: Contexto,
): FichaDaEquipe {
  return {
    ...paraFicha(crianca, circulo, contexto, true),
    ...novidadesDaEquipe(novidades, contexto, contexto.hoje),
    responsaveis: circulo.membros
      .filter(({ papel }) => papel !== 'PROFISSIONAL')
      .map((membro) => ({
        nome: membro.nome,
        papel: `${membro.parentesco ?? 'Responsável'}  •  ${
          membro.papel === 'RESPONSAVEL_GESTOR'
            ? 'Responsável principal'
            : 'Contato adicional'
        }`,
        telefone: membro.telefone ?? '',
        foto: fotoDe(membro, contexto),
      })),
  }
}

export function paraFichaDaFamilia(
  crianca: CriancaDaApi,
  circulo: CirculoDaApi,
  novidades: Novidades,
  contexto: Contexto,
): FichaDaFamilia {
  return {
    ...paraFicha(crianca, circulo, contexto, false),
    ...novidadesDaFamilia(novidades, contexto, contexto.hoje),
    equipe: circulo.membros
      .filter(({ papel }) => papel === 'PROFISSIONAL')
      .map((membro) => ({
        nome: membro.nome,
        area: papelDe(membro),
        foto: fotoDe(membro, contexto),
      })),
  }
}
