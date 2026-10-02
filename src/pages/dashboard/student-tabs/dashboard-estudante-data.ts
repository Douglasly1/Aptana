export type CardData = {
  id: number;
  frente: string;
  verso: string;
};

export type BaralhoData = {
  id: number;
  nome: string;
  cards: CardData[];
};

export type PastaData = {
  id: number;
  nome: string;
  descricao: string;
  revisoes_pendentes: number;
  baralhos: BaralhoData[];
};

export type Turma = {
  id: number;
  titulo: string;
  professor: string;
  revisoes_pendentes: number;
  pastas: PastaData[];
};

export const dadosTurmas: Turma[] = [
  {
    id: 1,
    titulo: "9º Ano - Matemática",
    professor: "Professor",
    revisoes_pendentes: 12,
    pastas: [
      {
        id: 1,
        nome: "Revisão IFRN",
        descricao: "Revisão completa para o processo seletivo do IFRN",
        revisoes_pendentes: 6,
        baralhos: [
          {
            id: 1,
            nome: "Trigonometria",
            cards: [
              { id: 1, frente: "O que é seno?", verso: "Cateto oposto sobre a hipotenusa." },
              { id: 2, frente: "O que é cosseno?", verso: "Cateto adjacente sobre a hipotenusa." },
              { id: 3, frente: "O que é tangente?", verso: "Cateto oposto sobre o cateto adjacente." },
              { id: 10, frente: "Qual é o seno de 30°?", verso: "sen(30°) = 1/2." },
              { id: 11, frente: "Qual é o seno de 45°?", verso: "sen(45°) = √2/2." },
              { id: 12, frente: "Qual é o seno de 60°?", verso: "sen(60°) = √3/2." },
            ],
          },
          {
            id: 2,
            nome: "Matemática Financeira",
            cards: [
              { id: 4, frente: "Fórmula dos juros simples", verso: "J = C · i · t" },
              { id: 5, frente: "Fórmula do montante", verso: "M = C + J" },
            ],
          },
        ],
      },
      {
        id: 2,
        nome: "Álgebra Avançada",
        descricao: "Equações, funções e sistemas lineares",
        revisoes_pendentes: 6,
        baralhos: [
          {
            id: 3,
            nome: "Equações do 2º Grau",
            cards: [
              { id: 6, frente: "Fórmula de Bhaskara", verso: "x = (-b ± √Δ) / 2a" },
              { id: 7, frente: "Fórmula do discriminante", verso: "Δ = b² - 4ac" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 2,
    titulo: "9º Ano - Português",
    professor: "Professor",
    revisoes_pendentes: 4,
    pastas: [
      {
        id: 3,
        nome: "Gramática",
        descricao: "Conteúdos de gramática e análise sintática",
        revisoes_pendentes: 4,
        baralhos: [
          {
            id: 4,
            nome: "Classes gramaticais",
            cards: [
              { id: 8, frente: "O que é substantivo?", verso: "Palavra que nomeia seres, lugares, sentimentos ou ideias." },
              { id: 9, frente: "O que é adjetivo?", verso: "Palavra que caracteriza um substantivo." },
            ],
          },
        ],
      },
    ],
  },
];
