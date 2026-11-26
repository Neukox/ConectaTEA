# Histórico e retomada da migração do backend

Este arquivo registra o estado da migração TypeScript do ConectaTEA e orienta a próxima sessão de trabalho. Ele não substitui o prompt mestre nem declara a migração concluída.

## Instrução obrigatória para continuar

Antes de alterar código, leia novamente, do início ao fim, o arquivo:

[`PROMPT_MESTRE_CODEX_CONECTATEA_REFACTOR_TYPESCRIPT_GABRIEL.md`](./PROMPT_MESTRE_CODEX_CONECTATEA_REFACTOR_TYPESCRIPT_GABRIEL.md)

Siga os limites de responsabilidade, etapas, requisitos de inventário, segurança, testes, documentação e Git definidos nele. Em seguida, confira este histórico, o estado real do Git e os arquivos atuais. Continue de onde a migração parou; não recrie o que já existe e não trate itens descritos como concluídos sem verificar o código e as evidências. Este histórico foi escrito durante a implementação de recuperação de senha; a última execução de testes foi interrompida antes de apresentar resultado.

## Pastas e Git

- `C:\Projetos\ConectaTEA\BackendJava` é o backend Java original e deve permanecer como referência, sem remoção ou substituição durante esta migração.
- `C:\Projetos\ConectaTEA\Backend` é a pasta visível do novo backend NestJS + Fastify. No estado atual, é uma junction do Windows para `Backend` dentro do worktree Git da branch `refactor/gabriel-backend-nestjs-clean-architecture`, localizado em `%TEMP%\ConectaTEA-refactor-gabriel-backend-nestjs`.
- `docs\refatoracao-typescript` contém o inventário, a matriz, os contratos entre equipes, decisões, riscos, plano de dados e progresso.
- O novo backend não deve conter fontes Java. Não copie nem mova `BackendJava` para dentro dele.
- A branch foi criada sobre o baseline `2ece8043769e1274d66f36224fe68c9322326ebd`. O commit `bb9ec51` contém documentação inicial. No último status verificado, havia alterações de código e documentação sem commit e a branch estava um commit à frente de `origin/main`. Confira novamente antes de qualquer operação Git.
- Não usar `git add .`, reset destrutivo, force push ou merge para `main`. O prompt mestre autoriza commits convencionais em português e push da branch após validação; registrar falhas em vez de presumir sucesso.

## Estrutura NestJS já criada

O app tem `src/main.ts`, `app.module.ts`, `application.setup.ts`, `config`, `shared`, `database`, `health` e módulos sob `src/modules/`:

`auth`, `users`, `password-reset`, `email-verification`, `children`, `professionals`, `practice-areas`, `practice-locations`, `social-networks`, `social-connections` e `audit`.

Os módulos implementados parcialmente usam as camadas `domain`, `application`, `infrastructure` e `presentation`. A existência de um diretório ou de um `*.module.ts` vazio é apenas uma fronteira NestJS, não uma migração funcional daquele domínio. Não criar endpoints fictícios para preencher módulos.

## O que está implementado até aqui

### Fundação (#93), parcial

- NestJS com Fastify, TypeScript strict, prefixo `/api`, configuração validada, DTOs com whitelist, filtro de erros JSON, request ID, headers de segurança, CORS, Swagger condicional, health checks e shutdown.
- TypeORM/PostgreSQL configurado com `synchronize`, `dropSchema` e execução automática de migrations desativados.

### Autenticação e segurança (#94), parcial

- Login, logout, sessão atual e emissão do token CSRF.
- JWT HS256, cookie JWT HttpOnly, comparação BCrypt, CSRF double-submit, guard de autenticação e conferência de `credentials_version` contra o usuário ativo no banco.
- Rate limit por porta e adapter PostgreSQL; depende da migration TypeORM explícita e ainda precisa de teste com PostgreSQL real.

### Usuários, verificação de email e recuperação (#95), parcial

