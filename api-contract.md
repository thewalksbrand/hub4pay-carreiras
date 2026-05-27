# Hub4Pay RH — Contrato de API (sugerido)

Este documento é o contrato proposto entre o front-end de carreiras e o
back-end. A camada de services em `src/lib/services/` foi escrita para mapear
1:1 nesses endpoints — basta substituir as chamadas mockadas por `fetch`.

> Convenções
>
> - Base URL: `https://api.hub4pay.io` (a ajustar)
> - Autenticação admin: header `Authorization: Bearer <jwt>`
> - Content-Type padrão: `application/json` (exceto upload de currículo)
> - Timestamps em **ISO 8601 UTC**
> - Erros padronizados: `{ "error": { "code": "...", "message": "..." } }`

---

## 1. Tipos compartilhados

```ts
type JobStatus    = "draft" | "published" | "paused" | "closed";
type WorkModel    = "remote" | "hybrid" | "onsite";
type ContractType = "CLT" | "PJ" | "internship" | "temporary" | "freelancer";
type CandidateStatus = "new" | "reviewing" | "interview" | "approved" | "rejected";

type CustomFieldType =
  | "short_text" | "long_text" | "email" | "phone"
  | "number" | "date" | "url"
  | "select" | "multi_select" | "checkbox" | "file";

interface CustomField {
  id: string;
  label: string;
  type: CustomFieldType;
  required: boolean;
  placeholder?: string;
  options?: string[]; // obrigatório para select / multi_select
  order: number;
}

interface Job {
  id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  workModel: WorkModel;
  contractType: ContractType;
  salaryRange?: string;
  status: JobStatus;
  description: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave?: string[];
  benefits: string[];
  customFields: CustomField[];
  createdAt: string;
  updatedAt: string;
}

interface ApplicationCustomAnswer {
  fieldId: string;
  label: string;
  value: string | string[] | boolean;
}

interface Application {
  id: string;
  jobId: string;
  fullName: string;
  email: string;
  phone: string;
  linkedin?: string;
  portfolio?: string;
  message?: string;
  resumeFileName?: string;
  resumeUrl?: string;          // gerado pelo back-end após upload
  customAnswers: ApplicationCustomAnswer[];
  status: CandidateStatus;
  createdAt: string;
}
```

---

## 2. Endpoints — área pública

### 2.1 `GET /jobs`

Lista de vagas com `status = published`, ordenadas pela `updatedAt` desc.

**Query (opcionais)**: `?department=&workModel=&location=&q=`

**Resposta 200**
```json
{
  "data": [
    {
      "id": "job_001",
      "title": "Analista de Recursos Humanos",
      "slug": "analista-de-recursos-humanos",
      "department": "Recursos Humanos",
      "location": "Belo Horizonte, MG",
      "workModel": "hybrid",
      "contractType": "CLT",
      "salaryRange": "A combinar",
      "status": "published",
      "description": "Estamos buscando...",
      "responsibilities": ["..."],
      "requirements": ["..."],
      "niceToHave": ["..."],
      "benefits": ["..."],
      "customFields": [],
      "createdAt": "2026-04-15T10:00:00Z",
      "updatedAt": "2026-04-15T10:00:00Z"
    }
  ]
}
```

### 2.2 `GET /jobs/:slug`

Detalhes públicos. Retorna 404 se a vaga não estiver `published`.

**Resposta 200** — mesmo formato do item de `GET /jobs`.

### 2.3 `POST /jobs/:id/applications`

Envio de candidatura. O front envia primeiro a multipart-upload do CV, recebe a `resumeUrl`, e então faz o `POST` JSON com os dados.

**Payload**
```json
{
  "fullName": "Maria Silva",
  "email": "maria@example.com",
  "phone": "(11) 98888-1234",
  "linkedin": "https://linkedin.com/in/maria",
  "portfolio": null,
  "message": "Olá, tenho 5 anos...",
  "resumeUrl": "https://files.hub4pay.io/cvs/abc123.pdf",
  "consent": true,
  "customAnswers": [
    { "fieldId": "field_001", "label": "Pretensão salarial?", "value": "R$ 5.200" },
    { "fieldId": "field_002", "label": "Disponibilidade híbrida?", "value": "Sim" }
  ]
}
```

**Resposta 201**
```json
{
  "data": {
    "id": "app_01HZ8...",
    "jobId": "job_001",
    "status": "new",
    "createdAt": "2026-05-08T12:34:56Z"
  }
}
```

**Erros possíveis**
- `400 INVALID_PAYLOAD` — campos obrigatórios faltando ou customField required vazio.
- `404 JOB_NOT_FOUND` — vaga não existe.
- `409 JOB_NOT_OPEN` — vaga não está com status `published`.
- `429 TOO_MANY_REQUESTS` — rate limit (sugerido por IP/email).

### 2.4 `POST /uploads/resume` *(sugerido)*

Upload de currículo via multipart. Retorna URL e nome.

