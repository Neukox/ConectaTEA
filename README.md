# ConectaTEA: frontend

Plataforma para o acompanhamento de crianças com TEA, que aproxima famílias e profissionais. Este repositório guarda a aplicação web. A API fica em [`ConectaTEA-BackendNestJS`](https://github.com/Neukox/ConectaTEA-BackendNestJS).

```text
Navegador → React 19 / TypeScript / Vite → REST → NestJS / Fastify → PostgreSQL e Redis
```

## Estrutura

```text
Frontend/      aplicação React, em módulos e camadas
E2E/           testes de ponta a ponta com Playwright
docs/          documentos e decisões
.github/       CI
```

A arquitetura, os comandos e as regras entre módulos estão no [README do frontend](Frontend/README.md).

## Como rodar

Precisa do Node 22.22.0 ou mais novo.

```powershell
cd Frontend
npm ci
npm run dev
```

O app abre em `http://localhost:5173`, com dados de demonstração.

### Com a API

1. No repositório `ConectaTEA-BackendNestJS`, rode `docker compose up --build`. A API abre em `http://localhost:3001/api`.
2. Na pasta `Frontend`, copie `.env.example` para `.env` e rode `npm run dev` de novo.

## Testes e CI

```powershell
cd Frontend
npm run lint
npm test
npm run build
```

O GitHub Actions roda o job `frontend`, com esses três comandos, e o job `e2e`, descrito no [README do E2E](E2E/README.md).

## Histórico

A primeira versão da API nova foi escrita em Java, na pasta `BackendJava`. Ela foi substituída pela API em NestJS e removida daqui, mas continua no histórico do Git. Os documentos em `docs/refatoracao-java`, `docs/preparacao-backend-novo-frontend.md`, `docs/observabilidade.md`, `Historico.md` e os demais `.md` da raiz descrevem aquela etapa e ficam só como registro.
