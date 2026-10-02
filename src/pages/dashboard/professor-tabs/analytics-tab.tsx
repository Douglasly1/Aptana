import {
  AlertTriangle,
  Award,
  BarChart3,
  Clock3,
  Lightbulb,
  Target,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { useNavigate } from "react-router";

import { Button } from "../../../../@/components/ui/button";
import type { AnalyticsDados } from "./dashboard-professor-data";
import { FaMedal, FaRegClock } from "react-icons/fa6";

function ResumoAnalytics({ dados }: { dados: AnalyticsDados }) {
  const cards = [
    {
      titulo: "Total Revisões",
      valor: dados.resumo.total_revisoes.toLocaleString("pt-BR"),
      descricao: "Últimos 7 dias",
      icone: <Target className="size-5 text-violet-600" />,
    },
    {
      titulo: "Taxa de Acerto",
      valor: `${dados.resumo.taxa_acerto}%`,
      descricao: "Média da turma",
      icone: <TrendingUp className="size-5 text-emerald-600" />,
    },
    {
      titulo: "Cards Dominados",
      valor: `${dados.resumo.cards_dominados}/${dados.resumo.total_cards}`,
      descricao: 'Marcados como "fácil"',
      icone: <Award className="size-5 text-violet-600" />,
    },
    {
      titulo: "Tempo Médio",
      valor: `${dados.resumo.tempo_medio_minutos}min`,
      descricao: "Por sessão de estudo",
      icone: <Clock3 className="size-5 text-orange-500" />,
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <article
          key={card.titulo}
          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-slate-500">
                {card.titulo}
              </p>
              <strong className="mt-2 block text-2xl font-medium text-slate-950">
                {card.valor}
              </strong>
              <p className="mt-1 text-xs text-slate-500">{card.descricao}</p>
            </div>
            {card.icone}
          </div>
        </article>
      ))}
    </div>
  );
}

export function AnalyticsTab({ dados }: { dados: AnalyticsDados }) {
  const navigate = useNavigate();
  const temEngajamento = dados.engajamento_semanal.dados.some(
    (item) => item.quantidade_cards > 0,
  );
  const maiorEngajamento = Math.max(
    1,
    ...dados.engajamento_semanal.dados.map((item) => item.quantidade_cards),
  );
  const medalhas = [
    "bg-amber-100 text-amber-600",
    "bg-slate-100 text-slate-500",
    "bg-orange-100 text-orange-600",
  ];

  return (
    <div className="space-y-5">
      <section className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-800">
        <AlertTriangle className="mt-0.5 size-5 shrink-0" />
        <div className="text-sm">
          <p className="font-medium">
            {dados.alerta.quantidade_alunos} aluno(s)
          </p>
          <p className="mt-1 text-amber-700">{dados.alerta.mensagem}</p>
          <button
            type="button"
            className="mt-1 font-medium text-orange-500 hover:underline"
          >
            Ver detalhes completos
          </button>
        </div>
      </section>

      <ResumoAnalytics dados={dados} />

      <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-900">Engajamento Semanal</h2>
          <p className="mt-1 text-sm text-slate-500">
            Número de cards estudados por dia nos últimos 7 dias
          </p>
          {temEngajamento ? (
            <div className="mt-8 flex h-56 items-end gap-3">
              {dados.engajamento_semanal.dados.map((item) => (
                <div
                  key={item.dia}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <span className="text-xs font-medium text-slate-600">
                    {item.quantidade_cards}
                  </span>
                  <div
                    className="w-full max-w-10 rounded-t-md bg-violet-600"
                    style={{
                      height: `${Math.max(4, (item.quantidade_cards / maiorEngajamento) * 80)}%`,
                    }}
                  />
                  <span className="text-xs text-slate-500">{item.dia}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid min-h-64 place-items-center text-center">
              <div>
                <TrendingUp className="mx-auto size-10 text-slate-400" />
                <p className="mt-3 text-sm text-slate-500">
                  Nenhuma atividade registrada esta semana
                </p>
              </div>
            </div>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <Award className="size-5 text-amber-500" />
            <h2 className="font-semibold text-slate-900">Top 3 Alunos</h2>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Alunos mais dedicados da turma
          </p>
          <div className="mt-5 space-y-5">
            {dados.top_alunos.map((aluno, indice) => (
              <div key={aluno.id} className="flex items-center gap-3">
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full font-semibold ${medalhas[indice] ?? medalhas[1]}`}
                >
                  <FaMedal />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-800">
                    {aluno.nome}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-violet-100">
                      <div
                        className="h-full rounded-full bg-violet-700"
                        style={{ width: `${aluno.percentual}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-500">
                      {aluno.percentual}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-900">
            Performance por Baralho
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Baralhos mais estudados e taxa de acerto
          </p>
          <div className="mt-5 space-y-5">
            {dados.performance_baralhos.map((baralho) => (
              <div key={baralho.id}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium text-slate-800">
                    #{baralho.posicao} {baralho.nome}
                  </span>
                  <span className="rounded-full bg-amber-500 px-2 py-0.5 text-xs font-medium text-white">
                    {baralho.taxa_acerto}%
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-violet-100">
                  <div
                    className="h-full rounded-full bg-violet-600"
                    style={{ width: `${baralho.taxa_acerto}%` }}
                  />
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  {baralho.total_revisoes} revisões
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <AlertTriangle className="size-5 text-orange-500" />
            <h2 className="font-semibold text-slate-900">
              Alunos Precisando de Atenção
            </h2>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Identifique alunos que precisam de suporte
          </p>
          <div className="mt-5 space-y-3">
            {dados.alunos_atencao.map((aluno) => (
              <article
                key={aluno.id}
                className="rounded-lg border border-orange-200 bg-orange-50 p-4"
              >
                <div className="flex items-center gap-2 text-sm font-medium text-[#8C5905]">
                  <AlertTriangle className="size-4 text-[#E58C0D]" />{" "}
                  {aluno.nome}
                </div>
                <p className="mt-2 pl-6 text-xs text-[#8C5905]">
                  {aluno.motivo}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <Lightbulb className="size-5 text-amber-500" />
          <h2 className="font-semibold text-slate-900">
            Insights e Recomendações
          </h2>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          Dicas automáticas baseadas nos dados da turma
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {dados.insights.map((insight) => (
            <div
              key={insight.id}
              className={`flex items-center gap-2 rounded-lg border p-3 text-sm ${
                insight.tipo === "mais_estudado"
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                  : insight.tipo === "melhor_horario"
                    ? "border-violet-200 bg-violet-50 text-violet-700"
                    : "border-amber-200 bg-amber-50 text-amber-700"
              }`}
            >
              {insight.tipo === "mais_estudado" ? (
                <Award className="size-5 shrink-0" />
              ) : insight.tipo === "melhor_horario" ? (
                <FaRegClock className="size-5 shrink-0" />
              ) : insight.tipo === "taxa_acerto_baixa" ? (
                <TrendingDown className="size-5 shrink-0 text-[#E58C0D]" />
              ) : (
                <AlertTriangle className="size-5 shrink-0 text-[#E58C0D]" />
              )}

              {insight.mensagem}
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between mb-14">
        <div>
          <h2 className="font-semibold text-slate-900">
            Análise Mais Detalhada
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Veja comparativos detalhados, históricos e todos os alunos da turma
          </p>
        </div>
        <Button
          className="h-11 bg-violet-700 px-6 text-white hover:bg-violet-800"
          onClick={() => navigate("/dashboard-professor/analytics-completo")}
        >
          <BarChart3 className="size-4" /> Ver Analytics Completo
        </Button>
      </section>
    </div>
  );
}
