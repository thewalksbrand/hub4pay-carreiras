Abaixo está um prompt pronto para colar no Claude Code. Ele já considera que existe um arquivo chamado hub4pay-design-system.md no projeto e que a entrega deve ser somente front-end funcional para demo em call, com dados mockados e arquitetura preparada para futura integração com back-end.

⸻

# CONTEXTO DO PROJETO
Você é um engenheiro front-end sênior trabalhando em uma aplicação para a Hub4Pay.
Precisamos construir apenas o FRONT-END funcional de um módulo de carreiras/RH, com dados mockados, para demonstrar em uma call para o time de desenvolvimento como o produto funcionaria.
O objetivo NÃO é implementar back-end real agora.
O objetivo é criar uma experiência navegável, visualmente polida, responsiva e funcional no front-end, simulando:
1. Página pública de carreiras.
2. Página pública de detalhes da vaga.
3. Formulário público de candidatura.
4. Área administrativa de RH para criar, editar, publicar e pausar vagas.
5. Builder de campos personalizados para o formulário da vaga.
6. Visualização de candidatos recebidos por vaga, usando dados mockados.
Existe um arquivo no repositório chamado:
`hub4pay-design-system.md`
Esse arquivo contém o design system oficial que deve ser seguido. Antes de criar qualquer interface, leia esse arquivo e aplique suas diretrizes visuais em toda a aplicação.
---
# OBJETIVO PRINCIPAL
Criar uma aplicação front-end funcional o suficiente para uma apresentação comercial/técnica, onde seja possível demonstrar o fluxo completo:
## Fluxo público
1. Usuário acessa a página de carreiras.
2. Visualiza as vagas abertas.
3. Clica em uma vaga.
4. Lê a descrição, requisitos, responsabilidades e benefícios.
5. Clica em "Candidatar-se".
6. Preenche o formulário.
7. Responde campos personalizados configurados pelo RH.
8. Anexa currículo de forma simulada.
9. Envia candidatura.
10. Visualiza mensagem de sucesso.
## Fluxo administrativo
1. RH acessa o painel administrativo.
2. Visualiza lista de vagas.
3. Cria uma nova vaga.
4. Define informações da vaga.
5. Adiciona campos personalizados ao formulário da vaga.
6. Publica a vaga.
7. Visualiza candidaturas mockadas.
8. Altera status da vaga entre rascunho, publicada, pausada e encerrada.
---
# REGRAS IMPORTANTES
- Construir somente front-end.
- Não implementar autenticação real.
- Não implementar banco de dados real.
- Não implementar API real.
- Usar dados mockados locais.
- Criar uma arquitetura preparada para futura integração com API.
- Criar services simulados para representar chamadas futuras ao back-end.
- Manter o código limpo, modular e fácil de entregar para outro time.
- Seguir rigorosamente o arquivo `hub4pay-design-system.md`.
- A aplicação precisa estar bonita o suficiente para ser apresentada em call.
- A aplicação precisa funcionar localmente sem depender de serviços externos.
- Evite placeholders genéricos demais. Use textos realistas.
- Crie estados vazios, loading states simulados e mensagens de sucesso/erro.
- Use TypeScript.
- Priorize componentização.
---
# STACK ESPERADA
Use a stack atual do projeto se ela já existir.
Caso o projeto esteja vazio, configure com:
- Next.js
- React
- TypeScript
- TailwindCSS
- shadcn/ui, se já estiver disponível ou se fizer sentido instalar
- React Hook Form
- Zod
- Lucide React para ícones
Não use bibliotecas desnecessárias.
---
# ESTRUTURA DE ROTAS
Crie as seguintes rotas:
## Rotas públicas
### `/carreiras`
Página pública com listagem de vagas.
Deve conter:
- hero institucional;
- texto breve sobre trabalhar na empresa;
- cards de vagas abertas;
- filtros simples por área, modalidade e localização;
- estado vazio caso nenhuma vaga seja encontrada;
- CTA para ver detalhes da vaga.
---
### `/carreiras/[slug]`
Página pública de detalhes da vaga.
Deve conter:
- título da vaga;
- departamento;
- localização;
- modelo de trabalho;
- tipo de contrato;
- status da vaga;
- descrição;
- responsabilidades;
- requisitos;
- diferenciais, se houver;
- benefícios;
- CTA principal "Candidatar-se";
- seção lateral/resumo da vaga em desktop;
- layout responsivo para mobile.
---
### `/carreiras/[slug]/candidatar`
Página pública de candidatura.
Deve conter formulário com campos padrão:
- nome completo;
- e-mail;
- telefone/WhatsApp;
- LinkedIn;
- portfólio/site, opcional;
- pretensão salarial, se configurado como campo customizado;
- upload de currículo simulado;
- mensagem/apresentação;
- checkbox de aceite LGPD;
- campos personalizados vindos da configuração da vaga;
- botão de envio;
- validação dos campos;
- tela ou toast de sucesso após envio.
O upload de currículo deve ser apenas visual/simulado, sem upload real.
---
## Rotas administrativas
### `/admin/carreiras`
Dashboard administrativo de vagas.
Deve conter:
- cards com indicadores:
  - vagas publicadas;
  - vagas em rascunho;
  - candidaturas recebidas;
  - vagas pausadas;
