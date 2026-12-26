import { test, expect } from '@playwright/test'

/** As telas usam dados de demonstração: estes testes não dependem do backend. */
const SENHA = 'ConectaTEA-2026'

const enderecos = {
  publicas: ['/', '/home-ampliada', '/entrar', '/criar-conta', '/recuperar-senha', '/redefinir-senha', '/verificar-email'],
  profissional: [
    '/profissional',
    '/profissional/criancas',
    '/profissional/criancas/lucas-silva',
    '/profissional/metas',
    '/profissional/missoes',
    '/profissional/progresso',
    '/profissional/sessoes',
    '/profissional/anotacoes',
    '/profissional/notificacoes',
    '/profissional/configuracoes',
  ],
  responsavel: [
    '/responsavel',
    '/responsavel/criancas',
    '/responsavel/criancas/lucas-silva',
    '/responsavel/metas',
    '/responsavel/missao',
    '/responsavel/progresso',
    '/responsavel/sessoes',
    '/responsavel/passaporte',
    '/responsavel/vincular',
    '/responsavel/anotacoes',
    '/responsavel/notificacoes',
  ],
}

/** Um tamanho de cada lado do ponto em que o menu lateral dá lugar ao menu do celular. */
const tamanhos = {
  computador: { width: 1440, height: 900 },
  celular: { width: 390, height: 844 },
}

test.use({ viewport: tamanhos.computador })

/** O treinamento abre sozinho na primeira visita e cobriria as telas. */
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('conectatea.treino.visto.profissional', 'sim')
    localStorage.setItem('conectatea.treino.visto.responsavel', 'sim')
  })
})

for (const [tamanho, viewport] of Object.entries(tamanhos)) {
  for (const [area, lista] of Object.entries(enderecos)) {
    test(`abre todas as telas: ${area}, ${tamanho}`, async ({ page }) => {
      await page.setViewportSize(viewport)
      const erros = []
      page.on('pageerror', (erro) => erros.push(erro.message))
      for (const endereco of lista) {
        await page.goto(endereco)
        await expect(page.getByRole('heading', { level: 1 }), endereco).toHaveCount(1)
        const sobra = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        )
        expect(sobra, `${endereco} rola para o lado`).toBeLessThanOrEqual(0)
      }
      expect(erros).toEqual([])
    })
  }
}

test('login confere os campos e abre o painel do profissional', async ({ page }) => {
  await page.goto('/entrar')
  await page.getByRole('button', { name: 'Entrar', exact: true }).click()
  await expect(page.getByLabel('E-mail')).toBeFocused()
  await expect(page.getByText('Informe o seu e-mail.')).toBeVisible()

  await page.getByLabel('E-mail').fill('camila@example.test')
  await page.getByLabel('Senha', { exact: true }).fill(SENHA)
  await page.getByRole('button', { name: 'Entrar', exact: true }).click()
  await expect(page).toHaveURL(/\/profissional$/)
})

test('endereços antigos levam às telas novas', async ({ page }) => {
  await page.goto('/login')
  await expect(page).toHaveURL(/\/entrar$/)
  await page.goto('/register')
  await expect(page).toHaveURL(/\/criar-conta$/)
  await page.goto('/responsavel/vincular-crianca')
  await expect(page).toHaveURL(/\/responsavel\/vincular$/)
})

test('profissional lê o essencial do passaporte da criança', async ({ page }) => {
  await page.goto('/profissional/criancas/lucas-silva')
  const resumo = page.getByRole('region', { name: 'Para lembrar no encontro' })
  await expect(resumo.getByRole('heading', { name: 'O que me acalma' })).toBeVisible()
  await expect(resumo.getByText('Alergia a amendoim')).toBeVisible()
  await resumo.getByRole('button', { name: 'Ver o passaporte completo' }).click()
  await expect(
    page.getByRole('dialog', { name: 'Passaporte do Lucas' }).getByText('Como me ajudar'),
  ).toBeVisible()
})

test('profissional avança uma meta e pode desfazer', async ({ page }) => {
  await page.goto('/profissional/metas')
  await page.getByRole('button', { name: 'Somar 10% em Comunicação funcional' }).click()
  await expect(page.getByText(/80%/).last()).toBeVisible()
  await page.getByRole('button', { name: 'Desfazer' }).click()
  await expect(page.getByRole('button', { name: 'Desfazer' })).toHaveCount(0)
})

test('profissional agenda uma sessão', async ({ page }) => {
  await page.goto('/profissional/sessoes')
  const linhas = page
    .getByRole('table', { name: 'Sessões' })
    .getByRole('button', { name: /^Ver sessão de/ })
  await expect(linhas.first()).toBeVisible()
  const antes = await linhas.count()
  await page.getByRole('button', { name: 'Nova sessão' }).click()
  const janela = page.getByRole('dialog', { name: 'Nova sessão' })
  await janela.locator('button[type="submit"]').click()
  await expect(janela).toHaveCount(0)
  await expect(linhas).toHaveCount(antes + 1)
})

test('anotação nasce privada', async ({ page }) => {
  await page.goto('/profissional/anotacoes')
  await page.getByRole('button', { name: 'Nova anotação' }).click()
  const janela = page.getByRole('dialog', { name: 'Nova anotação' })
  await expect(janela.getByRole('radio', { name: 'Privada' })).toBeChecked()
  await expect(janela.getByText('Só você consegue ler esta anotação.')).toBeVisible()
})

test('responsável só vincula a criança depois de autorizar', async ({ page }) => {
  await page.goto('/responsavel/vincular')
  const confirmar = page.getByRole('button', { name: 'Confirmar vínculo' })
  await confirmar.click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.getByRole('main').getByRole('checkbox').check()
  await confirmar.click()
  await expect(page.getByRole('dialog')).toBeVisible()
})

test('no celular, o vínculo acontece em três passos', async ({ page }) => {
  await page.setViewportSize(tamanhos.celular)
  await page.goto('/responsavel/vincular')
  await page.getByRole('button', { name: 'Conferir a criança' }).click()
  await page.getByRole('button', { name: 'Continuar' }).click()
  await page.getByRole('main').getByRole('checkbox').check()
  await page.getByRole('button', { name: 'Confirmar vínculo' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
})