**Resposta 201**
```json
{ "data": { "url": "https://files.hub4pay.io/cvs/abc123.pdf", "fileName": "maria-silva.pdf" } }
```

---

## 3. Endpoints — área administrativa

> Todos exigem autenticação. A UI atual não autentica; o back-end deve aplicar
> JWT/sessão com o papel adequado.

### 3.1 `GET /admin/jobs`

Lista todas as vagas (todos os status), ordenadas por `updatedAt` desc.

**Query opcional**: `?status=draft&q=engenheiro`

**Resposta 200** — `{ "data": Job[] }`.

### 3.2 `GET /admin/jobs/:id` — detalhe completo, incluindo `customFields`.

### 3.3 `POST /admin/jobs`

**Payload** (sem `id`, `createdAt`, `updatedAt`):
```json
{
  "title": "Engenheiro(a) de Software Backend Sênior",
  "slug": "engenheiro-de-software-backend-senior",
  "department": "Engenharia",
  "location": "Remoto, Brasil",
  "workModel": "remote",
  "contractType": "PJ",
  "salaryRange": "R$ 14.000 — R$ 18.000",
  "status": "draft",
  "description": "...",
  "responsibilities": ["Projetar e evoluir APIs..."],
  "requirements": ["5+ anos com Node.js..."],
  "niceToHave": ["Experiência com Pix..."],
  "benefits": ["Trabalho remoto", "Plano de saúde"],
  "customFields": [
    {
      "id": "field_010",
      "label": "Link para o GitHub principal",
      "type": "url",
      "required": true,
      "placeholder": "https://github.com/seu-usuario",
      "order": 1
    }
  ]
}
```

**Resposta 201** — `{ "data": Job }`.

**Erros**
- `409 SLUG_ALREADY_EXISTS` — slug duplicado (front pode sugerir append numérico, como faz hoje).

### 3.4 `PUT /admin/jobs/:id`

Atualização completa. Mesmo payload de criação.

**Resposta 200** — `{ "data": Job }`.

### 3.5 `PATCH /admin/jobs/:id/status`

Atalho usado pelo botão "pausar/publicar" da tabela.

**Payload**
```json
{ "status": "paused" }
```
**Resposta 200** — `{ "data": Job }`.

### 3.6 `GET /admin/jobs/:id/applications`

Lista as candidaturas da vaga.

**Query opcional**: `?status=interview&q=mariana`

**Resposta 200**
```json
{
  "data": [
    {
      "id": "app_001",
      "jobId": "job_001",
      "fullName": "Mariana Souza Lima",
      "email": "mariana.souza@example.com",
      "phone": "(31) 99812-4421",
      "linkedin": "https://linkedin.com/in/marianasouzalima",
      "message": "Tenho 4 anos de experiência...",
      "resumeFileName": "mariana-souza-cv.pdf",
      "resumeUrl": "https://files.hub4pay.io/cvs/abc.pdf",
      "customAnswers": [
        { "fieldId": "field_001", "label": "Pretensão salarial?", "value": "R$ 5.200" }
      ],
      "status": "reviewing",
      "createdAt": "2026-04-29T13:42:00Z"
    }
  ]
}
```

### 3.7 `PATCH /admin/applications/:id/status`

**Payload**
```json
{ "status": "interview" }
```
**Resposta 200** — `{ "data": Application }`.

---

## 4. Considerações para a integração

- **Slug**: o front gera o slug a partir do título e permite edição. O back deve validar unicidade e devolver `409` se conflitar.
- **Custom fields obrigatórios**: o front bloqueia o envio se um `required` estiver vazio. O back deve validar de novo (defesa em profundidade).
- **Status `closed` / `paused`**: vagas com esses status **não devem** aparecer em `GET /jobs` nem aceitar `POST /jobs/:id/applications`.
- **LGPD**: armazenar o `consent: true` junto com a candidatura, com `consentTimestamp` e `consentIp` (não enviados pelo front, devem ser inferidos).
- **Auditoria**: todas as mutações em `/admin/*` devem registrar `userId` + `timestamp` para audit log.
- **Paginação**: para `GET /admin/jobs` e `GET /admin/jobs/:id/applications`, sugerir padrão cursor/offset quando passar de ~100 itens. O front atual carrega tudo, mas pode ser adaptado.
- **Rate limit**: `POST /jobs/:id/applications` é endpoint público — sugerir limite por IP+email.

---

## 5. Checklist mínimo para o MVP do back-end

- [ ] CRUD de `Job` com slug único e validação de status.
- [ ] CRUD de `CustomField` aninhado em `Job` (na prática, parte do mesmo recurso).
- [ ] Endpoint público `GET /jobs` filtrando por status.
- [ ] Endpoint público `GET /jobs/:slug` com 404 quando não publicada.
- [ ] Endpoint público `POST /jobs/:id/applications` com validação dos `customAnswers` em relação aos `customFields` da vaga.
- [ ] Upload de currículo + persistência (S3/R2).
- [ ] Auth JWT + middleware admin para `/admin/*`.
- [ ] Webhook/email ao receber candidatura (RH e candidato).
