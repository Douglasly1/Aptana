import { Heart, Play, Pencil, Share2, Trash2 } from "lucide-react";

export type Baralho = {
  id: number;
  titulo: string;
  descricao: string;
  quantidade_cards: number;
  criado_por_mim: boolean;
  compartilhado_forum: boolean;
  curtidas: number;
};

type DeckCardProps = {
  baralho: Baralho;
};

export function DeckCard({ baralho }: DeckCardProps) {
  return (
    <div className="flex min-h-[165px] flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      {/* Cabeçalho */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-sm font-medium text-slate-900">
            {baralho.titulo}
          </h3>

          <p className="mt-2 text-xs text-slate-500">{baralho.descricao}</p>
        </div>

        {baralho.compartilhado_forum && (
          <div className="flex items-center gap-1 rounded-md bg-purple-50 px-2 py-1 text-xs text-purple-700">
            <Heart size={13} />
            <span>{baralho.curtidas}</span>
          </div>
        )}
      </div>

      {/* Informações */}
      <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
        <span>{baralho.quantidade_cards} cards</span>

        <span>•</span>

        <span>
          {baralho.criado_por_mim ? "Criado por mim" : "Copiado do fórum"}
        </span>
      </div>

      {/* Compartilhamento */}
      {baralho.compartilhado_forum && (
        <div className="mt-3 rounded-lg border border-slate-200 px-3 py-2 text-center text-[11px] text-slate-500">
          Compartilhado no fórum • {baralho.curtidas} curtidas
        </div>
      )}

      {/* Ações */}
      <div className="mt-auto flex gap-2 pt-3">
        <button
          type="button"
          className="flex flex-1 items-center justify-center gap-2 rounded-md bg-purple-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-purple-700"
        >
          <Play size={14} />
          Estudar
        </button>

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition hover:bg-slate-50"
          aria-label="Editar baralho"
        >
          <Pencil size={14} />
        </button>

        {!baralho.compartilhado_forum && (
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition hover:bg-slate-50"
            aria-label="Compartilhar baralho"
          >
            <Share2 size={14} />
          </button>
        )}

        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 transition hover:bg-slate-50"
          aria-label="Excluir baralho"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
