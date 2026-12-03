import { useState, type ReactNode } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { BookOpen, GraduationCap, MessageSquare } from "lucide-react";

import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { BaralhosTab } from "./student-tabs/baralhos-tab";
import { DisciplinasTab } from "./student-tabs/disciplinas-tab";
import { ForumTab } from "./student-tabs/forum-tab";
import { OnboardingEstudante } from "./student-tabs/onboarding-estudante";

type Tab = "disciplinas" | "baralhos" | "forum";

export default function DashboardEstudante() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tabInicial = searchParams.get("tab");
  const [tab, setTab] = useState<Tab>(
    tabInicial === "baralhos" || tabInicial === "forum"
      ? tabInicial
      : "disciplinas",
  );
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
    <div className="w-full">
      <DashboardHeader
        userName="Estudante"
        diasSequencia={7}
        cartoesHoje={24}
        minutosSemana={120}
        onLogout={() => navigate("/login")}
      />
      <main className="w-full px-4 py-6 sm:px-6 lg:px-8">
        <nav className="mb-8 flex flex-wrap gap-3" aria-label="Seções do dashboard">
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

        {tab === "disciplinas" && <DisciplinasTab />}
        {tab === "baralhos" && <BaralhosTab />}
        {tab === "forum" && <ForumTab />}
      </main>
      <OnboardingEstudante />
    </div>
  );
}
