import { Bell, BookOpen, Clock3, Flame, LogOut } from "lucide-react";
import { Link } from "react-router";

import { Button } from "../../../@/components/ui/button";

type DashboardHeaderProps = {
  userName: string;
  diasSequencia: number;
  cartoesHoje: number;
  minutosSemana: number;
  onLogout: () => void;
  indicators?: IndicadorProps[];
  notificationCount?: number;
};

type IndicadorProps = {
  icon: React.ReactNode;
  value: number;
  label: string;
};

function Indicador({ icon, value, label }: IndicadorProps) {
  return (
    <div className="flex min-w-0 items-center justify-center gap-2 px-2 py-1 sm:px-3">
      {icon}
      <span className="min-w-0">
        <strong className="block text-2xl leading-tight text-slate-950 sm:inline sm:mr-1">
          {value}
        </strong>
        <span className="block text-sm text-slate-500 sm:inline">{label}</span>
      </span>
    </div>
  );
}

export function DashboardHeader({
  userName,
  diasSequencia,
  cartoesHoje,
  minutosSemana,
  onLogout,
  indicators,
  notificationCount,
}: DashboardHeaderProps) {
  const indicadores = indicators ?? [
    {
      icon: <Flame className="size-5 shrink-0 text-orange-500" />,
      value: diasSequencia,
      label: "dias de sequência",
    },
    {
      icon: <BookOpen className="size-5 shrink-0 text-violet-700" />,
      value: cartoesHoje,
      label: "cards hoje",
    },
    {
      icon: <Clock3 className="size-5 shrink-0 text-green-600" />,
      value: minutosSemana,
      label: "minutos esta semana",
    },
  ];

  return (
    <header className="w-full border-b border-violet-100 bg-white shadow-sm">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex min-w-0 items-center gap-2 border-slate-200">
            <Link
              to="/"
              aria-label="Página inicial da Aptana"
              className="shrink-0"
            >
              <img
                src="/Aptana.png"
                alt="Aptana"
                className="size-13 object-contain"
              />
            </Link>
            <div className="flex flex-col" style={{ fontSize: "26px" }}>
              Aptana
              <span
                className="truncate text-sm font-medium text-slate-700"
                style={{ fontSize: "18px" }}
              >
                Bem vindo, {userName}
              </span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Notificações"
            className="relative text-slate-600 hover:bg-violet-50 hover:text-violet-700"
          >
            <Bell className="size-5" />
            {!!notificationCount && (
              <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-amber-500 text-[9px] font-bold text-white">
                {notificationCount}
              </span>
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            className="border-violet-200  hover:border-violet-300 hover:bg-gray-50 hover:text-gray-800"
            onClick={onLogout}
          >
            <LogOut data-icon="inline-start" />
            <span className="hidden sm:inline">Sair</span>
          </Button>
        </div>
      </div>

      <div className="mb-4 w-full border-t border-violet-50 bg-[#fbfaff]">
        <div className="mx-auto w-full max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div
            className={`mx-auto grid w-full divide-x divide-violet-200 ${indicadores.length === 4 ? "max-w-5xl grid-cols-2 sm:grid-cols-4" : "max-w-3xl grid-cols-3"}`}
          >
            {indicadores.map((indicador) => (
              <Indicador
                key={indicador.label}
                icon={indicador.icon}
                value={indicador.value}
                label={indicador.label}
              />
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
