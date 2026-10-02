export function ForumTab({ turma }: { turma: string }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white px-6 py-14 text-center shadow-lg">
      <h2 className="text-lg font-semibold text-slate-900">Fórum — {turma}</h2>
      <p className="mt-2 text-sm text-slate-500">
        As conversas e avisos desta turma aparecerão aqui.
      </p>
    </section>
  );
}
