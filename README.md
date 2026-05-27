# Hub4Pay — Carreiras (Front-end)

Aplicação **front-end funcional** do módulo de carreiras / RH da Hub4Pay,
construída para demonstração do produto em call para o time de desenvolvimento.

> ⚠️ Esta é uma entrega **somente front-end**. Não há back-end real, banco de
> dados ou autenticação. Os dados são mockados localmente e persistidos no
> `localStorage` do navegador.

---

## Como rodar

Pré-requisitos: **Node.js 20+** e **npm** (ou pnpm / yarn).

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run dev

# Build de produção
npm run build && npm run start
```

A aplicação fica em [http://localhost:3000](http://localhost:3000) — a rota
inicial redireciona para `/carreiras`.

---

## Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **TailwindCSS** com tokens do design system Hub4Pay (`tailwind.config.ts`)
- **React Hook Form** + **Zod** para formulários e validação
- **Lucide React** para ícones
- **localStorage** como camada de persistência simulada

O design system está documentado em `hub4pay-design-system.md` e refletido em
`src/app/globals.css` + `tailwind.config.ts`. A logo oficial fica em
`public/logo.svg` (copiada de `branding/`).

---

## Rotas disponíveis

### Públicas

| Rota | Descrição |
|---|---|
| `/carreiras` | Listagem pública de vagas com hero, filtros (área, modelo, localização) e estado vazio. |
| `/carreiras/[slug]` | Página de detalhes da vaga (descrição, responsabilidades, requisitos, diferenciais, benefícios + CTA de candidatura). |
| `/carreiras/[slug]/candidatar` | Formulário público de candidatura, com campos padrão + campos personalizados dinâmicos da vaga + LGPD + tela de sucesso. |

### Administrativas (`/admin/...`)

> Não há login real — a área é pública e direta para fins de demonstração.

| Rota | Descrição |
|---|---|
| `/admin/carreiras` | Dashboard de vagas com KPIs, busca, filtro de status e tabela com ações (visualizar, editar, pausar/publicar, ver candidatos). |
| `/admin/carreiras/nova` | Formulário de criação de vaga + builder de campos personalizados. |
| `/admin/carreiras/[id]/editar` | Mesmo formulário, carregando dados existentes. |
| `/admin/carreiras/[id]/candidatos` | Lista de candidaturas da vaga, com KPIs, filtros, tabela e drawer lateral de detalhes (com troca de status). |

---

## Escopo da demonstração

Esta demo cobre os dois fluxos principais do produto:

### Fluxo do candidato
1. Acessa `/carreiras` e visualiza as vagas abertas.
2. Filtra por área, modelo de trabalho ou localização.
3. Abre uma vaga em `/carreiras/[slug]`.
4. Clica em "Candidatar-se".
5. Preenche o formulário (incluindo campos personalizados criados pelo RH).
6. Anexa um currículo (upload **simulado** — nenhum arquivo é enviado).
7. Aceita os termos da LGPD e envia.
8. Visualiza a tela/toast de sucesso.

### Fluxo do RH
1. Acessa `/admin/carreiras`.
2. Vê os indicadores e a lista completa.
3. Cria uma nova vaga em `/admin/carreiras/nova`.
4. Define informações básicas, descrição, requisitos, etc.
5. Adiciona campos personalizados via **CustomFieldBuilder** (tipos suportados: texto curto/longo, e-mail, telefone, número, data, URL, seleção única, múltipla, checkbox, upload).
6. Publica a vaga (status `publicada`).
7. A vaga já aparece na listagem pública (`/carreiras`).
8. Abre `/admin/carreiras/[id]/candidatos` para ver as candidaturas e responder.

---

## O que está mockado

- 6 vagas iniciais em `src/lib/mocks/jobs.ts` (com status variados: 4 publicadas, 1 pausada, 1 rascunho).
- 8 candidaturas iniciais em `src/lib/mocks/applications.ts`, distribuídas entre as vagas mockadas.
- Upload de currículo: o componente `FileUploadMock` aceita drag & drop e seleção, mas armazena somente o **nome** do arquivo. Nenhum byte é enviado.
- Latência simulada de 250–350ms em cada chamada de service para imitar uma API real.
- Download de currículo no drawer de candidato exibe um `alert()` informando que é simulado.

---

## Persistência local

Todas as escritas (criar/editar vaga, mudar status, criar candidatura) passam
pelo módulo `src/lib/db.ts`, que mantém um cache em memória + sincroniza com o
`localStorage` do browser.

Chaves usadas:

```
hub4pay_rh_jobs_v1
hub4pay_rh_applications_v1
```

Para resetar a base local, basta:

- Limpar o `localStorage` do navegador, **ou**
- No DevTools, executar: `localStorage.clear(); location.reload();`

Quando o `localStorage` está vazio (primeira visita), os mocks iniciais são
carregados automaticamente.

---

## Como o time de back-end pode integrar

A camada de **services** (`src/lib/services/`) é o único ponto que precisa
mudar para trocar mocks por chamadas HTTP reais. A interface dos métodos foi
desenhada para corresponder 1:1 a endpoints REST.

```
src/lib/
├── db.ts                       ← persistência local (substituir/remover)
├── services/
│   ├── jobsService.ts          ← getAll, getAllAdmin, getBySlug, getById,
│   │                              create, update, updateStatus, getApplications
│   └── applicationsService.ts  ← create, getByJob, updateStatus
```

Sugestão de fluxo de integração:

1. Substituir o conteúdo de `jobsService` e `applicationsService` por chamadas
   `fetch`/`axios` para os endpoints reais (ver `api-contract.md`).
2. Remover ou neutralizar `src/lib/db.ts` e `src/lib/storage.ts`.
3. Avaliar se faz sentido migrar os fetches para Server Components / Route
   Handlers do Next.js — a estrutura de pastas já permite.

---

## Endpoints esperados (resumo)

Detalhes em [`api-contract.md`](./api-contract.md).

```
GET    /jobs                              # vagas públicas (status=published)
GET    /jobs/:slug                        # detalhes públicos da vaga
GET    /admin/jobs                        # vagas no admin (todos status)
GET    /admin/jobs/:id                    # detalhes admin
POST   /admin/jobs                        # criar vaga
PUT    /admin/jobs/:id                    # atualizar vaga
PATCH  /admin/jobs/:id/status             # mudar status
POST   /jobs/:id/applications             # enviar candidatura
GET    /admin/jobs/:id/applications       # listar candidaturas
PATCH  /admin/applications/:id/status     # mudar status de candidato
```

---

## Estrutura de pastas

```
src/
├── app/
│   ├── (public)/
│   │   ├── layout.tsx              # header + footer público
│   │   └── carreiras/
│   │       ├── page.tsx            # /carreiras
│   │       └── [slug]/
│   │           ├── page.tsx        # /carreiras/[slug]
│   │           └── candidatar/page.tsx
│   ├── admin/
│   │   ├── layout.tsx              # sidebar admin
│   │   └── carreiras/
│   │       ├── page.tsx            # /admin/carreiras
│   │       ├── nova/page.tsx
│   │       └── [id]/
│   │           ├── editar/page.tsx
│   │           └── candidatos/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                    # redireciona para /carreiras
├── components/
│   ├── ui/                         # base: button, input, select, textarea,
│   │                                  badge, card, dialog, toast, etc.
│   ├── public/                     # CareersHero, JobCard, JobFilters,
│   │                                  JobDetailsHeader, JobDetailsContent,
│   │                                  ApplicationForm, DynamicCustomField,
│   │                                  SiteHeader, SiteFooter
│   └── admin/                      # AdminSidebar, AdminHeader,
│                                      JobsStatsCards, JobsTable, JobForm,
│                                      CustomFieldBuilder, CustomFieldEditor,
│                                      ApplicationsTable, CandidateDetailsDrawer
├── lib/
│   ├── cn.ts
│   ├── slug.ts
│   ├── labels.ts                   # labels traduzidos (PT-BR)
│   ├── storage.ts
│   ├── db.ts                       # camada de persistência simulada
│   ├── hooks/useDbSync.ts
│   ├── mocks/
│   │   ├── jobs.ts
│   │   └── applications.ts
│   └── services/
│       ├── jobsService.ts
│       └── applicationsService.ts
└── types/index.ts
```

---

## Pontos que ainda dependem do back-end

- Autenticação real do RH (atualmente o `/admin` é aberto).
- Persistência durável (banco) — hoje é `localStorage`.
- Upload e armazenamento real de currículos (S3/Cloudflare R2/etc.).
- Envio de e-mails para candidatos e RH ao criar candidatura.
- Antifraude / rate limit no formulário público.
- Política de Privacidade real linkada na LGPD (hoje `#`).
- Multi-tenant / multi-empresa (a UI está pronta, mas os tipos não carregam um `tenantId`).
- Permissões granulares (papéis, audit log, etc.).

---

## Design system

Aplicado conforme `hub4pay-design-system.md`:

- Cores: `--brand-primary #211FFF`, `--brand-accent #404EFF`, `--ink #0E1424`, `--surface-soft #F7F8FB`, `--line #EAEAF4`.
- Tipografia: **Inter** (corpo) + **Plus Jakarta Sans** (display) — substituto livre da Filson Pro Medium, mantendo o mesmo papel hierárquico.
- Border-radius: 8 / 12 / 16 / 24 / pill.
- Hero com chip de social-proof, headline com palavra realçada em azul accent, CTAs primário + ghost.
- Cards com radius 16 e divisores sutis em `#EAEAF4`.
- Estados focados, hover com translação leve, transições com `cubic-bezier(0.5, 0, 0.88, 0.77)`.

> A Filson Pro é proprietária. Plus Jakarta Sans é um substituto livre próximo no peso e proporção. Para usar a fonte oficial em produção, basta substituir `Plus_Jakarta_Sans` em `src/app/layout.tsx` pelo carregamento da Filson Pro hospedada/licenciada.
