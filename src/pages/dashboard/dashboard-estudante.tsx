import { useState, type ReactNode } from "react";
import { useNavigate } from "react-router";
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  FolderOpen,
  GraduationCap,
  MessageSquare,
  Play,
  Plus,
} from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { Button } from "../../../@/components/ui/button";

type Tab = "disciplinas" | "baralhos" | "forum";
const pastas = [
  {
    nome: "Revisão IFRN",
    descricao: "Revisão completa para o processo seletivo do IFRN",
    baralhos: [
      { nome: "Trigonometria", cards: 6 },
      { nome: "Matemática Financeira", cards: 3 },
    ],
  },
  {
    nome: "Álgebra Avançada",
    descricao: "Equações, funções e sistemas lineares",
    baralhos: [
      { nome: "Equações do 2º Grau", cards: 5 },
      { nome: "Sistemas Lineares", cards: 4 },
    ],
  },
];

function StatusBadge({
  children,
  warning = false,
}: {
  children: ReactNode;
  warning?: boolean;
}) {
  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${warning ? "bg-amber-100 text-amber-700" : "bg-violet-100 text-violet-800"}`}
    >
      {children}
    </span>
  );
}

function BaralhoCard({ nome, cards }: { nome: string; cards: number }) {
  return (
    <article className="flex flex-row items-center justify-between gap-4 rounded-xl border border-violet-200 bg-white px-4 py-3 shadow-sm">
      <div>
        <h4 className="flex items-center gap-2 text-sm font-medium text-slate-900">
          <BookOpen className="size-4 text-violet-700" />
          {nome}
        </h4>
        <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
          <span>{cards} cards</span>
          <span>•</span>
          <span>Nunca estudado</span>
        </div>
        <span className="mt-2 inline-flex rounded-md bg-amber-500 px-2 py-1 text-[11px] font-medium text-white">
          3 para revisar hoje
        </span>
      </div>
      <Button className="h-10 shrink-0 bg-violet-700 px-7 text-white hover:bg-violet-800 sm:min-w-28">
        <Play className="size-4" />
        Estudar
      </Button>
    </article>
  );
}

function Pasta({ nome, descricao, baralhos }: (typeof pastas)[number]) {
  const [aberta, setAberta] = useState(true);
  return (
    <section className="rounded-xl border border-violet-200 bg-[#f8f6ff] p-4 shadow-sm">
      <button
        type="button"
        onClick={() => setAberta((v) => !v)}
        className="flex w-full items-start justify-between gap-4 text-left"
        aria-expanded={aberta}
      >
        <span className="flex min-w-0 items-start gap-2">
          <FolderOpen className="mt-0.5 size-4 shrink-0 text-violet-700" />
          <span>
            <span className="flex items-center gap-1.5 text-sm font-medium text-slate-900">
              {nome}
              {aberta ? (
                <ChevronUp className="size-3" />
              ) : (
                <ChevronDown className="size-3" />
              )}
            </span>
            <span className="mt-0.5 block text-xs text-slate-500">
              {descricao}
            </span>
          </span>
        </span>
        <span className="flex shrink-0 flex-col items-end gap-1">
          <StatusBadge>{baralhos.length} baralhos</StatusBadge>
          <StatusBadge warning>6 revisões pendentes</StatusBadge>
        </span>
      </button>
      {aberta && (
        <div className="mt-8 space-y-2 sm:ml-5">
          {baralhos.map((b) => (
            <BaralhoCard key={b.nome} {...b} />
          ))}
        </div>
      )}
    </section>
  );
}

function Disciplinas() {
  const [aberta, setAberta] = useState(true);
  return (
    <div>
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">
            Minhas Turmas
          </h2>
          <p className="text-sm text-slate-600">1 turma</p>
        </div>
        <Button className="h-11 bg-violet-700 px-6 text-white hover:bg-violet-800">
          <Plus className="size-4" />
          Entrar em uma Turma
        </Button>
      </div>
      <section className="rounded-xl border border-violet-200 bg-white p-4 sm:p-5">
        <button
          type="button"
          onClick={() => setAberta((v) => !v)}
          className="flex w-full items-start justify-between gap-4 text-left"
          aria-expanded={aberta}
        >
          <span className="flex items-center gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-violet-100">
              <BookOpen className="size-5 text-violet-700" />
            </span>
            <span>
              <span className="flex items-center gap-2 font-semibold text-slate-950">
                9º Ano - Matemática
                {aberta ? (
                  <ChevronUp className="size-4" />
                ) : (
                  <ChevronDown className="size-4" />
                )}
              </span>
              <span className="block text-sm text-slate-500">Professor</span>
            </span>
          </span>
          <span className="flex shrink-0 flex-col items-end gap-1">
            <StatusBadge>2 pastas</StatusBadge>
            <StatusBadge warning>12 revisões pendentes</StatusBadge>
          </span>
        </button>
        {aberta && (
          <div className="mt-7 space-y-3">
            {pastas.map((p) => (
              <Pasta key={p.nome} {...p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function ConteudoGenerico({
  titulo,
  descricao,
}: {
  titulo: string;
  descricao: string;
}) {
  return (
    <section className="rounded-xl border border-violet-200 bg-white px-6 py-14 text-center shadow-sm">
      <h2 className="text-lg font-semibold">{titulo}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
        {descricao}
      </p>
    </section>
  );
}

export default function DashboardEstudante() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("disciplinas");
  const tabs: { id: Tab; label: string; icon: ReactNode }[] = [
    {
      id: "disciplinas",
      label: "Minhas Disciplinas",
      icon: <GraduationCap className="size-4" />,
    },
    {
      id: "baralhos",
      label: "Meus Baralhos",
      icon: <BookOpen className="size-4" />,
    },
    {
      id: "forum",
      label: "Fórum da Turma",
      icon: <MessageSquare className="size-4" />,
    },
  ];
  return (
    <div className="min-h-screen bg-[#faf9fd] text-slate-950">
      <DashboardHeader
        userName="Estudante"
        diasSequencia={7}
        cartoesHoje={24}
        minutosSemana={120}
        onLogout={() => navigate("/login")}
      />
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <nav
          className="mb-8 flex flex-wrap gap-3"
          aria-label="Seções do dashboard"
        >
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              aria-current={tab === item.id ? "page" : undefined}
              className={`flex h-[50px] w-[200px] items-center justify-center gap-2 rounded-xl border text-sm font-medium transition-colors ${tab === item.id ? "border-violet-700 bg-violet-700 text-white shadow-md shadow-violet-200" : "border-violet-300 bg-white text-slate-600 hover:bg-violet-50 hover:text-violet-800"}`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
        {tab === "disciplinas" && <Disciplinas />}
        {tab === "baralhos" && (
          <ConteudoGenerico
            titulo="Meus Baralhos"
            descricao="O conteúdo dos seus baralhos será adicionado aqui."
          />
        )}
        {tab === "forum" && (
          <ConteudoGenerico
            titulo="Fórum da Turma"
            descricao="As conversas e tópicos da sua turma serão adicionados aqui."
          />
        )}
      </main>
    </div>
  );
}
