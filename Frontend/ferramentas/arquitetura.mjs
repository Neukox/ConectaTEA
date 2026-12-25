/**
 * Confere as fronteiras da arquitetura em todo `npm run lint`:
 *
 * - `shared` não conhece módulos nem `app`;
 * - um módulo só usa outro pela porta de entrada: `~/modules/<nome>` ou, nas regras de negócio,
 *   `~/modules/<nome>/domain`;
 * - dentro do módulo, as dependências apontam para o domínio;
 * - só `app/composicao` conhece os adaptadores de `infrastructure`;
 * - não há ciclos entre módulos.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const SRC = resolve(dirname(fileURLToPath(import.meta.url)), '../src')

/** O que cada camada pode usar do próprio módulo. */
const DENTRO_DO_MODULO = {
  domain: ['domain'],
  application: ['domain', 'application'],
  infrastructure: ['domain', 'infrastructure'],
  presentation: ['domain', 'application', 'presentation'],
  // `index.ts` e `rotas.ts`, na raiz do módulo.
  raiz: ['domain', 'application', 'presentation', 'raiz'],
}
/** O que cada camada pode usar de `shared`. */
const DE_SHARED = {
  domain: ['domain', 'lib'],
  application: ['domain', 'lib', 'application'],
  infrastructure: ['domain', 'lib', 'application', 'infrastructure'],
  presentation: null,
  raiz: null,
}

const listar = (pasta) =>
  readdirSync(pasta).flatMap((nome) => {
    const caminho = join(pasta, nome)
    return statSync(caminho).isDirectory() ? listar(caminho) : [caminho]
  })

/** Onde um caminho fica: área (`app`, `shared`, `modules`...), módulo e camada. */
function situar(caminho) {
  const partes = relative(SRC, caminho).split('/')
  if (partes[0] !== 'modules') return { area: partes[0], camada: partes[1] }
  const [, modulo, camada, ...resto] = partes
  return {
    area: 'modules',
    modulo,
    camada: camada in DENTRO_DO_MODULO ? camada : 'raiz',
    entrada:
      camada === undefined ||
      (camada === 'domain' &&
        resto.length === 0 &&
        existsSync(join(caminho, 'index.ts'))),
  }
}

function problema(de, para) {
  if (para.area === 'assets') return null
  if (de.area === 'shared')
    return para.area === 'shared'
      ? null
      : 'shared não pode depender do resto do app'
  if (de.area === 'app' || de.area === 'previa') {
    if (para.area !== 'modules' || para.entrada) return null
    return de.camada === 'composicao' && para.camada === 'infrastructure'
      ? null
      : 'use a porta de entrada do módulo'
  }
  if (de.area !== 'modules') return null
  if (para.area === 'shared') {
    const pode = DE_SHARED[de.camada]
    return !pode || pode.includes(para.camada)
      ? null
      : `${de.camada} não pode usar shared/${para.camada}`
  }
  if (para.area !== 'modules') return `módulos não conhecem ${para.area}`
  if (para.modulo !== de.modulo) {
    if (!para.entrada) return 'use a porta de entrada do módulo'
    return de.camada === 'domain' && para.camada !== 'domain'
      ? 'o domínio só usa o domínio de outro módulo'
      : null
  }
  return DENTRO_DO_MODULO[de.camada].includes(para.camada)
    ? null
    : `${de.camada} não pode depender de ${para.camada}`
}

const IMPORTACAO = /(?:from\s+|import\s*\(\s*|import\s+)['"]([^'"]+)['"]/g
const erros = []
/** Módulo → módulos de que ele depende. */
const grafo = new Map()

for (const arquivo of listar(SRC)) {
  if (!/\.tsx?$/.test(arquivo) || /\.test\.tsx?$/.test(arquivo)) continue
  const de = situar(arquivo)
  for (const [, alvo] of readFileSync(arquivo, 'utf8').matchAll(IMPORTACAO)) {
    const caminho = alvo.startsWith('~/')
      ? join(SRC, alvo.slice(2))
      : alvo.startsWith('.')
        ? resolve(dirname(arquivo), alvo)
        : null
    if (!caminho) continue
    const para = situar(caminho)
    const motivo = problema(de, para)
    if (motivo) erros.push(`${relative(SRC, arquivo)} → ${alvo}: ${motivo}`)
    if (de.modulo && para.modulo && de.modulo !== para.modulo)
      grafo.set(de.modulo, (grafo.get(de.modulo) ?? new Set()).add(para.modulo))
  }
}

const vistos = new Set()
function procurarCiclo(modulo, trilha = []) {
  if (trilha.includes(modulo)) {
    const ciclo = [...trilha.slice(trilha.indexOf(modulo)), modulo]
    erros.push(`ciclo entre módulos: ${ciclo.join(' → ')}`)
    return
  }
  if (vistos.has(modulo)) return
  for (const outro of grafo.get(modulo) ?? [])
    procurarCiclo(outro, [...trilha, modulo])
  vistos.add(modulo)
}
for (const modulo of grafo.keys()) procurarCiclo(modulo)

if (erros.length) {
  console.error(`Arquitetura: ${erros.length} problema(s)\n`)
  erros.forEach((e) => console.error(`  ${e}`))
  process.exit(1)
}
console.log('Arquitetura: fronteiras respeitadas.')
