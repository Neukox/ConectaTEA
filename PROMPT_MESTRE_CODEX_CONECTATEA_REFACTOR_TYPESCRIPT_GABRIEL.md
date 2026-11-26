# PROMPT MESTRE — CONECTATEA | MIGRAÇÃO JAVA → TYPESCRIPT (RESPONSABILIDADE GABRIEL)

> **Destinatário:** Codex, executando no repositório `https://github.com/Neukox/ConectaTEA`.
> **Referência de mapeamento (14/11/2026):** `main` no SHA `2ece8043769e1274d66f36224fe68c9322326ebd` (revalidar SHA antes de iniciar).
> **Responsáveis:** Gabriel `@GabrielF0900` (issues **#93–#100**); Giovani `@GiovaneC0d3r` (issues **#101–#108**).
> **Objetivo:** migrar integralmente o backend Java/Spring Boot para TypeScript/NestJS + Fastify, preservando regras de negócio, segurança, dados e contratos consumidos pelo React, usando duas frentes de implementação.

## 0. PRINCÍPIO INEGOCIÁVEL

Este documento é uma **instrução de trabalho**, não prova de funcionalidade entregue. **Você, Codex, deve inspecionar o código atual e executar a migração**, respeitando seus limites de responsabilidade, testando e documentando evidências. Não assuma que o inventário textual lista toda rota ou regra: derive um catálogo exaustivo do código e documentação vigentes. Não declare “100% migrado” até que a matriz de paridade esteja fechada, com testes e revisão de ambos os responsáveis. Não apresente hipóteses como fatos verificados. Os números de issues não são números de commits nem marcos de cobertura garantida.

**Sua tarefa neste prompt é implementar APENAS as issues #93–#100 (Gabriel).** Não tomar posse do código de negócio das issues #101–#108. Quando precisar desses domínios, criar portas/interfaces estáveis, mocks apenas em testes, fixtures isoladas e contratos de integração; documentar o que Giovani precisa fornecer, sem comportamento de produção fictício. O produto deve iniciar de forma segura mesmo que módulos independentes estejam pendentes; endpoints incompletos devem retornar status adequado, nunca dados inventados ou acesso indevido.

## 1. LEITURA INICIAL OBRIGATÓRIA — NÃO CODIFICAR ANTES

1. Revisar `README.md`, `BackendJava/README.md`, `BackendJava/pom.xml`, `BackendJava/src/main/resources/application.yml`, `BackendJava/.env.example`, `BackendJava/Dockerfile`, `docker-compose.yml`, `.github/workflows/ci.yml`.
2. Ler **todos os fontes Java** sob `BackendJava/src/main/java/br/com/conectatea/`, os **55 arquivos de teste** sob `BackendJava/src/test/` e as **17 migrations Flyway** (`V1` até `V17`) sob `BackendJava/src/main/resources/db/migration/`.
3. Consultar em especial `docs/refatoracao-java/12_API_CONTRACT_JAVA_CANONICO.md`, `03_MODELO_DADOS_ATUAL.md`, `08_MATRIZ_PARIDADE.md`, `09_PLANO_DE_TESTES.md`, `10_SECURITY_REVIEW.md`, `18_OPENAPI_SWAGGER.md`, `19_ARQUITETURA_FINAL_CONECTATEA.md`, `20_RESULTADO_FINAL_REFATORACAO.md` e os ADRs de autenticação, banco, contratos e vinculação. São registros históricos: o código atual e os testes têm precedência quando houver divergência; **não alterar contratos deliberadamente sem documentar e revisar com ambos**.
4. Inspecionar `Frontend/src` e os consumidores HTTP, hooks, stores, formulários e tipos para identificar endpoints usados, payloads, códigos de erro, datas, cookies e CSRF. Validar a experiência de login/cadastro/recuperação, perfil, crianças e demais fluxos existentes.
5. Consultar documentação oficial **vigente no momento da execução**, com registro das fontes e versões consultadas: `https://docs.nestjs.com/`, `https://docs.nestjs.com/techniques/performance`, `https://docs.nestjs.com/techniques/database`, `https://docs.nestjs.com/openapi/introduction`, `https://typeorm.io/`, `https://www.fastify.io/docs/latest/`, `https://www.postgresql.org/docs/`, `https://redis.io/docs/`, `https://docs.docker.com/`, `https://owasp.org/API-Security/`. Conferir compatibilidade das APIs por versão.
6. Fazer pesquisa de segurança documentada em **GitHub Security Advisories**, OWASP, NVD, avisos de maintainers, discussões/issues oficiais e, complementarmente, fóruns técnicos; não copiar sugestões de fóruns sem confirmar. Atenção a avisos de NestJS/Fastify de novembro/2026 sobre middleware path bypass, multipart com campos esparsos, crashes e versões corrigidas. **Não fixar versão apenas por este prompt**: selecionar releases suportadas e sem vulnerabilidades conhecidas para a configuração implantada e travar dependências com lockfile.
7. Criar `docs/refatoracao-typescript/INVENTARIO_COMPLETO.md`, `MATRIZ_PARIDADE.md`, `CONTRATOS_INTEREQUIPES.md`, `DECISOES_ARQUITETURAIS.md`, `RISKS_AND_SECURITY.md`, `PLANO_MIGRACAO_DADOS.md`, `PROGRESSO.md`, com evidências reais e links para issues/PRs. O documento não deve se limitar à descrição genérica dos módulos.

### Baseline observado em 14/11/2026

- **255 arquivos** no diretório `BackendJava/` (inclui fontes, resources, testes, documentação/scripts).
- **27 controllers Java**, **17 migrations SQL Flyway** (`V1`–`V17`), **55 arquivos de testes Java**.
- Diretórios Java identificados: `anotacao`, `areaatuacao`, `auditoria`, `auth`, `conexao`, `config`, `crianca`, `dashboard`, `emailverification`, `localatendimento`, `meta`, `notificacao`, `passwordreset`, `profissional`, `progresso`, `redesocial`, `security`, `sessao`, `shared`, `usuario`, `vinculo`.
- Frontend: React + TypeScript + Vite. Backend Java: Spring Boot 3.x, JPA, PostgreSQL, Flyway, autenticação por JWT em cookie HTTP-only, CSRF e documentação Swagger. Verificar detalhes vigentes no momento do trabalho.
- Principais contratos: prefixo **`/api`** (não introduzir `/api/v1` em substituição unilateral); JSON `camelCase`; datas civis `YYYY-MM-DD`; instantes ISO-8601; sessão por cookie JWT HttpOnly; CSRF por `XSRF-TOKEN`/`X-XSRF-TOKEN` em mutações protegidas; erros `{timestamp,status,error,code,message,path,fields?}`. Conferir código antes de replicar.

## 2. DIVISÃO COMPLETA E EXCLUSIVA DE RESPONSABILIDADES

Esta tabela é o limite de ownership da implementação. A divisão tem **oito issues para cada pessoa** e foi equilibrada por escopo aproximado, não por número de linhas. As dependências cruzadas são tratadas por contrato e revisão, não por reescrita do código alheio.

| Responsável | Issue | Entrega obrigatória |
|---|---:|---|
| **Gabriel** | [#93](https://github.com/Neukox/ConectaTEA/issues/93) | Fundação NestJS + Fastify, TypeScript strict, Clean Architecture, bootstrap/DI, validação, tratamento de erros, Swagger e configuração |
| **Gabriel** | [#94](https://github.com/Neukox/ConectaTEA/issues/94) | Autenticação, JWT/cookies, CSRF, Guards, segurança, CORS, rate limiting (contrato com Redis) |
| **Gabriel** | [#95](https://github.com/Neukox/ConectaTEA/issues/95) | Usuários, recuperação de senha, verificação de e-mail, integrações via portas |
| **Gabriel** | [#96](https://github.com/Neukox/ConectaTEA/issues/96) | Crianças, cadastro, consulta, gestão de estado, arquivamento, histórico/contato pendente |
| **Gabriel** | [#97](https://github.com/Neukox/ConectaTEA/issues/97) | Profissionais, perfil, foto, segurança de arquivos e limpeza |
| **Gabriel** | [#98](https://github.com/Neukox/ConectaTEA/issues/98) | Áreas de atuação, locais de atendimento, redes sociais, conexões sociais |
| **Gabriel** | [#99](https://github.com/Neukox/ConectaTEA/issues/99) | PostgreSQL/TypeORM, mapeamento e migrations, migração segura de dados |
| **Gabriel** | [#100](https://github.com/Neukox/ConectaTEA/issues/100) | Auditoria, logs, correlação, observabilidade e contratos compartilhados |
| **Giovani** | [#101](https://github.com/Neukox/ConectaTEA/issues/101) | Vínculos, círculo de cuidado, gestão/consentimento, primeiro gestor, tokens e convites |
| **Giovani** | [#102](https://github.com/Neukox/ConectaTEA/issues/102) | Metas, eventos, estados e transições |
| **Giovani** | [#103](https://github.com/Neukox/ConectaTEA/issues/103) | Progresso, relatórios e sessões com histórico/correção/reagendamento |
| **Giovani** | [#104](https://github.com/Neukox/ConectaTEA/issues/104) | Anotações, versões, privacidade e arquivo próprio |
| **Giovani** | [#105](https://github.com/Neukox/ConectaTEA/issues/105) | Notificações, sino, leitura, eventos, entrega de e-mail/Brevo |
| **Giovani** | [#106](https://github.com/Neukox/ConectaTEA/issues/106) | Dashboard profissional/responsável, feed, agregações |
| **Giovani** | [#107](https://github.com/Neukox/ConectaTEA/issues/107) | Redis real/cache, Docker Compose com PostgreSQL/API/Redis e desempenho |
| **Giovani** | [#108](https://github.com/Neukox/ConectaTEA/issues/108) | CI, testes transversais, paridade E2E, documentação Swagger consolidada, homologação/cutover |

**Responsabilidades transversais:** cada autor escreve testes, documentação OpenAPI e migrations do próprio domínio quando necessárias; Gabriel mantém a fundação do banco e contratos, Giovani mantém integração Docker/Redis e CI consolidado. Os módulos não devem sobrescrever arquivos comuns simultaneamente sem acordar previamente. A issue #108 não transfere para Giovani o dever de Gabriel de testar as issues #93–#100.

## 3. MATRIZ FUNCIONAL DO BACKEND — CATALOGO INICIAL A CONFERIR

Abaixo estão **os controllers e mapeamentos observados** (não substituem leitura integral de métodos, verbos, request/response, exception paths ou segurança). Prefixo de aplicação `/api`. Para cada endpoint, capturar: verbo/caminho; DTO entrada/saída; roles; autoria/relação com criança; erros/HTTP status; efeitos no banco; transações; eventos/auditoria; consumidor React; teste legado; teste novo; status PARITY.

### 3.1 Gabriel — controllers/rotas

**Autenticação** (`auth/api/AuthController.java`, `CsrfController.java`):
- `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`, `GET /auth/csrf`.

**Usuários** (`usuario/api/UsuarioController.java`):
- `POST /users/register`, `GET /users/me`, `PUT /users/me`, `DELETE /users/me`.

**Recuperação de senha** (`passwordreset/api/PasswordResetController.java`):
- `POST /auth/password/forgot`, `POST /auth/password/reset`. Resposta neutra para solicitação; token forte armazenado apenas em hash; consumo único/expiração; lock/transação; `credentialsVersion` para invalidar JWT antigos; teste concorrente e provider de e-mail simulado apenas em teste.

**Verificação de e-mail** (`emailverification/api/EmailVerificationController.java`):
- `POST /auth/email-verification/request`, `POST /auth/email-verification/confirm`, `GET /auth/email-verification/status`. Fluxos de reenvio, política de tempo, antienumeração e evento após commit.

**Crianças** (`crianca/api/CriancaController.java`, `GestaoCriancaController.java`):
- `POST /criancas`, `GET /criancas`, `GET /criancas/{id}`, `PUT /criancas/{id}`, `PATCH /criancas/{id}/estado`, `PATCH /criancas/{id}/arquivamento`.
- Dados clínicos opcionais, status de acompanhamento, histórico, arquivamento sem perda do histórico, integridade e diferença entre gestor, responsável, profissional vinculado e não vinculado.
- **Nota:** endpoints `/criancas/cadastro-responsavel` e `/criancas/{id}/circulo/*` pertencem ao controller `vinculo/` de Giovani, não devem ser duplicados no módulo `crianca` de Gabriel.

**Profissionais** (`profissional/api/ProfissionalController.java`):
- `GET /profissionais`, `GET /profissionais/me`, `PUT /profissionais/me`, `POST /profissionais/me/foto`, `DELETE /profissionais/me/foto`, `GET /profissionais/fotos/{key}`, `GET /profissionais/{id}`.
- Validação rigorosa de upload multipart em Fastify; tamanho e tipo real; armazenamento por interface; chaves opacas, limpeza e tratamento de falhas; não disponibilizar arquivo de outro usuário sem permissão.

**Áreas de atuação** (`areaatuacao/api/AreaAtuacaoController.java`):
- `GET /areas-atuacao`, `GET /profissionais/me/areas-atuacao`, `POST /profissionais/me/areas-atuacao`, `DELETE /profissionais/me/areas-atuacao/{areaId}`.

**Locais de atendimento** (`localatendimento/api/LocalAtendimentoController.java`):
- `GET/POST /profissionais/me/locais-atendimento`, `PUT/DELETE /profissionais/me/locais-atendimento/{id}`.

**Redes sociais** (`redesocial/api/RedeSocialController.java`):
- `GET/POST /profissionais/me/redes-sociais`, `PUT/DELETE /profissionais/me/redes-sociais/{id}`.

**Conexões sociais** (`conexao/api/ConexaoController.java`):
- `POST/GET /conexoes`, `PUT /conexoes/{id}/responder`, `DELETE /conexoes/{id}`. **Conexão social não concede vínculo terapêutico nem acesso a dados de crianças.**

**Auditoria/config/segurança/compartilhados**: sem controller REST de domínio dedicado, mas código em `auditoria/`, `security/`, `shared/`, `config/`; inventariar filtros, interceptors, exceptions, JWT claims, acesso a métricas e jobs. Não deixar invisível só porque não aparece no Swagger.

### 3.2 Giovani — controllers/rotas (mapear para interface, NÃO IMPLEMENTAR neste prompt)

**Vínculos/círculo/gestão** (`vinculo/api/` tem 6 controllers):
- `GET /administracao/pedidos-primeiro-gestor`, `PATCH /administracao/pedidos-primeiro-gestor/{id}`, `GET /administracao/pedidos-primeiro-gestor/{id}`.
- `GET /criancas/{criancaId}/circulo/membros`, `GET /criancas/{criancaId}/circulo/solicitacoes`, `PATCH /criancas/{criancaId}/circulo/gestao`, `DELETE /criancas/{criancaId}/circulo/membros/me`, `DELETE /criancas/{criancaId}/circulo/membros/{vinculoId}`.
- `POST /criancas/cadastro-responsavel`, `POST /criancas/{criancaId}/cadastro-responsavel`, `GET /criancas/cadastro-responsavel/{pedidoId}`.
- `POST /criancas/{id}/tokens-vinculo`, `DELETE /criancas/{childId}/tokens-vinculo/{tokenId}`.
- `POST /vinculos/convites`, `POST /vinculos/convites/aceitar`, `GET /vinculos/convites/me`, `GET /vinculos/convites/criancas/{childId}`, `DELETE /vinculos/convites/criancas/{childId}/{inviteId}`.
- `GET /vinculos/tokens/{codigo}/preview`, `POST /vinculos/confirmar`, `PATCH /vinculos/criancas/{childId}/solicitacoes/{requestId}`, `GET /vinculos/me`, `GET /vinculos/solicitacoes/me`, `DELETE /vinculos/criancas/{id}`.
- Riscos críticos: último gestor, consentimento, convites, scopes, condições de corrida, encerramento de vínculo, acesso de ex-membro.

**Metas** (`meta/api/MetaController.java`):
- `POST/GET /metas`, `GET /metas/resumo`, `GET/PUT/DELETE /metas/{id}`, `PATCH /metas/{id}/progresso`, `PATCH /metas/{id}/pausa`, `/retomada`, `/conclusao`, `/reabertura`.

**Progresso** (`progresso/api/ProgressoController.java`):
- `GET /progresso/resumo`, `/resumo-atual`, `/evolucao-historica`, `/recentes`, `/historico`, `/distribuicao-categoria`, `/evolucao-categoria`, `/crianca`.

**Sessões** (`sessao/api/SessaoController.java`):
- `POST/GET /sessoes`, `GET /sessoes/{id}`, `GET /sessoes/resumo`, `PUT/DELETE /sessoes/{id}`, `PATCH /sessoes/{id}/status`, `/correcao`, `/reagendamento`.

**Anotações** (`anotacao/api/AnotacaoController.java`, `ArquivoProprioController.java`):
- `POST/GET /criancas/{criancaId}/anotacoes`, `GET/PUT/DELETE /criancas/{criancaId}/anotacoes/{anotacaoId}`, `GET /criancas/{criancaId}/anotacoes/{anotacaoId}/versoes`, `GET /anotacoes/arquivo-proprio`.

**Notificações** (`notificacao/api/NotificacaoController.java`):
- `GET /notificacoes`, `GET /notificacoes/nao-lidas/count`, `GET /notificacoes/sino`, `PATCH /notificacoes/sino/limpar`, `PATCH /notificacoes/{id}/lida`, `PATCH /notificacoes/lidas`.

**Dashboard e feeds** (`dashboard/api/` tem 3 controllers):
- `GET /dashboard/profissional`, `/profissional/criancas`, `/profissional/metas`, `/responsavel`, `GET /dashboard/feed`, `GET /criancas/{criancaId}/feed`.

**Infraestrutura/coordenadas**: Redis e Compose (#107), CI/E2E/Swagger consolidado (#108). Cada autor é responsável por testes dos seus módulos.

### 3.3 Recursos não representados apenas por rotas

- Upload de foto e armazenamento local; URLs derivadas de `PUBLIC_API_URL`; rotinas de limpeza eventual.
- Eventos internos e listeners: redefinição de senha, verificação de e-mail, notificações e destinatários; provider externo Brevo isolado, modo no-op restrito e logs sanitizados.
- Histórico, auditoria, feed, soft archive, versões de anotação, fluxos de consentimento e papéis do círculo de cuidado.
- Migrations V1–V17, timezone, transações concorrentes, versionamento de credenciais, saúde e métricas.
- Não eliminar recursos pelo fato de não terem endpoint próprio. Mapear producers/consumers, agendamentos e jobs existentes.

## 4. SYSTEM DESIGN DE REFERÊNCIA

**Preferir monólito modular bem delimitado, NÃO microserviços nesta migração.** Stack: Node.js LTS suportado, TypeScript em `strict`, NestJS com `@nestjs/platform-fastify`, Fastify, PostgreSQL 16+ compatível, TypeORM, Redis com driver/adaptador adequado, Swagger UI + OpenAPI, Docker e Compose, Jest, testes HTTP Fastify reais, ESLint/Prettier, validação por DTO e configuração tipada. Definir versões exatas após ler release notes, compatibilidade de dependências e advisories atualizados.

Fluxo lógico: `React/Vite -> HTTP Fastify/Controllers/DTOs/Guards -> Use Cases (Application) -> Domain (entidades e regras puras) -> Ports (repository/cache/storage/email) -> Adapters TypeORM/PostgreSQL, Redis, storage, e-mail`. **Dependências de código sempre apontam para dentro:** domain não importa NestJS, TypeORM, Fastify ou Redis; application usa interfaces abstratas; infraestrutura implementa portas; apresentação apenas traduz HTTP.

```text
ConectaTEA/
├── Frontend/                        # manter existente, compatível
├── BackendJava/                     # LEGADO; manter até cutover aprovado
├── Backend/                         # novo NestJS TypeScript, criar se não existir
│   ├── src/
│   │   ├── main.ts                  # FastifyAdapter, global prefix /api, swagger
│   │   ├── app.module.ts
│   │   ├── config/                  # validação tipada de env; falha cedo
│   │   ├── shared/                  # contrato HTTP, erros, auth, logger e portas
│   │   ├── database/                # data source, migrations, config TypeORM
│   │   └── modules/
│   │       ├── auth/
│   │       ├── users/
│   │       ├── password-reset/
│   │       ├── email-verification/
│   │       ├── children/
│   │       ├── professionals/
│   │       ├── practice-areas/
│   │       ├── practice-locations/
│   │       ├── social-networks/
│   │       ├── social-connections/
│   │       ├── audit/
│   │       └── ...                  # outros módulos pertencem ao Giovani
│   ├── test/
│   ├── Dockerfile                    # coordenação com #107, sem modificar em paralelo
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
├── docs/refatoracao-typescript/
└── docker-compose.yml              # ownership #107; coordenar interface
```

Dentro de cada módulo usar `domain/entities`, `domain/ports`, `application/use-cases`, `application/dto` (se necessários), `infrastructure/persistence/entities`, `infrastructure/persistence/repositories`, `presentation/http/controllers`, `presentation/http/dto` e arquivo `*.module.ts`. Não impor camadas vazias por ritual; otimizar simplicidade e testabilidade. DTO HTTP não é entidade ORM. Nunca retornar entidade TypeORM diretamente, especialmente hashes, tokens, dados clínicos ou relações privadas. Enforcar `synchronize: false`; migrations manuais. Evitar abstrações duplicadas, service god object, imports circulares, `any`, `console.log` de credenciais e `catch` que esconde falha.

## 5. NORMAS DE SEGURANÇA E PRIVACIDADE OBRIGATÓRIAS

**Dados de crianças, famílias, saúde e profissionais requerem proteção reforçada e LGPD.** Segurança não é checklist cosmético: implementar e testar autorização por ID/recurso a cada leitura, atualização, upload, exclusão e listagem. Acesso autorizado depende de função, vínculo vigente e autoria quando aplicável. Se a porta de vínculo do Giovani não estiver implementada, **fail closed** (não conceder acesso).

1. Guards globais e policies granulares, autenticação padronizada e revogação JWT mediante `credentialsVersion` conforme legado. Não usar `MiddlewareConsumer.forRoutes` como única barreira de autorização em rotas Fastify.
2. Cookies `HttpOnly`, `Secure` em HTTPS, `SameSite` conforme ameaças reais; não regressar em CSRF. Preservar contrato do frontend para busca do token CSRF; CORS com origens permitidas e credentials de modo estrito.
3. `ValidationPipe` com whitelist/forbid, transformação cautelosa, limites de payload, comprimento, paginação, strings e enums; não copiar campos client-provided como `ownerId`, `role` ou `userId` para decisões de autorização.
4. SQL sempre parametrizado, TypeORM QueryBuilder seguro; nunca interpolar input em SQL, ORDER BY ou nomes de colunas sem allowlist. Transações e locks para concorrência crítica; banco reforça UNIQUE/FK/CHECK/índices.
5. Rate limiting em login, tokens, forgot/reset, verificação; rate limit **compartilhado Redis** em ambiente com múltiplas réplicas (#107). Enquanto não integrado, ter fallback explícito e configurações seguras, não fingir persistência global.
6. Reduzir superfície multipart/arquivos: validar MIME real + extensão e assinatura conforme formato, limitar tamanho/quantidade/campos/índices, sanitizar nomes, garantir storage fora do diretório público, lidar com backpressure e erros.
7. Proteção SSRF em resoluções de URL externa, se existir, allowlist e bloqueio IPs internos; proteger path traversal; não realizar redirects arbitrários; segurança de respostas/headers com plugins Fastify suportados.
8. Usar `npm audit` e scanners de dependências (e SAST/secret scanning quando disponível), revisar GitHub advisories inclusive de `@nestjs/platform-fastify`, multipart, Fastify routing, adapters, TypeORM, Redis driver, JWT, cookies. **Registrar advisory, versão afetada, versão corrigida e teste aplicável.** Revisão deve ser renovada ao executar este prompt.
9. Testar regressões de path bypass de middleware em Fastify: trailing slash, percent-encoding, HEAD, duplicate slash, absolute-form, parâmetro vazio e outras normalizações relevantes; autenticação precisa ficar em Guard e serviço de autorização, não só middleware path-scoped.
10. Política de logs: sem tokens, senhas, e-mails integrais ou dados clínicos nos logs; correlation/request IDs, mínimo necessário; tratamento de erros sem stack trace público; Swagger protegido/fechado em produção.
11. Segredos fora do Git; `.env.example` sem credenciais reais; credenciais diferentes por ambiente; não expor PostgreSQL e Redis publicamente. Docker roda sem root, imagens pinadas e health checks.
12. Fluxos que usam eventos após transação precisam ser consistentes; se a entrega confiável for necessária, avaliar transactional outbox sem fazer arquitetura distribuída prematura.

Referências de pesquisa: `https://github.com/nestjs/nest/security/advisories`, `https://api-security.owasp.org/editions/2023/en/0x11-t10/`, `https://github.com/nestjs/nest/security/advisories/GHSA-hpvc-wj3g-h9p8`, `https://github.com/nestjs/nest/security/advisories/GHSA-c987-fv5x-hmpg`. Não considerar estes links lista exaustiva.

## 6. TYPEORM, BANCO E MIGRAÇÃO DE DADOS — ISSUE #99

- Inspecionar **as 17 migrations Flyway V1–V17** e todas entidades JPA; extrair tabelas, colunas, enums, defaults, unique, FKs, índices, histórico, auditoria e políticas de exclusão. Criar tabela de correspondência Java/JPA -> PostgreSQL -> TypeORM.
- Garantir **zero perda de dados** e evolução não destrutiva. `synchronize: false`; NUNCA `dropSchema`, migration gerada sem inspeção ou `schema:sync` em banco existente.
- Banco existente já passou por Flyway; **não reaplicar** DDL inicial sem reconhecer schema e estado; criar plano de baseline/adopção do TypeORM compatível, testar em clone/anônimo com backup-restauração e checksums/contagens. Schema novo e banco legado precisam de trilhas de instalação/migração explicitamente testadas.
- Datas civis `YYYY-MM-DD` e instantes UTC ISO-8601; regra de apresentação no fuso `America/Bahia`, consistente com legado. Validar inclusive mudanças de timezone e fronteiras de dia.
- Evitar `cascade` indiscriminado, `eager` não justificado, N+1, paginação sem ordenação estável e QueryBuilder com input inseguro. Tipar entidades e mapear relations/indices. Não usar entidades ORM como DTO HTTP.
- Migrations de novos módulos de Giovani: alinhar naming, schemas, foreign keys e revisão; qualquer migration que toque entidades de ambos precisa de PR/revisão conjunta.

## 7. DOCKER, REDIS, SWAGGER — CONTRATOS TRANSVERSAIS

- **Dockerização consolidada é issue #107 (Giovani)**. Gabriel (#93, #99) prepara API para container (variáveis de ambiente, readiness, liveness, build de produção sem dependências de dev, portas configuráveis). Coordenar interface de Compose e Dockerfile; não competir editando `docker-compose.yml` ao mesmo tempo. O Compose final deve incluir API NestJS, PostgreSQL, Redis, persistência apenas onde aplicável, rede privada, healthchecks, non-root, env sem segredos e Java em perfil de transição.
- **Redis operacional/cache é issue #107 (Giovani)**: Gabriel implementa/define porta de cache e rate limit consumida por suas issues, e convida revisão de Giovani; estratégias de TTL/invalidação e chaves por usuário/criança; nunca guardar respostas clínicas em cache compartilhado sem segregação e justificativa. PostgreSQL permanece fonte de verdade.
- **Swagger consolidado é issue #108 (Giovani)**: Gabriel configura `@nestjs/swagger` e documenta todos os seus endpoints com DTOs, security schemes, 401/403/404/409/422, exemplos e status; Giovani completa os endpoints dos seus módulos e testes de comparação OpenAPI. Expor `/api/docs` apenas em desenvolvimento/ambiente autorizado; exportar spec versionada conforme política acordada.
- Não ativar roteamento fictício só para Swagger parecer completo.

## 8. ETAPAS DE IMPLEMENTAÇÃO OBRIGATÓRIAS (GABRIEL)

### Fase A — Baseline, Git e inventário
- Verificar estado limpo do git, último `origin/main`, commit-base, PRs concorrentes e que não há mudanças de Giovani sendo sobrescritas.
- Criar backup seguro do baseline de acordo com a política do projeto **sem força e sem alterar main**. Documentar SHA, branch backup e data.
- Criar branch **exclusiva de Gabriel**: `refactor/gabriel-backend-nestjs-clean-architecture` baseada no baseline corrente. Se já existir, verificar SHA/ancestralidade e usar nome incremental sem sobrescrever.
- `git fetch origin && git switch main && git pull --ff-only origin main && git switch -c refactor/gabriel-backend-nestjs-clean-architecture` apenas se não houver alterações locais e nenhuma branch homônima. Não fazer `git reset --hard` nem `git push --force`.
- Produzir artefatos de inventário **ANTES** de alterar código. Conferir endpoints/entidades/testes e distribuição com Giovani; listar divergências, dependências e lacunas.

### Fase B — #93 Fundação
- Scaffold NestJS + Fastify configurado, TypeScript strict, módulos, portas, DI, validação global e exceções, Swagger básico, health, graceful shutdown, logs seguros, integração de configurações. Escolher bibliotecas compatíveis com Fastify; não utilizar middleware Express indevidamente.
- Tests de bootstrap, schema OpenAPI, requisições malformadas, headers e exceções. Atualizar docs.

### Fase C — #99 Banco
- Mapeamento JPA/SQL/TypeORM de toda a base antes de escrever migrações; baseline seguro; testes reais PostgreSQL.
- Documentar interfaces de entidades e migrations que Giovani deverá respeitar; parar se houver incompatibilidade destrutiva sem solução comprovada.

### Fase D — #94 Autenticação
- Reimplementar login/logout/me/csrf, JWT com invalidation, cookies, CSRF, rate limiting (integração via porta com #107), políticas de acesso, testes de bypass. Precisar de porta de auditoria (#100).

### Fase E — #95 Usuários/senha/e-mail
- Reimplementar cadastro/perfil/exclusão, recovery/versionamento de credenciais, confirmação de e-mail; provedores de notificação por contrato, não duplicar #105. Testar concorrência, enumeração e respostas.

### Fase F — #96 Crianças
- CRUD/estado/arquivamento/histórico/permissões; integrar porta de vínculo de #101, fail-closed se ausente; testes profissionais vs responsáveis, gestor/membro, arquivada e não vinculada.

### Fase G — #97 Profissionais
- Perfil, fotos Fastify, storage, remoção/limpeza/URLs; validação de imagem e isolamento, testes upload malformado e 401/403.

### Fase H — #98 Catálogos e conexões
- Áreas de atuação, locais, redes sociais, conexões; testes CRUD, ownership, autorização. Não confundir conexão social e vínculo de cuidado.

### Fase I — #100 Auditoria e observabilidade
- AuditLog, logger, correlation ID, tratamento de erros, health/readiness, métricas protegidas, documentação dos eventos e contratos.

### Fase J — integração e handoff
- Testar **todas as issues Gabriel** por integração, contrato HTTP, escopo por usuário/criança e frontend relevante.
- Exportar contrato OpenAPI/ports para Giovani, revisar PRs e corrigir conflitos em colaboração; **não** executar merges de módulos incompletos na `main`.
- Fazer PR de Gabriel **contra `main` ou branch de integração combinada**, com plano de ordem de merges, CI e aprovação de Giovani. Não apagar Java; somente cutover conjunto depois que #108 estiver aprovado.

## 9. GIT: REGRAS ESTRITAS EM PORTUGUÊS

- Branch exclusiva: `refactor/gabriel-backend-nestjs-clean-architecture` (se indisponível, novo sufixo documentado). A branch de Giovani é independente; NÃO tocar nela.
- **Commits convencionais (Conventional Commits), todos com descrição em português**, por funcionalidade pequena/coesa. Exemplos:
  - `docs(arquitetura): mapeia contratos e módulos do backend Java`
  - `chore(nestjs): configura fastify e validação global`
  - `feat(autenticacao): implementa login com cookie httpOnly e csrf`
  - `feat(criancas): migra cadastro e consulta autorizada`
  - `feat(usuarios): implementa recuperacao segura de senha`
  - `test(seguranca): cobre acesso indevido por recurso`
  - `refactor(banco): organiza repositorios e migrations do typeorm`
  - `docs(swagger): descreve endpoints de profissionais`
- Após concluir cada mudança coesa com testes e revisão local: executar `git status`, `git add` **dos caminhos relevantes** (preferir evitar `git add .` cego), `git commit -m "tipo(escopo): descricao em portugues"`, `git push -u origin <branch>` na primeira publicação ou `git push origin <branch>` depois. **Não empilhar alterações sem commits até o fim**. Se um comando falhar, não declarar sucesso; registrar motivo e resolver.
- Evitar `force push`, squash irreversível sem revisão, exclusão de arquivos legados, merge automático para `main`, commits com segredos/binários/DB dumps. CI e testes são gate para PR.
- Cada PR deve indicar `Refs #93` etc. Só usar `Closes #N` quando o escopo de aceite estiver **realmente completo e comprovado**. Não fechar issue só porque criou esqueleto.

## 10. MATRIZ DE PARIDADE E DE TESTE — GATE DE CONCLUSÃO

Para cada rota/fluxo de Gabriel, registrar linha com:

`modulo | arquivo controller Java | metodo HTTP | path | request DTO | response DTO | erros | papel | autorização por recurso | entidades | transações | eventos | consumidor frontend | teste Java | teste TS | migração SQL | resultado | evidência | observações`.

Cobertura obrigatória:
- Endpoint feliz e inputs inválidos 400/422 conforme contrato.
- 401 ausente/expirado; 403 autorizado incorretamente; IDOR 403/404 consistente; sem vazamento por enumeração.
- CSRF presente/ausente, cookie seguro, JWT antigo invalidado; password reset concorrente; status de e-mail.
- Criança vinculada/não vinculada, papel responsável/profissional/gestor, arquivada, históricos e acesso de ex-membro.
- Upload foto: tamanho, MIME, assinatura, traversal, extensão forjada, concorrência, exclusão/limpeza, URL pública/privada.
- Persistência verdadeira (não mocks em E2E), transações e restauração PostgreSQL; migrations V1–V17 reconciliadas.
- SQL injection, mass assignment, pagination, rate limiting e saturação de request.
- Testes regressão de normalização de URL Fastify e multipart. Segurança de logs, Swagger e configuração de produção.
- Frontend continua funcionando com cookies, tipagem, datas, status e mensagens de erro existentes.

Executar `npm ci`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:e2e`, build e auditorias equivalentes **apenas depois de criar os scripts reais**; registrar comandos, saída e ambiente. Nunca marcar testes como executados se não foram. Quando serviço externo/banco/Docker indisponível, marcar `BLOCKED`, explicar e preservar teste para CI. Em PR citar gaps explicitamente.

## 11. POLÍTICA DE MUDANÇAS E DEPENDÊNCIAS ENTRE GABRIEL E GIOVANI

- Definir contratos de portas para `LinkedChildAuthorizationPort`, `NotificationSenderPort`, `AuditWriterPort`, `CachePort`, `RateLimitStorePort` e qualquer entidade compartilhada, com convenções de ID/status/datas/erros. Os nomes são propostas; harmonizar com implementação real. Não acoplar domínio a classes de outros módulos.
- Gabriel é proprietário da fundação e auth; Giovani é proprietário de vínculo e Redis; nenhum deve alterar diretórios do outro sem PR e acordo. Alterações em migrations, `app.module.ts`, config global, Docker e Swagger exigem revisão cruzada.
- Auth por resource ID não pode depender apenas de `role=PROFISSIONAL`: exigir relação válida no backend. Onde vínculo ainda não disponível, negar por padrão e documentar teste bloqueado.
- Migration e PRs devem permitir integração incremental, porém produção não pode ser habilitada parcialmente de forma insegura.
- Definir sequência de merge conjunta e um PR de integração final. Não resolver conflitos escolhendo arbitrariamente 'ours/theirs' sem revisar ambos os comportamentos.

## 12. ENTREGÁVEIS MÍNIMOS DO CODEX

1. Branch separada de Gabriel, commits convencionais em português e pushes verificáveis.
2. Inventário integral do Java atual, matriz endpoint/entidade/consumer/teste, arquitetura e decisões.
3. Código TS das issues #93–#100 completo, modular, com validação, documentação e testes.
4. Plano de migração segura TypeORM para schema existente, evidências dos testes com PostgreSQL.
5. `README` de execução local, `.env.example` sem segredos, configurações compatíveis com Docker/Redis fornecidas a Giovani.
6. Documentação Swagger dos endpoints de Gabriel; segurança e relatórios de auditoria; lista de advisories consultados.
7. Documentação de contratos e dependências pendentes com Giovani, matriz PASS/FAIL/BLOCKED e PR pronto para revisão.
8. Relatório final por issue: concluído/parcial/bloqueado, arquivos alterados, testes executados/resultados, riscos residuais, comando para executar, link do PR e próximos passos.

## 13. CHECKLIST FINAL — NÃO DECLARAR CONCLUSÃO SEM TODOS OS ITENS

- [ ] O baseline e a branch de backup estão registrados e recuperáveis; Java legado intacto.
- [ ] Inventário do código inteiro + todas as rotas e consumidores React foi produzido; diferenças do snapshot antigo registradas.
- [ ] Os oito módulos/issues de Gabriel estão implementados, com critérios próprios atendidos.
- [ ] Interfaces acordadas com Giovani; nenhum módulo dele sobrescrito.
- [ ] API usa NestJS + Fastify, TypeScript strict, PostgreSQL + TypeORM seguro, sem `synchronize`, com contracts/migrations.
- [ ] Existe integração definida com Redis, Docker e Swagger sem falsa conclusão das issues #107/#108.
- [ ] OWASP/avisos de segurança conferidos e controles testados, principalmente autorização por recurso, cookies/CSRF, bypass de path e upload multipart.
- [ ] Todos os testes aplicáveis rodam com banco real, os bloqueios estão registrados e não há regressão silenciosa.
- [ ] CI/PR/revisão, commits/push em branch separada, documentação e plano de rollback completos.
- [ ] **Nenhum merge na main e nenhuma remoção do Java sem avaliação e aprovação da migração integral dos dois responsáveis.**

**INSTRUÇÃO FINAL AO CODEX:** execute o trabalho de forma incremental, com foco em engenharia de software e qualidade de produção. Primeiro mapeie a realidade do repositório e estabeleça o contrato com Giovani; depois implemente as issues #93–#100 em sequência coerente, com commits e pushes convencionais em português, evidências de teste, atualização das issues e PRs. Não apresente relatório genérico como substituto de implementação e não avance cegamente sobre módulos da outra pessoa.
