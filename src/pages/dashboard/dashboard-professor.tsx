import { useMemo, useState, type ReactNode } from "react";
import { useNavigate } from "react-router";
import {
  BarChart3,
  BookOpen,
  Folder,
  GraduationCap,
  MessageSquare,
  Users,
} from "lucide-react";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { AnalyticsTab } from "./professor-tabs/analytics-tab";
import {
  analyticsTurma,
  dadosTurmas,
  type AlunoData,
  type Turma,
} from "./professor-tabs/dashboard-professor-data";
import { ForumTab } from "./professor-tabs/forum-tab";
import { GerenciarAlunosDialog } from "./professor-tabs/gerenciar-alunos-dialog";
import { MinhaTurmaTab } from "./professor-tabs/minha-turma-tab";
import { NovaTurmaDialog } from "./professor-tabs/nova-turma-dialog";

type Aba = "turma" | "forum" | "analytics";

export default function DashboardProfessor() {
  const navigate = useNavigate();
  const [turmas, setTurmas] = useState<Turma[]>(dadosTurmas);
  const [turmaId, setTurmaId] = useState(dadosTurmas[0]?.id ?? 0);
  const [aba, setAba] = useState<Aba>("turma");
  const [alunosPorTurma, setAlunosPorTurma] = useState<
    Record<number, AlunoData[]>
  >(() =>
    Object.fromEntries(
      dadosTurmas.map((item) => [item.id, item.alunos]),
    ),
  );
  const turma = useMemo(
    () => turmas.find((item) => item.id === turmaId) ?? turmas[0],
    [turmaId, turmas],
  );
  const alunosTurma = turma ? (alunosPorTurma[turma.id] ?? turma.alunos) : [];

  if (!turma) {
    return <div className="grid place-items-center">Nenhuma turma encontrada.</div>;
  }

  const abas: { id: Aba; texto: string; icone: ReactNode; aviso?: number }[] = [
    { id: "turma", texto: "Minha Turma", icone: <Folder className="size-4" /> },
    { id: "forum", texto: "Fórum da Turma", icone: <MessageSquare className="size-4" />, aviso: 1 },
    { id: "analytics", texto: "Analytics", icone: <BarChart3 className="size-4" /> },
  ];

  function removerAluno(alunoId: number) {
    setAlunosPorTurma((estadoAtual) => ({
      ...estadoAtual,
      [turma.id]: alunosTurma.filter((aluno) => aluno.id !== alunoId),
    }));
  }

  function criarTurma({ nome, disciplina }: { nome: string; disciplina: string }) {
    const novoId = Math.max(0, ...turmas.map((item) => item.id)) + 1;
    const prefixoDisciplina = disciplina
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9]/g, "")
      .slice(0, 3)
      .toUpperCase();
    const novaTurma: Turma = {
      id: novoId,
      titulo: `${nome} - ${disciplina}`,
      professor: turma.professor,
      codigo: `${prefixoDisciplina || "TUR"}-${String(novoId).padStart(4, "0")}`,
      alunos: [],
      quantidade_alunos: 0,
      quantidade_cards: 0,
      estudos_hoje: 0,
      pastas: [],
    };

    setTurmas((estadoAtual) => [...estadoAtual, novaTurma]);
    setAlunosPorTurma((estadoAtual) => ({
      ...estadoAtual,
      [novoId]: [],
    }));
    setTurmaId(novoId);
    setAba("turma");
  }

  return (
    <div className="w-full">
      <DashboardHeader
        userName={turma.professor}
        diasSequencia={0}
        cartoesHoje={turma.quantidade_cards}
        minutosSemana={0}
        notificationCount={3}
        onLogout={() => navigate("/login")}
        indicators={[
          {
            icon: <GraduationCap className="size-5 shrink-0 text-violet-700" />,
            value: turmas.length,
            label: turmas.length === 1 ? "turma" : "turmas",
          },
          {
            icon: <Users className="size-5 shrink-0 text-emerald-600" />,
            value: alunosTurma.length,
            label: "alunos",
          },
          {
            icon: <BookOpen className="size-5 shrink-0 text-violet-500" />,
            value: turma.quantidade_cards,
            label: "cards criados",
          },
          {
            icon: <BarChart3 className="size-5 shrink-0 text-orange-600" />,
            value: turma.estudos_hoje,
            label: "estudos hoje",
          },
        ]}
      />

      <main className="w-full px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={turmaId}
            onChange={(evento) => setTurmaId(Number(evento.target.value))}
            aria-label="Selecionar turma"
            className="h-11 w-[220px] rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          >
            {turmas.map((item) => (
              <option key={item.id} value={item.id}>{item.titulo}</option>
            ))}
          </select>
          <GerenciarAlunosDialog
            turma={turma.titulo}
            codigo={turma.codigo}
            alunos={alunosTurma}
            onRemoverAluno={removerAluno}
          />
          <NovaTurmaDialog onCriarTurma={criarTurma} />
        </div>

        <nav className="mb-8 mt-4 flex flex-wrap gap-3" aria-label="Seções da turma">
          {abas.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setAba(item.id)}
              aria-current={aba === item.id ? "page" : undefined}
              className={`flex h-[50px] w-[200px] items-center justify-center gap-2 rounded-xl border text-sm font-medium transition-colors ${aba === item.id ? "border-violet-700 bg-violet-700 text-white shadow-md shadow-violet-200" : "border-violet-300 bg-white text-slate-600 hover:bg-violet-50 hover:text-violet-800"}`}
            >
              {item.icone}
              {item.texto}
              {item.aviso && (
                <span className="grid size-5 place-items-center rounded-full bg-amber-500 text-[11px] text-white">{item.aviso}</span>
              )}
            </button>
          ))}
        </nav>

        {aba === "turma" && <MinhaTurmaTab turma={turma} />}
        {aba === "forum" && <ForumTab turma={turma.titulo} />}
        {aba === "analytics" && <AnalyticsTab dados={analyticsTurma} />}
      </main>
    </div>
  );
}
