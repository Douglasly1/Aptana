import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import {
  ArrowLeft,
  Award,
  BarChart3,
  CalendarDays,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

import { Button } from "../../../@/components/ui/button";
import {
  analyticsCompletoData,
  type AnalyticsCompletoDados,
} from "./professor-tabs/dashboard-professor-data";

function CardsResumo({ dados }: { dados: AnalyticsCompletoDados }) {
  const cards = [
    {
      titulo: "Estudantes Ativos",
      valor: dados.resumo.estudantes_ativos,
      sufixo: "",
      icone: <Users className="size-7 text-violet-700" />,
    },
    {
      titulo: "Total de Sessões",
      valor: dados.resumo.total_sessoes,
      sufixo: "",
      icone: <Target className="size-7 text-emerald-600" />,
    },
    {
      titulo: "Precisão Média",
      valor: dados.resumo.precisao_media,
      sufixo: "%",
      icone: <Award className="size-7 text-amber-500" />,
    },
    {
      titulo: "Baralhos Ativos",
      valor: dados.resumo.baralhos_ativos,
      sufixo: "",
      icone: <TrendingUp className="size-7 text-fuchsia-500" />,
    },
  ];

  return (
    <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <article
          key={card.titulo}
          className="flex min-h-28 items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div>
            <p className="text-sm text-slate-600">{card.titulo}</p>
            <strong className="mt-1 block text-2xl font-medium text-slate-950">
              {card.valor}{card.sufixo}
            </strong>
          </div>
          {card.icone}
        </article>
      ))}
    </section>
  );
}

function GraficoAtividade({ dados }: { dados: AnalyticsCompletoDados["atividade_diaria"] }) {
  const maximo = Math.max(4, ...dados.map((item) => item.quantidade));
  const pontos = dados
    .map((item, indice) => {
      const x = 48 + indice * (612 / Math.max(1, dados.length - 1));
      const y = 218 - (item.quantidade / maximo) * 180;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2">
        <CalendarDays className="size-5 text-slate-700" />
        <h2 className="font-medium text-slate-900">Atividade Diária</h2>
      </div>
      <div className="mt-4 overflow-x-auto">
        <svg viewBox="0 0 700 260" className="h-[300px] min-w-[620px] w-full" role="img" aria-label="Atividade diária nos últimos sete dias">
          {[0, 1, 2, 3, 4].map((marcacao) => {
            const y = 218 - (marcacao / 4) * 180;
            return (
              <g key={marcacao}>
                <line x1="48" y1={y} x2="660" y2={y} stroke="#cbd5e1" strokeDasharray="3 3" />
                <text x="34" y={y + 4} textAnchor="end" className="fill-slate-500 text-[12px]">{marcacao}</text>
              </g>
            );
          })}
          {dados.map((item, indice) => {
            const x = 48 + indice * (612 / Math.max(1, dados.length - 1));
            return (
              <g key={item.dia}>
                <line x1={x} y1="38" x2={x} y2="218" stroke="#cbd5e1" strokeDasharray="3 3" />
                <text x={x} y="242" textAnchor="middle" className="fill-slate-500 text-[12px]">{item.dia}</text>
              </g>
            );
          })}
          <line x1="48" y1="38" x2="48" y2="218" stroke="#94a3b8" />
          <line x1="48" y1="218" x2="660" y2="218" stroke="#94a3b8" />
          <polyline points={pontos} fill="none" stroke="#7c3aed" strokeWidth="3" />
        </svg>
      </div>
    </section>
  );
}

function DistribuicaoRespostas({ dados }: { dados: AnalyticsCompletoDados["distribuicao_respostas"] }) {
  const total = dados.reduce((soma, item) => soma + item.quantidade, 0);

  return (
    <section className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-medium text-slate-900">Distribuição de Respostas</h2>
      <div className="grid min-h-[270px] flex-1 place-items-center">
        {total > 0 ? (
          <div className="grid size-44 place-items-center rounded-full bg-violet-100 text-center">
            <div className="grid size-28 place-items-center rounded-full bg-white">
              <span className="text-2xl font-semibold text-slate-900">{total}</span>
            </div>
          </div>
        ) : (
          <div className="size-44 rounded-full border-[22px] border-slate-100" aria-label="Nenhuma resposta registrada" />
        )}
      </div>
      <div className="grid gap-x-6 gap-y-3 sm:grid-cols-3">
        {dados.map((item) => (
          <div key={item.nome} className="flex items-center gap-2 text-xs text-slate-600">
            <span className="size-3 rounded-full" style={{ backgroundColor: item.cor }} />
            <span>{item.nome}</span>
            <span>({item.quantidade})</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function PerformanceBaralhos({ dados }: { dados: AnalyticsCompletoDados["performance_baralhos"] }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="font-medium text-slate-900">Performance por Baralho</h2>
      {dados.length ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {dados.map((baralho) => (
            <article key={baralho.id} className="rounded-lg border border-slate-200 p-4">
              {baralho.nome}
            </article>
          ))}
        </div>
      ) : (
        <div className="grid min-h-52 place-items-center text-center">
          <div>
            <BarChart3 className="mx-auto size-11 text-slate-500" />
            <p className="mt-3 text-sm font-medium text-slate-800">Nenhuma atividade encontrada</p>
            <p className="mt-1 text-sm text-slate-500">Não há dados de estudo para o período selecionado</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default function AnalyticsCompleto() {
  const navigate = useNavigate();
  const dados = analyticsCompletoData;
  const [baralho, setBaralho] = useState(dados.filtros.baralhos[0]);
  const [periodo, setPeriodo] = useState(dados.filtros.periodos[0]);
  const tituloPeriodo = useMemo(() => periodo.toLowerCase(), [periodo]);

  return (
    <div className="min-h-screen bg-[#faf9fd] text-slate-950">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex min-h-16 w-full max-w-7xl flex-col gap-4 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Button type="button" variant="outline" onClick={() => navigate(-1)} className="border-violet-200">
              <ArrowLeft className="size-4" /> Voltar
            </Button>
            <div className="flex items-center gap-3">
              <BarChart3 className="size-6 text-violet-700" />
              <h1 className="text-xl font-semibold">Analytics</h1>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <label className="sr-only" htmlFor="filtro-baralho">Filtrar por baralho</label>
            <select id="filtro-baralho" value={baralho} onChange={(evento) => setBaralho(evento.target.value)} className="h-10 min-w-52 rounded-lg border-0 bg-violet-50 px-4 text-sm outline-none focus:ring-2 focus:ring-violet-200">
              {dados.filtros.baralhos.map((item) => <option key={item}>{item}</option>)}
            </select>
            <label className="sr-only" htmlFor="filtro-periodo">Filtrar por período</label>
            <select id="filtro-periodo" value={periodo} onChange={(evento) => setPeriodo(evento.target.value)} className="h-10 min-w-32 rounded-lg border-0 bg-violet-50 px-4 text-sm outline-none focus:ring-2 focus:ring-violet-200">
              {dados.filtros.periodos.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <span className="sr-only">Período selecionado: {tituloPeriodo}. Baralho selecionado: {baralho}.</span>
        <CardsResumo dados={dados} />
        <div className="grid gap-6 lg:grid-cols-2">
          <GraficoAtividade dados={dados.atividade_diaria} />
          <DistribuicaoRespostas dados={dados.distribuicao_respostas} />
        </div>
        <PerformanceBaralhos dados={dados.performance_baralhos} />
      </main>
    </div>
  );
}