- tabela/lista de vagas;
- busca por título;
- filtro por status;
- botão "Nova vaga";
- ações por vaga:
  - visualizar;
  - editar;
  - pausar/publicar;
  - ver candidatos.
---
### `/admin/carreiras/nova`
Tela para criação de nova vaga.
Deve conter um formulário completo para configurar a vaga.
Campos principais:
- título da vaga;
- slug público, gerado automaticamente a partir do título, mas editável;
- departamento;
- localização;
- modelo de trabalho:
  - remoto;
  - híbrido;
  - presencial;
- tipo de contrato:
  - CLT;
  - PJ;
  - estágio;
  - temporário;
  - freelancer;
- faixa salarial, opcional;
- descrição;
- responsabilidades;
- requisitos;
- diferenciais;
- benefícios;
- status:
  - rascunho;
  - publicada;
  - pausada;
  - encerrada.
Também deve conter a seção de campos personalizados.
---
### `/admin/carreiras/[id]/editar`
Tela de edição de vaga.
Deve reaproveitar o mesmo formulário da criação.
Precisa carregar dados mockados da vaga selecionada.
---
### `/admin/carreiras/[id]/candidatos`
Tela de candidatos da vaga.
Deve conter:
- nome da vaga;
- resumo de candidaturas;
- tabela/lista de candidatos;
- nome;
- e-mail;
- telefone;
- data de candidatura;
- status do candidato;
- botão para visualizar detalhes;
- link simulado para currículo;
- respostas dos campos personalizados;
- filtros por status.
Status de candidato:
- novo;
- em análise;
- entrevista;
- aprovado;
- reprovado.
---
# BUILDER DE CAMPOS PERSONALIZADOS
Essa é uma das partes mais importantes do projeto.
Na criação/edição de vaga, o RH precisa conseguir adicionar campos personalizados ao formulário de candidatura.
Crie um componente chamado algo como:
`CustomFieldBuilder`
Ele deve permitir:
1. Adicionar novo campo.
2. Editar campo existente.
3. Remover campo.
4. Reordenar campos, se possível de forma simples.
5. Marcar campo como obrigatório.
6. Definir placeholder.
7. Definir opções para campos de seleção.
Tipos de campo suportados no MVP:
- texto curto;
- texto longo;
- e-mail;
- telefone;
- número;
- data;
- URL;
- seleção única;
- múltipla escolha;
- checkbox;
- upload de arquivo simulado.
Cada campo personalizado deve ter esta estrutura:
```ts
type CustomField = {
  id: string;
  label: string;
  type:
    | "short_text"
    | "long_text"
    | "email"
    | "phone"
    | "number"
    | "date"
    | "url"
    | "select"
    | "multi_select"
    | "checkbox"
    | "file";
  required: boolean;
  placeholder?: string;
  options?: string[];
  order: number;
};

Os campos personalizados criados no admin devem aparecer dinamicamente no formulário público de candidatura da vaga.

Como não há back-end, isso pode ser feito usando estado local, mock store, localStorage ou uma camada simulada de persistência.

Priorize uma solução simples, estável e demonstrável.

⸻

DADOS MOCKADOS

Crie mocks realistas.

Exemplo de vaga

{
  id: "job_001",
  title: "Analista de Recursos Humanos",
  slug: "analista-de-recursos-humanos",
  department: "Recursos Humanos",
  location: "Belo Horizonte, MG",
  workModel: "hibrido",
  contractType: "CLT",
  salaryRange: "A combinar",
  status: "published",
  description: "Estamos buscando uma pessoa analítica, organizada e comunicativa para apoiar a estruturação dos processos de RH.",
  responsibilities: [
    "Apoiar processos de recrutamento e seleção",
    "Conduzir etapas iniciais de triagem",
    "Acompanhar onboarding de novos colaboradores",
    "Organizar informações e indicadores da área"
  ],
  requirements: [
    "Experiência prévia com rotinas de RH",
    "Boa comunicação escrita e verbal",
    "Organização e atenção aos detalhes",
    "Conhecimento básico em ferramentas digitais"
  ],
  niceToHave: [
    "Experiência com empresas de tecnologia",
    "Conhecimento em People Analytics"
  ],
  benefits: [
    "Vale alimentação",
    "Plano de saúde",
    "Day off de aniversário",
    "Modelo híbrido"
  ],
  customFields: [
    {
      id: "field_001",
      label: "Qual sua pretensão salarial?",
      type: "short_text",
      required: true,
      placeholder: "Ex: R$ 4.500",
      order: 1
    },
    {
      id: "field_002",
      label: "Você possui disponibilidade para trabalhar em modelo híbrido?",
      type: "select",
      required: true,
      options: ["Sim", "Não", "A combinar"],
      order: 2
    }
  ]
}

Crie pelo menos 5 vagas mockadas, com status diferentes.

⸻

TIPOS TYPESCRIPT

Crie tipos claros para:

* Job
* CustomField
* Application
* Candidate
* JobStatus
* ContractType
* WorkModel
* CandidateStatus

Exemplo:

type JobStatus = "draft" | "published" | "paused" | "closed";
type WorkModel = "remote" | "hybrid" | "onsite";
type ContractType = "CLT" | "PJ" | "internship" | "temporary" | "freelancer";
type CandidateStatus = "new" | "reviewing" | "interview" | "approved" | "rejected";

⸻

SERVICES SIMULADOS

Crie uma camada de services para facilitar futura integração.

Exemplo:

jobsService.getAll()
jobsService.getBySlug(slug)
jobsService.getById(id)
jobsService.create(payload)
jobsService.update(id, payload)
jobsService.updateStatus(id, status)
jobsService.getApplications(jobId)
applicationsService.create(jobId, payload)
applicationsService.getByJob(jobId)

Mesmo que os dados sejam mockados, a interface deve parecer uma API real.

Isso é importante para o time da Hub4Pay conseguir trocar depois por chamadas HTTP reais.

⸻

COMPONENTES SUGERIDOS

Crie componentes reutilizáveis.

Componentes públicos

* CareersHero
* JobCard
* JobFilters
* JobDetailsHeader
* JobDetailsContent
* ApplicationForm
* DynamicCustomField
* SuccessState

Componentes administrativos

* AdminLayout
* AdminSidebar
* AdminHeader
* JobsStatsCards
* JobsTable
* JobForm
* CustomFieldBuilder
* CustomFieldEditor
* ApplicationsTable
* CandidateDetailsDrawer
* StatusBadge
* EmptyState

Componentes base

* PageContainer
* SectionHeader
* ConfirmDialog
* FormSection
* FileUploadMock
* LoadingState

⸻

EXPERIÊNCIA VISUAL

Siga o design system do arquivo hub4pay-design-system.md.

A interface precisa parecer produto real, não protótipo genérico.

Prioridades visuais:

* visual limpo;
* aparência SaaS B2B premium;
* boa hierarquia visual;
* cards bem espaçados;
* tabelas legíveis;
* botões claros;
* estados bem desenhados;
* boa responsividade;
* experiência consistente entre área pública e admin;
* evitar poluição visual.

Use textos em português brasileiro.

⸻

FUNCIONALIDADES DE DEMONSTRAÇÃO

Para a call, a aplicação precisa permitir demonstrar:

Demonstração 1 — candidato

1. Entrar em /carreiras.
2. Escolher uma vaga.
3. Ver detalhes.
4. Clicar em candidatar-se.
5. Preencher formulário.
6. Ver campos personalizados.
7. Simular anexo de currículo.
8. Enviar candidatura.
9. Ver mensagem de sucesso.

Demonstração 2 — RH

1. Entrar em /admin/carreiras.
2. Ver dashboard de vagas.
3. Criar nova vaga.
4. Adicionar campos personalizados.
5. Salvar vaga.
6. Ver a vaga aparecer na listagem.
7. Abrir candidatos de uma vaga.
8. Ver respostas de candidatos mockados.

⸻

PERSISTÊNCIA SIMULADA

Implemente persistência local suficiente para a demo.

Pode usar:

* localStorage;
* Zustand persist;
* Context API com localStorage;
* ou uma abordagem simples equivalente.

O importante é:

* se o RH criar uma vaga, ela deve aparecer na listagem admin;
* se a vaga estiver publicada, ela deve aparecer na listagem pública;
* se o usuário enviar candidatura, ela deve aparecer na área de candidatos da respectiva vaga, se possível.

Caso isso fique complexo, priorize pelo menos a criação da vaga funcionando no front-end.

⸻

VALIDAÇÕES

Use validações básicas nos formulários.

Formulário de candidatura

Obrigatórios:

* nome;
* e-mail válido;
* telefone;
* currículo simulado;
* aceite LGPD;
* campos personalizados marcados como obrigatórios.

Formulário de vaga

Obrigatórios:

* título;
* departamento;
* localização;
* modelo de trabalho;
* tipo de contrato;
* descrição;
* requisitos;
* status.

⸻

LGPD

Inclua no formulário público um bloco de consentimento LGPD.

Texto sugerido:

“Declaro que li e aceito a Política de Privacidade e autorizo o uso dos meus dados pessoais para participação neste processo seletivo.”

Como é apenas front-end, o link da política pode ser simulado com #.

⸻

DOCUMENTAÇÃO

Crie ou atualize um arquivo:

README.md

Inclua:

1. Como rodar o projeto.
2. Rotas disponíveis.
3. Explicação do escopo.
4. O que está mockado.
5. Como funciona a persistência local.
6. Como o time de back-end pode integrar depois.
7. Lista de endpoints esperados futuramente.

Crie também um arquivo:

api-contract.md

Com o contrato sugerido para o back-end.

Inclua endpoints:

GET /jobs
GET /jobs/:slug
GET /admin/jobs
GET /admin/jobs/:id
POST /admin/jobs
PUT /admin/jobs/:id
PATCH /admin/jobs/:id/status
POST /jobs/:id/applications
GET /admin/jobs/:id/applications
PATCH /admin/applications/:id/status

Inclua exemplos de payload para:

* criação de vaga;
* atualização de vaga;
* envio de candidatura;
* resposta com campos personalizados;
* listagem de candidatos.

⸻

CRITÉRIOS DE ACEITE

A tarefa estará concluída quando:

* A aplicação rodar localmente sem erros.
* O design system hub4pay-design-system.md for aplicado.
* A página /carreiras funcionar.
* A página /carreiras/[slug] funcionar.
* A página /carreiras/[slug]/candidatar funcionar.
* O formulário de candidatura tiver campos dinâmicos.
* A área /admin/carreiras funcionar.
* A área /admin/carreiras/nova funcionar.
* O RH conseguir adicionar campos personalizados.
* A criação de vaga funcionar com persistência simulada.
* As vagas publicadas aparecerem na área pública.
* As vagas em rascunho/pausadas/encerradas não aparecerem como abertas na área pública.
* A tela de candidatos existir e apresentar dados mockados.
* O README explicar claramente o projeto.
* O api-contract.md documentar a futura integração.

⸻

ORDEM DE EXECUÇÃO

Trabalhe nesta ordem:

1. Leia o arquivo hub4pay-design-system.md.
2. Analise a estrutura atual do projeto.
3. Configure dependências necessárias, se ainda não existirem.
4. Crie os tipos TypeScript.
5. Crie os mocks.
6. Crie os services simulados.
7. Crie layout público.
8. Crie páginas públicas.
9. Crie layout admin.
10. Crie dashboard admin.
11. Crie formulário de vaga.
12. Crie builder de campos personalizados.
13. Conecte criação/edição de vaga à persistência local.
14. Crie formulário público dinâmico de candidatura.
15. Crie tela de candidatos.
16. Ajuste responsividade.
17. Revise consistência visual com o design system.
18. Crie README.
19. Crie api-contract.md.
20. Rode build/lint e corrija erros.

⸻

INSTRUÇÃO FINAL

Implemente tudo de forma pragmática, bonita e demonstrável.

Priorize a experiência visual e o fluxo funcional para apresentação.

Não complique a arquitetura além do necessário, mas deixe o código organizado para que o time de back-end consiga entender claramente onde plugar APIs reais depois.

Ao finalizar, informe:

1. O que foi criado.
2. Quais rotas estão disponíveis.
3. Como rodar.
4. Onde estão os mocks.
5. Onde está o contrato de API.
6. Quais pontos ainda dependem do back-end.

