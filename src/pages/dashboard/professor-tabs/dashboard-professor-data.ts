export type BaralhoData = {
  id: number;
  nome: string;
  descricao: string;
  quantidade_cards: number;
};

export type PastaData = {
  id: number;
  nome: string;
  descricao: string;
  baralhos: BaralhoData[];
};

export type AlunoData = {
  id: number;
  nome: string;
  email: string;
  status: "ativo" | "inativo";
  dias_desde_atividade: number;
};

export type Turma = {
  id: number;
  titulo: string;
  professor: string;
  codigo: string;
  alunos: AlunoData[];
  quantidade_alunos: number;
  quantidade_cards: number;
  estudos_hoje: number;
  pastas: PastaData[];
};

export const analyticsTurma = {
  turma_id: 1,
  turma: "6º Ano - Matemática",
  resumo: {
    total_revisoes: 0,
    taxa_acerto: 0,
    cards_dominados: 0,
    total_cards: 24,
    tempo_medio_minutos: 0,
  },
  alerta: {
    quantidade_alunos: 2,
    mensagem: "precisam de atenção na turma 6º Ano - Matemática.",
  },
  engajamento_semanal: {
    total_ultimos_7_dias: 0,
    dados: [
      { dia: "Seg", quantidade_cards: 0 },
      { dia: "Ter", quantidade_cards: 0 },
      { dia: "Qua", quantidade_cards: 0 },
      { dia: "Qui", quantidade_cards: 0 },
      { dia: "Sex", quantidade_cards: 0 },
      { dia: "Sáb", quantidade_cards: 0 },
      { dia: "Dom", quantidade_cards: 0 },
    ],
  },
  top_alunos: [
    { id: 1, nome: "Maria Santos", percentual: 95, posicao: 1 },
    { id: 2, nome: "Pedro Oliveira", percentual: 87, posicao: 2 },
    { id: 3, nome: "Ana Costa", percentual: 79, posicao: 3 },
  ],
  performance_baralhos: [
    { id: 1, nome: "Soma", posicao: 1, taxa_acerto: 0, total_revisoes: 0 },
    {
      id: 2,
      nome: "Subtração",
      posicao: 2,
      taxa_acerto: 0,
      total_revisoes: 0,
    },
  ],
  alunos_atencao: [
    {
      id: 1,
      nome: "João Silva",
      motivo: "Sem atividade há 3 dias",
      dias_sem_atividade: 3,
      taxa_acerto: null,
    },
    {
      id: 2,
      nome: "Lucas Ferreira",
      motivo: "43% de acertos",
      dias_sem_atividade: null,
      taxa_acerto: 43,
    },
  ],
  insights: [
    {
      id: 1,
      tipo: "sem_atividade",
      mensagem: "1 aluno(s) sem atividade há mais de 48 horas",
    },
    {
      id: 2,
      tipo: "taxa_acerto_baixa",
      mensagem: "1 aluno(s) com taxa de acerto abaixo de 50%",
    },
    {
      id: 3,
      tipo: "mais_estudado",
      mensagem: 'Soma" é o baralho mais estudado (0 revisões)',
    },
    {
      id: 4,
      tipo: "melhor_horario",
      mensagem: "O melhor horário para estudos é entre 19h-21h",
    },
  ],
};

export type AnalyticsDados = typeof analyticsTurma;

export const analyticsCompletoData = {
  filtros: {
    baralhos: ["Todos os baralhos", "Soma", "Subtração"],
    periodos: ["7 dias", "15 dias", "30 dias"],
  },
  resumo: {
    estudantes_ativos: 0,
    total_sessoes: 0,
    precisao_media: 0,
    baralhos_ativos: 0,
  },
  atividade_diaria: [
    { dia: "sáb.", quantidade: 0 },
    { dia: "dom.", quantidade: 0 },
    { dia: "seg.", quantidade: 0 },
    { dia: "ter.", quantidade: 0 },
    { dia: "qua.", quantidade: 0 },
    { dia: "qui.", quantidade: 0 },
    { dia: "sex.", quantidade: 0 },
  ],
  distribuicao_respostas: [
    { nome: "De novo", quantidade: 0, cor: "#ef4444" },
    { nome: "Difícil", quantidade: 0, cor: "#f97316" },
    { nome: "Bom", quantidade: 0, cor: "#22c55e" },
    { nome: "Fácil", quantidade: 0, cor: "#3b82f6" },
    { nome: "Enterrei", quantidade: 0, cor: "#64748b" },
  ],
  performance_baralhos: [] as Array<{ id: number; nome: string }>,
};

export type AnalyticsCompletoDados = typeof analyticsCompletoData;

export const dadosTurmas: Turma[] = [
  {
    id: 1,
    titulo: "9º Ano - Matemática",
    professor: "Prof. Silva",
    codigo: "MAT9A-2026",
    alunos: [
      {
        id: 1,
        nome: "Maria Santos",
        email: "maria@email.com",
        status: "inativo",
        dias_desde_atividade: 7,
      },
      {
        id: 2,
        nome: "Pedro Oliveira",
        email: "pedro@email.com",
        status: "ativo",
        dias_desde_atividade: 3,
      },
      {
        id: 3,
        nome: "Ana Costa",
        email: "ana@email.com",
        status: "ativo",
        dias_desde_atividade: 1,
      },
    ],
    quantidade_alunos: 3,
    quantidade_cards: 24,
    estudos_hoje: 0,
    pastas: [
      {
        id: 1,
        nome: "Revisão IFRN",
        descricao: "Revisão completa para o processo seletivo do IFRN",
        baralhos: [
          {
            id: 1,
            nome: "Trigonometria",
            descricao: "Funções trigonométricas: seno, cosseno e tangente",
            quantidade_cards: 6,
          },
          {
            id: 2,
            nome: "Matemática Financeira",
            descricao: "Porcentagem, juros simples e compostos",
            quantidade_cards: 3,
          },
        ],
      },
      {
        id: 2,
        nome: "Álgebra Avançada",
        descricao: "Equações, funções e sistemas lineares",
        baralhos: [
          {
            id: 3,
            nome: "Equações do 2º Grau",
            descricao:
              "Fórmula de Bhaskara e resolução de equações quadráticas",
            quantidade_cards: 5,
          },
          {
            id: 4,
            nome: "Funções Afins",
            descricao: "Funções do 1º grau: gráficos e aplicações",
            quantidade_cards: 4,
          },
        ],
      },
    ],
  },
];
