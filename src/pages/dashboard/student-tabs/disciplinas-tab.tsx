import { useState, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { BookOpen, ChevronDown, ChevronUp, FolderOpen, Play, Plus } from "lucide-react";

import { Button } from "../../../../@/components/ui/button";
import { dadosTurmas, type BaralhoData, type PastaData, type Turma } from "./dashboard-estudante-data";

function StatusBadge({ children, warning = false }: { children: ReactNode; warning?: boolean }) {
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${warning ? "bg-amber-100 text-amber-700" : "bg-violet-100 text-violet-800"}`}>
      {children}
    </span>
  );
}

function BaralhoCard({ id, nome, cards }: BaralhoData) {
  const navigate = useNavigate();

  return (
    <article className="flex flex-row items-center justify-between gap-4 rounded-xl border border-violet-200 bg-white px-4 py-3 shadow-sm">
      <div>
        <h4 className="flex items-center gap-2 text-sm font-medium text-slate-900">
          <BookOpen className="size-4 text-violet-700" /> {nome}
        </h4>
        <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
          <span>{cards.length} cards</span><span>•</span><span>Nunca estudado</span>
        </div>
        <span className="mt-2 inline-flex rounded-md bg-amber-500 px-2 py-1 text-[11px] font-medium text-white">3 para revisar hoje</span>
      </div>
      <Button onClick={() => navigate(`/dashboard-estudante/baralho/${id}`)} className="h-10 shrink-0 bg-violet-700 px-7 text-white hover:bg-violet-800 sm:min-w-28">
        <Play className="size-4" /> Estudar
      </Button>
    </article>
  );
}

function Pasta({ nome, descricao, revisoes_pendentes, baralhos }: PastaData) {
  const [aberta, setAberta] = useState(true);

  return (
    <section className="rounded-xl border border-violet-200 bg-[#f8f6ff] p-4 shadow-sm">
      <button type="button" onClick={() => setAberta((valor) => !valor)} className="flex w-full items-start justify-between gap-4 text-left" aria-expanded={aberta}>
        <span className="flex min-w-0 items-start gap-2">
          <FolderOpen className="mt-0.5 size-4 shrink-0 text-violet-700" />
          <span>
            <span className="flex items-center gap-1.5 text-sm font-medium text-slate-900">
              {nome}{aberta ? <ChevronUp className="size-3" /> : <ChevronDown className="size-3" />}
            </span>
            <span className="mt-0.5 block text-xs text-slate-500">{descricao}</span>
          </span>
        </span>
        <span className="flex shrink-0 flex-col items-end gap-1">
          <StatusBadge>• {baralhos.length} baralhos</StatusBadge>
          <StatusBadge warning>• {revisoes_pendentes} revisões pendentes</StatusBadge>
        </span>
      </button>
      {aberta && (
        <div className="mt-8 space-y-2 sm:ml-5">
          {baralhos.map((baralho) => <BaralhoCard key={baralho.id} {...baralho} />)}
        </div>
      )}
    </section>
  );
}

function TurmaItem({ turma }: { turma: Turma }) {
  const [aberta, setAberta] = useState(true);

  return (
    <section className="rounded-xl border border-violet-200 bg-white p-4 sm:p-5">
      <button type="button" onClick={() => setAberta((valor) => !valor)} className="flex w-full items-start justify-between gap-4 text-left" aria-expanded={aberta}>
        <span className="flex items-center gap-3">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-violet-100"><BookOpen className="size-5 text-violet-700" /></span>
          <span>
            <span className="flex items-center gap-2 font-semibold text-slate-950">
              {turma.titulo}{aberta ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
            </span>
            <span className="block text-sm text-slate-500">{turma.professor}</span>
          </span>
        </span>
        <span className="flex shrink-0 flex-col items-end gap-1">
          <StatusBadge>• {turma.pastas.length} pastas</StatusBadge>
          <StatusBadge warning>• {turma.revisoes_pendentes} revisões pendentes</StatusBadge>
        </span>
      </button>
      {aberta && <div className="mt-7 space-y-3">{turma.pastas.map((pasta) => <Pasta key={pasta.id} {...pasta} />)}</div>}
    </section>
  );
}

export function DisciplinasTab() {
  return (
    <div>
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">Minhas Turmas</h2>
          <p className="text-sm text-slate-600">{dadosTurmas.length} {dadosTurmas.length === 1 ? "turma" : "turmas"}</p>
        </div>
        <Button className="h-11 bg-violet-700 px-6 text-white hover:bg-violet-800"><Plus className="size-4" /> Entrar em uma Turma</Button>
      </div>
      <div className="space-y-4">{dadosTurmas.map((turma) => <TurmaItem key={turma.id} turma={turma} />)}</div>
    </div>
  );
}
