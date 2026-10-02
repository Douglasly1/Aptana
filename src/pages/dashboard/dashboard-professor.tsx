import { useMemo, useState, type ReactNode } from "react";
import { useNavigate } from "react-router";
import {
  BarChart3,
  BookOpen,
  Folder,
  GraduationCap,
  MessageSquare,
  Plus,
  UserRoundCog,
  Users,
} from "lucide-react";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { Button } from "../../../@/components/ui/button";
import { AnalyticsTab } from "./professor-tabs/analytics-tab";
import { analyticsTurma, dadosTurmas } from "./professor-tabs/dashboard-professor-data";
import { ForumTab } from "./professor-tabs/forum-tab";
import { MinhaTurmaTab } from "./professor-tabs/minha-turma-tab";

type Aba = "turma" | "forum" | "analytics";

export default function DashboardProfessor() {
  const navigate = useNavigate();
  const [turmaId, setTurmaId] = useState(dadosTurmas[0]?.id ?? 0);
  const [aba, setAba] = useState<Aba>("turma");
  const turma = useMemo(
    () => dadosTurmas.find((item) => item.id === turmaId) ?? dadosTurmas[0],
    [turmaId],
  );

  if (!turma) {
    return <div className="grid min-h-screen place-items-center">Nenhuma turma encontrada.</div>;
  }

  const abas: { id: Aba; texto: string; icone: ReactNode; aviso?: number }[] = [
    { id: "turma", texto: "Minha Turma", icone: <Folder className="size-4" /> },
    { id: "forum", texto: "Fórum da Turma", icone: <MessageSquare className="size-4" />, aviso: 1 },
    { id: "analytics", texto: "Analytics", icone: <BarChart3 className="size-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#faf9fd] text-slate-950">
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
            value: dadosTurmas.length,
            label: dadosTurmas.length === 1 ? "turma" : "turmas",
          },
          {
            icon: <Users className="size-5 shrink-0 text-emerald-600" />,
            value: turma.quantidade_alunos,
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

      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={turmaId}
            onChange={(evento) => setTurmaId(Number(evento.target.value))}
            aria-label="Selecionar turma"
            className="h-11 w-[220px] rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          >
            {dadosTurmas.map((item) => (
              <option key={item.id} value={item.id}>{item.titulo}</option>
            ))}
          </select>
          <Button variant="outline" className="h-11 border-slate-200 px-5 text-sm text-slate-700">
            <UserRoundCog className="size-4" /> Gerenciar Alunos{" "}
            <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] text-blue-700">{turma.quantidade_alunos}</span>
          </Button>
          <Button
            variant="outline"
            className="h-11 border-slate-200 px-5 text-sm text-slate-700"
            onClick={() => navigate("/dashboard-professor/criar-turma")}
          >
            <Plus className="size-4" /> Nova Turma
          </Button>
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
