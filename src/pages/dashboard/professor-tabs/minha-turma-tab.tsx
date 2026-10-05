import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Folder,
  FolderPlus,
  GripVertical,
  Lightbulb,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";

import { Button } from "../../../../@/components/ui/button";
import type { BaralhoData, PastaData, Turma } from "./dashboard-professor-data";

function BaralhoCard({ baralho }: { baralho: BaralhoData }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white px-4 py-3 transition-shadow hover:shadow-sm">
      <div className="flex items-start gap-2">
        <GripVertical className="mt-0.5 size-4 shrink-0 text-slate-400" />
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-slate-900">
            {baralho.nome}
          </h3>
          <p className="mt-1 truncate text-xs text-slate-500">
            {baralho.descricao}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            {baralho.quantidade_cards} cards
          </p>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <Button
          variant="outline"
          className="h-9 flex-1 border-slate-200 text-sm text-slate-700"
        >
          <Pencil className="size-4" /> Editar
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="size-9 border-slate-200 text-slate-500"
          aria-label={`Excluir ${baralho.nome}`}
        >
          <Trash2 className="size-4" />
        </Button>
      </div>
    </article>
  );
}

function Pasta({ pasta }: { pasta: PastaData }) {
  const [aberta, setAberta] = useState(true);

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-start justify-between gap-4 bg-slate-50 px-4 py-3">
        <button
          type="button"
          onClick={() => setAberta((valor) => !valor)}
          className="flex min-w-0 items-start gap-3 text-left"
          aria-expanded={aberta}
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-violet-100">
            <Folder className="size-5 text-violet-700" />
          </span>
          <span className="min-w-0">
            <span className="flex items-center gap-1.5 text-sm font-medium text-slate-900">
              {pasta.nome}{" "}
              {aberta ? (
                <ChevronUp className="size-4" />
              ) : (
                <ChevronDown className="size-4" />
              )}
            </span>
            <span className="mt-0.5 block truncate text-xs text-slate-500">
              {pasta.descricao}
            </span>
          </span>
        </button>
        <div className="flex shrink-0 items-center gap-3">
          <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[11px] font-medium text-sky-700">
            {pasta.baralhos.length} baralhos
          </span>
          <Button
            variant="ghost"
            size="icon"
            className="size-9 text-slate-500"
            aria-label={`Excluir pasta ${pasta.nome}`}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </div>
      {aberta && (
        <div className="grid grid-cols-1 gap-4 px-4 pb-4 pt-6 sm:grid-cols-[repeat(auto-fill,minmax(280px,390px))]">
          {pasta.baralhos.map((baralho) => (
            <BaralhoCard key={baralho.id} baralho={baralho} />
          ))}
        </div>
      )}
    </section>
  );
}

export function MinhaTurmaTab({ turma }: { turma: Turma }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <Button className="h-11 bg-violet-700 px-6 text-sm text-white hover:bg-violet-800">
          <FolderPlus className="size-4" /> Nova Pasta
        </Button>
        <Button
          variant="outline"
          className="h-11 border-slate-200 px-6 text-sm text-slate-700"
        >
          <Plus className="size-4" /> Novo Baralho
        </Button>
      </div>
      <div className="flex gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-700">
        <Lightbulb className="mt-0.5 size-5 shrink-0" />
        <p>
          <strong className="block font-medium">Dica:</strong>
          <span className="mt-1 block max-w-sm leading-5">
            Arraste os baralhos pelo ícone{" "}
            <GripVertical className="inline size-4" /> para movê-los entre
            pastas
          </span>
        </p>
      </div>
      {turma.pastas.length ? (
        turma.pastas.map((pasta) => <Pasta key={pasta.id} pasta={pasta} />)
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center text-sm text-slate-500">
          Esta turma ainda não possui pastas.
        </div>
      )}
    </div>
  );
}
