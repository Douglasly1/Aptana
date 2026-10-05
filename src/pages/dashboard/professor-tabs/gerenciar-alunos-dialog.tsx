import { useState } from "react";
import { Check, Copy, UserRoundCog, Users, X } from "lucide-react";

import { Button } from "../../../../@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../@/components/ui/dialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../../@/components/ui/tabs";
import type { AlunoData } from "./dashboard-professor-data";

type GerenciarAlunosDialogProps = {
  turma: string;
  codigo: string;
  alunos: AlunoData[];
  onRemoverAluno: (alunoId: number) => void;
};

export function GerenciarAlunosDialog({
  turma,
  codigo,
  alunos,
  onRemoverAluno,
}: GerenciarAlunosDialogProps) {
  const [codigoCopiado, setCodigoCopiado] = useState(false);

  async function copiarCodigo() {
    await navigator.clipboard.writeText(codigo);
    setCodigoCopiado(true);
    window.setTimeout(() => setCodigoCopiado(false), 2_000);
  }

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            className="h-11 border-slate-200 px-5 text-sm text-slate-700"
          />
        }
      >
        <UserRoundCog className="size-4" />
        Gerenciar Alunos
        <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] text-blue-700">
          {alunos.length}
        </span>
      </DialogTrigger>

      <DialogContent className="gap-4 bg-[#fbfaff] p-6 sm:max-w-[480px]">
        <DialogHeader className="gap-1">
          <DialogTitle className="text-lg font-semibold text-slate-950">
            Gerenciar Alunos
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-500">
            Turma: {turma}
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="alunos" className="gap-5">
          <TabsList className="h-9 w-full rounded-xl bg-violet-100 p-1">
            <TabsTrigger
              value="alunos"
              className="h-full rounded-lg data-active:bg-white data-active:shadow-sm"
            >
              <Users className="size-4" />
              Alunos
            </TabsTrigger>
            <TabsTrigger
              value="codigo"
              className="h-full rounded-lg data-active:bg-white data-active:shadow-sm"
            >
              Código da Turma
            </TabsTrigger>
          </TabsList>

          <TabsContent value="alunos" className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-slate-700">
              <Users className="size-5 text-violet-700" />
              <span>
                {alunos.length} {alunos.length === 1 ? "aluno" : "alunos"}
              </span>
            </div>

            <div className="space-y-2">
              {alunos.length > 0 ? (
                alunos.map((aluno) => (
                  <article
                    key={aluno.id}
                    className="flex min-h-[62px] items-center gap-3 rounded-xl border border-violet-200 bg-white px-3 py-2.5"
                  >
                    <span
                      className={`size-2 shrink-0 rounded-full ${aluno.status === "ativo" ? "bg-emerald-500" : "bg-slate-400"}`}
                      aria-hidden="true"
                    />

                    <div className="min-w-0 flex-1">
                      <strong className="block truncate text-base font-medium text-slate-950">
                        {aluno.nome}
                      </strong>
                      <span className="block truncate text-xs text-slate-500">
                        {aluno.email}
                      </span>
                    </div>

                    <span className="shrink-0 text-xs text-slate-500">
                      {aluno.status === "ativo" ? "Ativo" : "Inativo"} há{" "}
                      {aluno.dias_desde_atividade}{" "}
                      {aluno.dias_desde_atividade === 1 ? "dia" : "dias"}
                    </span>

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      className="shrink-0 text-slate-900 hover:bg-red-50 hover:text-red-600"
                      aria-label={`Remover ${aluno.nome} da turma`}
                      onClick={() => onRemoverAluno(aluno.id)}
                    >
                      <X className="size-4" />
                    </Button>
                  </article>
                ))
              ) : (
                <div className="rounded-xl border border-dashed border-violet-200 bg-white px-4 py-8 text-center text-sm text-slate-500">
                  Nenhum aluno nesta turma.
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="codigo">
            <div className="rounded-xl border border-violet-200 bg-white px-5 py-7 text-center">
              <p className="text-sm text-slate-500">
                Compartilhe este código para adicionar alunos à turma.
              </p>
              <strong className="mt-4 block text-2xl tracking-[0.18em] text-violet-800">
                {codigo}
              </strong>
              <Button
                type="button"
                className="mt-5 bg-violet-700 text-white hover:bg-violet-800"
                onClick={copiarCodigo}
              >
                {codigoCopiado ? (
                  <Check className="size-4" />
                ) : (
                  <Copy className="size-4" />
                )}
                {codigoCopiado ? "Código copiado" : "Copiar código"}
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
