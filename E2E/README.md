# E2E — ConectaTEA

Suíte de homologação ponta a ponta do ConectaTEA com Playwright.

Arquitetura exercitada:

`Chromium/Playwright → React/Vite → Spring Boot/Spring Security → JPA → PostgreSQL`.

## O que cada arquivo confere

- `tests/conectatea.e2e.spec.js`: o fluxo principal da API Java, com permissões, vínculos e notificações. O navegador faz as chamadas com cookies, CORS e CSRF reais.
- `tests/telas.e2e.spec.js`: as telas novas, que por enquanto usam dados de demonstração.

Quando uma tela for ligada a uma API, o teste dela deve passar a conferir os dados reais.

## Execução local

Com PostgreSQL, backend e frontend em execução:

```bash
cd E2E
npm install
npx playwright install chromium
npm run test:e2e
```

No CI, o job `e2e` sobe PostgreSQL, backend Java e frontend Vite e executa Chromium headless.

Em falha, trace, screenshot, vídeo e relatório HTML são preservados quando disponíveis.
