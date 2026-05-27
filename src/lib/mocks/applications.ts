import type { Application } from "@/types";

export const mockApplications: Application[] = [
  {
    id: "app_001",
    jobId: "job_001",
    fullName: "Mariana Souza Lima",
    email: "mariana.souza@example.com",
    phone: "(31) 99812-4421",
    linkedin: "https://linkedin.com/in/marianasouzalima",
    portfolio: "",
    message:
      "Tenho 4 anos de experiência em rotinas de RH em empresas de tecnologia e adoraria contribuir com o time da Hub4Pay.",
    resumeFileName: "mariana-souza-cv.pdf",
    customAnswers: [
      { fieldId: "field_001", label: "Qual sua pretensão salarial?", value: "R$ 5.200" },
      {
        fieldId: "field_002",
        label: "Você possui disponibilidade para trabalhar em modelo híbrido em BH?",
        value: "Sim",
      },
    ],
    status: "reviewing",
    createdAt: "2026-04-29T13:42:00.000Z",
    stageChangedAt: "2026-05-01T10:00:00.000Z",
    tags: [
      { id: "t_001", label: "Match cultural", color: "emerald" },
      { id: "t_002", label: "Senior", color: "violet" },
    ],
    notes: [
      {
        id: "n_001",
        content:
          "Currículo bem alinhado. Experiência em fintech anterior pesa a favor. Vamos chamar para uma conversa rápida com a Camila.",
        author: "Beatriz (RH)",
        createdAt: "2026-05-01T10:05:00.000Z",
      },
    ],
  },
  {
    id: "app_002",
    jobId: "job_001",
    fullName: "Rafael Mendes",
    email: "rafael.mendes@example.com",
    phone: "(31) 98777-1010",
    linkedin: "https://linkedin.com/in/rafaelmendesrh",
    message: "Procuro um novo desafio em uma fintech em crescimento.",
    resumeFileName: "rafael-mendes-cv.pdf",
    customAnswers: [
      { fieldId: "field_001", label: "Qual sua pretensão salarial?", value: "R$ 4.800" },
      {
        fieldId: "field_002",
        label: "Você possui disponibilidade para trabalhar em modelo híbrido em BH?",
        value: "Sim",
      },
    ],
    status: "leadership_approval",
    createdAt: "2026-04-30T18:05:00.000Z",
    stageChangedAt: "2026-05-11T16:30:00.000Z",
    tags: [{ id: "t_010", label: "Recontatar", color: "amber" }],
    notes: [
      {
        id: "n_010",
        content: "Agendada entrevista técnica com a líder de RH para 12/05.",
        author: "Beatriz (RH)",
        createdAt: "2026-05-04T16:32:00.000Z",
      },
    ],
    callSummary:
      "Conversa com o Rafael (11/05). Tem experiência sólida em rotinas administrativas e folha. Vem de uma fintech de menor porte, mas mostrou ambição de crescer. Pretensão dentro do range (R$ 4.8k). Aguardando avaliação da gestão antes da oferta.",
  },
  {
    id: "app_003",
    jobId: "job_001",
    fullName: "Beatriz Carvalho",
    email: "bia.carvalho@example.com",
    phone: "(31) 99623-7788",
    message: "",
    resumeFileName: "beatriz-carvalho-cv.pdf",
    customAnswers: [
      { fieldId: "field_001", label: "Qual sua pretensão salarial?", value: "R$ 4.500" },
      {
        fieldId: "field_002",
        label: "Você possui disponibilidade para trabalhar em modelo híbrido em BH?",
        value: "A combinar",
      },
    ],
    status: "new",
    createdAt: "2026-05-03T09:15:00.000Z",
    stageChangedAt: "2026-05-03T09:15:00.000Z",
    tags: [],
    notes: [],
  },
  {
    id: "app_004",
    jobId: "job_002",
    fullName: "Caio Albuquerque",
    email: "caio.albuquerque@example.com",
    phone: "(11) 98215-3344",
    linkedin: "https://linkedin.com/in/caioalbu",
    portfolio: "https://github.com/caioalbu",
    message:
      "Trabalho com Node.js há 7 anos, recentemente liderei a refatoração de um sistema de splits em uma fintech.",
    resumeFileName: "caio-albuquerque-cv.pdf",
    customAnswers: [
      {
        fieldId: "field_010",
        label: "Link para o GitHub principal",
        value: "https://github.com/caioalbu",
      },
      {
        fieldId: "field_011",
        label: "Quais linguagens você usou em produção nos últimos 2 anos?",
        value: ["Node.js", "TypeScript", "Go"],
      },
      {
        fieldId: "field_012",
        label: "Disponibilidade para começar (em dias)",
        value: "30",
      },
    ],
    status: "leadership_approval",
    createdAt: "2026-04-28T11:00:00.000Z",
    stageChangedAt: "2026-05-09T14:00:00.000Z",
    tags: [
      { id: "t_020", label: "Top performer", color: "violet" },
      { id: "t_021", label: "Tech lead", color: "blue" },
    ],
    notes: [
      {
        id: "n_020",
        content:
          "Passou bem na primeira conversa técnica. Próximo passo: pareamento de 1h com o Léo no problema de splits.",
        author: "Léo (Eng)",
        createdAt: "2026-05-02T14:10:00.000Z",
      },
      {
        id: "n_021",
        content: "Disse que pode começar em até 30 dias. Pretensão R$ 17k PJ.",
        author: "Beatriz (RH)",
        createdAt: "2026-04-29T11:25:00.000Z",
      },
    ],
    callSummary:
      "Call de 45 min com o Caio (08/05).\n\nPontos fortes: liderou refatoração de sistema de splits em fintech anterior (reduziu p99 de 1.2s para 240ms), comunicação clara, demonstrou domínio de arquitetura orientada a eventos.\n\nAlinhamento: disponibilidade em 30 dias, pretensão R$ 17k PJ — dentro do range. Topa o modelo híbrido em SP.\n\nRiscos: nunca trabalhou com nosso stack de antifraude — mas demonstrou apetite para aprender.\n\nRecomendação do RH: aprovar para shortlist da diretoria.",
  },
  {
    id: "app_005",
    jobId: "job_002",
    fullName: "Júlia Tavares",
    email: "julia.tavares@example.com",
    phone: "(21) 97766-2255",
    linkedin: "https://linkedin.com/in/juliatavares",
    portfolio: "https://github.com/juliatavares",
    message: "Foco em sistemas de pagamento e arquitetura orientada a eventos.",
    resumeFileName: "julia-tavares-cv.pdf",
    customAnswers: [
      {
        fieldId: "field_010",
        label: "Link para o GitHub principal",
        value: "https://github.com/juliatavares",
      },
      {
        fieldId: "field_011",
        label: "Quais linguagens você usou em produção nos últimos 2 anos?",
        value: ["Node.js", "TypeScript"],
      },
      {
        fieldId: "field_012",
        label: "Disponibilidade para começar (em dias)",
        value: "45",
      },
    ],
    status: "approved",
    createdAt: "2026-04-22T15:33:00.000Z",
    stageChangedAt: "2026-05-06T18:00:00.000Z",
    tags: [{ id: "t_030", label: "Oferta enviada", color: "emerald" }],
    notes: [
      {
        id: "n_030",
        content:
          "Aprovada após pareamento. Oferta enviada hoje, prazo de resposta até 2026-05-12.",
        author: "Beatriz (RH)",
        createdAt: "2026-05-06T18:05:00.000Z",
      },
    ],
  },
  {
    id: "app_006",
    jobId: "job_002",
    fullName: "Felipe Nogueira",
    email: "felipe.nogueira@example.com",
    phone: "(11) 96655-4321",
    linkedin: "https://linkedin.com/in/felipenog",
    portfolio: "https://github.com/felipenog",
    message: "",
    resumeFileName: "felipe-nogueira-cv.pdf",
    customAnswers: [
      {
        fieldId: "field_010",
        label: "Link para o GitHub principal",
        value: "https://github.com/felipenog",
      },
      {
        fieldId: "field_011",
        label: "Quais linguagens você usou em produção nos últimos 2 anos?",
        value: ["Java", "Python"],
      },
      {
        fieldId: "field_012",
        label: "Disponibilidade para começar (em dias)",
        value: "60",
      },
    ],
    status: "rejected",
    createdAt: "2026-04-18T08:20:00.000Z",
    stageChangedAt: "2026-04-26T17:00:00.000Z",
    tags: [{ id: "t_040", label: "Recontatar em 6m", color: "slate" }],
    notes: [
      {
        id: "n_040",
        content:
          "Stack distante (Java/Python). Bom perfil sênior — vamos manter contato para vagas futuras.",
        author: "Léo (Eng)",
        createdAt: "2026-04-26T17:05:00.000Z",
      },
    ],
  },
  {
    id: "app_007",
    jobId: "job_003",
    fullName: "Helena Prado",
    email: "helena.prado@example.com",
    phone: "(11) 99550-1245",
    linkedin: "https://linkedin.com/in/helenaprado",
    portfolio: "https://helena.design",
    message:
      "Tenho 5 anos como Product Designer e atualmente lidero o design system de uma fintech.",
    resumeFileName: "helena-prado-cv.pdf",
    customAnswers: [
      {
        fieldId: "field_020",
        label: "Link do portfólio",
        value: "https://helena.design",
      },
      {
        fieldId: "field_021",
        label: "Conte um case que você se orgulha (até 1.000 caracteres)",
        value:
          "Conduzi a redesign do onboarding de B2B de uma plataforma SaaS, reduzindo em 38% o tempo até o primeiro pagamento aprovado.",
      },
    ],
    status: "new",
    createdAt: "2026-05-05T12:10:00.000Z",
    stageChangedAt: "2026-05-05T12:10:00.000Z",
    tags: [{ id: "t_050", label: "Indicação", color: "blue" }],
    notes: [],
  },
  {
    id: "app_008",
    jobId: "job_005",
    fullName: "Lucas Andrade",
    email: "lucas.andrade@example.com",
    phone: "(31) 98212-3344",
    linkedin: "https://linkedin.com/in/lucasandrade",
    message: "Estou no 6º semestre de Publicidade e Propaganda na PUC Minas.",
    resumeFileName: "lucas-andrade-cv.pdf",
    customAnswers: [
      {
        fieldId: "field_030",
        label: "Período/semestre atual da faculdade",
        value: "6º semestre",
      },
      {
        fieldId: "field_031",
        label: "Previsão de formatura",
        value: "2027-12-15",
      },
    ],
    status: "reviewing",
    createdAt: "2026-05-02T10:45:00.000Z",
    stageChangedAt: "2026-05-04T11:30:00.000Z",
    tags: [],
    notes: [],
  },
];