- Cadastro de usuário com hash BCrypt, normalização de email, persistência transacional, linha profissional base quando aplicável e token de verificação persistido como SHA-256.
- Leitura/alteração do próprio perfil. Desativação de conta falha fechada até haver integração segura com vínculos (#101).
- Verificação de email com request, confirmação de token de uso único e consulta do estado da própria conta; a entrega depende do adaptador de notificações.
- Recuperação de senha adicionada nesta sessão: `POST /auth/password/forgot` e `POST /auth/password/reset`, controller/DTO, serviço, porta, repositório PostgreSQL e rate limit próprio. A solicitação tem resposta neutra; tokens são aleatórios e persistidos como SHA-256; o reset verifica validade em transação, usa locks, consome token uma vez, salva hash BCrypt e incrementa `credentials_version` para invalidar sessões JWT antigas.
- Quando o sender de email não está disponível, o fluxo de recuperação não cria token nem invalida token anterior. O link não é entregue até que um adaptador real de notificação seja integrado.

### Banco e observabilidade, parcial (#99 e #100)

- Existe uma migration TypeORM independente para janelas de rate limit. Ela não altera as 17 migrations Flyway e não roda automaticamente.
- Request IDs, tratamento de erros e logs sanitizados estão na fundação. Auditoria persistida, métricas protegidas e mapeamento completo JPA/SQL/TypeORM ainda faltam.

### Módulos que ainda são estrutura

`children`, `professionals`, `practice-areas`, `practice-locations`, `social-networks`, `social-connections` e `audit` ainda não representam a migração funcional dos respectivos controllers e regras Java. O módulo `password-reset` deixou de ser vazio nesta sessão; verifique os arquivos antes de continuar.

## O que falta para concluir os 50% atribuídos a Gabriel

O prompt divide o trabalho por issues: #93–#100 para Gabriel e #101–#108 para Giovani. Isso representa metade das issues atribuídas, **não significa que metade do código total já foi migrada**. A parte de Gabriel só estará concluída quando os oito escopos estiverem implementados, testados e documentados; hoje todos permanecem parciais ou pendentes.

1. **#93 — Fundação:** revisar compatibilidade e avisos de segurança vigentes; completar testes de normalização/bypass de rotas Fastify, erros, bootstrap e OpenAPI; documentar e produzir a especificação conforme o prompt.
2. **#94 — Autenticação:** validar cookies, CSRF, rate limits, JWT antigo e bypasses com cobertura maior e PostgreSQL/migration aplicados; corrigir divergências encontradas no legado e no frontend.
3. **#95 — Usuários/senha/email:** testar os fluxos de cadastro, perfil, verificação e reset; cobrir token expirado/inválido/usado, concorrência e enumeração; integrar a porta de email quando disponível; revisar respostas e contrato com React. Testes atuais com mocks não substituem persistência real.
4. **#96 — Crianças:** migrar rotas, estados, arquivo e histórico com autorização por recurso. A autorização depende do contrato/adapter de vínculos de #101; até integração segura, negar acesso por padrão.
5. **#97 — Profissionais:** perfil e foto, validação real de multipart/conteúdo, armazenamento, isolamento, exclusão e limpeza segura.
6. **#98 — Catálogos/conexões:** migrar áreas, locais, redes sociais e conexões com ownership e regras do Java; conexão social não pode conceder acesso clínico.
7. **#99 — PostgreSQL/TypeORM:** inventariar todas as 17 migrations e entidades JPA; mapear colunas, constraints e relações; definir baseline/adopção não destrutiva; testar backup/restore e contagens em PostgreSQL real. Não executar migration em banco real sem o procedimento documentado e seguro.
8. **#100 — Auditoria/observabilidade:** persistência/porta de auditoria, eventos, correlação, logs, health/readiness e métricas protegidas; definir contratos compartilhados sem implementar os domínios de Giovani.
9. **Gate transversal:** comparar todas as rotas com Java, testes Java e consumidores React; registrar PASS/FAIL/BLOCKED por evidência; completar README, `.env.example`, matriz, riscos, plano de cutover e handoff. Nenhum issue deve ser marcado completo sem seus critérios.

## Validação e limites conhecidos

- O app exige Node `>=26.13.1`. Node 26.13.1 está disponível no cache local em `C:\Users\gabri\AppData\Local\npm-cache\_npx\1ae00c5d9f6974d6\node_modules\node\bin`; use essa versão para scripts, verificando o `node --version` antes.
- Em execução anterior, antes das últimas alterações de verificação de email e recuperação de senha, `npm test`, `npm run typecheck`, `npm run lint` e `npm run build` foram registrados como aprovados, com 16 testes Fastify usando mocks nas fronteiras.
- Nesta sessão foi iniciada nova execução de `npm test` e ela foi interrompida antes de aparecer o resultado. **Não considerar a nova suíte aprovada.** Reexecutar `npm test`, `npm run typecheck`, `npm run lint` e `npm run build` após conferir a árvore atual. Registrar saídas reais.
- Os testes existentes não comprovam transações, concorrência ou compatibilidade das queries em PostgreSQL real. O PostgreSQL/clone para validação não foi disponibilizado no último registro.
- A integração externa de email continua indisponível; as dependências de vínculos #101 também não estão integradas.
- As alterações de recuperação de senha, testes e documentos feitas nesta sessão ainda precisam ser revistas, validadas e commitadas em commits coesos. Nenhum push ou PR foi confirmado nesta sessão.

## Próxima sequência recomendada

1. Leia por inteiro o prompt mestre indicado no começo deste arquivo.
2. Inspecione `git status`, a branch/worktree, os arquivos alterados e os módulos atuais; confirme que `BackendJava` segue intacto.
3. Termine a validação do código recente e corrija erros antes de avançar. Adicione cobertura de serviço para token de uso único, expiração e incremento de versão; marque explicitamente o teste PostgreSQL como bloqueado se não houver banco disponível.
4. Revise/atualize `docs/refatoracao-typescript/PROGRESSO.md` e `MATRIZ_PARIDADE.md` com os resultados realmente obtidos.
5. Continue os escopos #93–#100 em sequência coerente, começando pelas lacunas de banco (#99) e pelos módulos de domínio ainda sem comportamento. Não implemente #101–#108, mas defina portas e registre dependências.
6. Faça commits pequenos e convencionais em português, somente depois dos testes correspondentes, e publique a branch sem force push, conforme o prompt mestre.
