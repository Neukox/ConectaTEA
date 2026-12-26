# E2E: ConectaTEA

Testes de ponta a ponta das telas, com Playwright.

`tests/telas.e2e.spec.js` abre todas as telas no tamanho de computador e de celular e percorre os fluxos principais. O frontend roda sem `VITE_API_URL`, ou seja, com os dados de demonstração. As regras da API são testadas no repositório `ConectaTEA-BackendNestJS`.

## Execução local

Com o frontend em execução (`npm run dev` na pasta `Frontend`, sem `VITE_API_URL`):

```bash
cd E2E
npm ci
npx playwright install chromium
npm run test:e2e
```

No CI, o job `e2e` sobe o frontend com o Vite e executa o Chromium sem janela. Em caso de falha, trace, captura de tela, vídeo e relatório ficam guardados.
