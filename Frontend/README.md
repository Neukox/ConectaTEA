# ConectaTEA: frontend

Aplicação web que aproxima famílias e profissionais no acompanhamento de crianças com TEA. React 19, TypeScript, Vite, Tailwind CSS 4, React Router e TanStack Query.

> **Situação atual:** todos os módulos usam a API em TypeScript quando `VITE_API_URL` está configurada. Sem ela, o app roda com dados de demonstração, guardados só enquanto a página está aberta.

## Como rodar

Precisa do Node 22.22.3 ou mais novo.

```bash
npm ci
npm run dev
```

O app abre em `http://localhost:5173`, em modo de demonstração: qualquer e-mail e senha válidos entram.

### Com a API

1. No repositório `ConectaTEA-BackendNestJS`, rode `docker compose up --build`. A API abre em `http://localhost:3001/api`.
2. Aqui, copie `.env.example` para `.env` e rode `npm run dev` de novo.
3. Use sempre `http://localhost:5173`, e não `127.0.0.1`: a API só aceita o endereço que estiver em `CORS_ORIGINS`.

Todos os módulos usam a API quando ela está configurada; sem `VITE_API_URL`, o app inteiro roda com dados de demonstração. Ainda avisam que chegam na próxima etapa: as duas etapas, os dispositivos, o plano e a escolha de notificações.

A câmera que lê o QR Code do convite só abre em `https` ou em `localhost`, por regra dos navegadores.

Sem uma chave de e-mail na API, os links de confirmação e de nova senha aparecem no log dela.

`VITE_API_URL` é lida no momento do build. Em produção, prefira site e API no mesmo domínio principal, como `app.` e `api.`, para o cookie da sessão funcionar.

| Comando                | O que faz                                                                      |
| ---------------------- | ------------------------------------------------------------------------------ |
| `npm run dev`          | Servidor de desenvolvimento                                                    |
| `npm run build`        | Confere os tipos e gera `dist/`                                                |
| `npm run lint`         | ESLint e fronteiras da arquitetura                                             |
| `npm test`             | Testes de regras de negócio e de fluxos inteiros                               |
| `npm run format`       | Prettier                                                                       |
| `npm run build:previa` | Prévia navegável, com barra para trocar de tela e de aparelho (`dist-previa/`) |

## Arquitetura: monólito modular em camadas

É um único aplicativo, dividido em módulos por assunto do negócio. Cada módulo tem as próprias camadas e só mostra aos outros o que está na porta de entrada.

```
src/
├── app/                 Junta tudo: rotas, provedores, tratamento de erro
│   └── composicao/      Único lugar que escolhe os adaptadores (demonstração ou API)
├── modules/             Um módulo por assunto
│   └── sessoes/
│       ├── domain/          Tipos, regras puras e o contrato do repositório
│       ├── application/     Casos de uso: hooks que as telas chamam
│       ├── infrastructure/  Adaptadores que cumprem o contrato: `demo/` e `http/`
│       ├── presentation/    `paginas/` e `componentes/`
│       ├── index.ts         Porta de entrada para os outros módulos
│       └── rotas.ts         Rotas do módulo, com carregamento sob demanda
├── shared/              Base comum, sem regra de um módulo: UI, layout, Capi, voz, utilitários
└── previa/              Barra de revisão da prévia. Não entra no build de produção
```

**Módulos:** `anotacoes`, `autenticacao`, `busca`, `configuracoes`, `criancas`, `foco`, `interpretador`, `metas`, `missoes`, `notificacoes`, `painel`, `passaporte`, `profissionais`, `progresso`, `sessoes`, `site`, `treinamento` e `vinculos`. Um módulo só tem as camadas de que precisa: `site` e `treinamento`, por exemplo, são só apresentação.

### Para onde as dependências apontam

```
presentation ──► application ──► domain ◄── infrastructure
```

- `domain` não conhece React, rotas nem API.
- `presentation` nunca importa `infrastructure`.
- Um módulo usa outro só por `~/modules/<nome>` ou, dentro do domínio, por `~/modules/<nome>/domain`.
- `shared` não conhece nenhum módulo.
- Não há ciclos entre módulos.

`ferramentas/arquitetura.mjs` confere essas regras em todo `npm run lint`, então uma importação errada quebra o CI.

### SOLID na prática

| Princípio               | Onde aparece                                                                                  |
| ----------------------- | --------------------------------------------------------------------------------------------- |
| Responsabilidade única  | A página organiza, o componente desenha, o hook de aplicação executa e o domínio decide       |
| Aberto para extensão    | Um adaptador novo entra sem alterar telas nem regras                                          |
| Substituição            | Demonstração e API cumprem o mesmo contrato, e os testes trocam um pelo outro                 |
| Interfaces pequenas     | Família e equipe têm contratos separados, como `portaDeCriancas` e `portaDeCriancasDaFamilia` |
| Inversão de dependência | O caso de uso pede uma porta com `usePorta`; quem escolhe o adaptador é `app/composicao`      |

### Como ligar um módulo à API

1. Crie `modules/<nome>/infrastructure/http/`, com uma classe que cumpra o contrato de `domain/Repositorio…` e receba o `ClienteHttp`. O módulo `autenticacao` serve de exemplo.
2. Traduza ali os dados da API para os tipos do domínio.
3. Acrescente a ligação em `app/composicao/dependencias.ts`. Ela vale no lugar da demonstração quando `VITE_API_URL` existe.

Carregamento e erro já são tratados em um lugar só (`app/Fronteira.tsx`). O `ClienteHttp` cuida do cookie da sessão, da proteção CSRF e das mensagens de erro da API.

### Como criar um módulo

1. Comece pelo `domain`: tipos, regras e contrato.
2. Crie a porta e os hooks em `application`, com `useConsulta` para ler e `useComando` para gravar.
3. Escreva o adaptador em `infrastructure/demo` e ligue-o em `app/composicao`.
4. Monte as telas em `presentation`, declare-as em `rotas.ts` e junte o módulo em `app/rotas.tsx`.

## Convenções

- O código usa o vocabulário do negócio, em português. Só os nomes das camadas ficam em inglês.
- Medidas seguem o design em pixels: `h-54` são 54 px e `fs-16` é letra de 16 px. A escala fica em `src/app/estilos.css`.
- Endereços ficam em `shared/config/rotas.ts`.
- Os testes de regra ficam ao lado do arquivo testado, e os de fluxo, em `src/app/testes`.
- As falas do Capi são gravadas. Ao mudar um texto falado, rode `ferramentas/voz.py`; o teste `falas.test.ts` avisa quando faltar uma gravação.
