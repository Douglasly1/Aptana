import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";

import { Button } from "../../../../@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../../@/components/ui/dialog";
import { Input } from "../../../../@/components/ui/input";

type NovaTurmaDados = {
  nome: string;
  disciplina: string;
};

type NovaTurmaDialogProps = {
  onCriarTurma: (dados: NovaTurmaDados) => void;
};

export function NovaTurmaDialog({ onCriarTurma }: NovaTurmaDialogProps) {
  const [aberto, setAberto] = useState(false);
  const [nome, setNome] = useState("");
  const [disciplina, setDisciplina] = useState("");

  function criarTurma(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const nomeNormalizado = nome.trim();
    const disciplinaNormalizada = disciplina.trim();
    if (!nomeNormalizado || !disciplinaNormalizada) return;

    onCriarTurma({
      nome: nomeNormalizado,
      disciplina: disciplinaNormalizada,
    });
    setNome("");
    setDisciplina("");
    setAberto(false);
  }

  function fechar() {
    setNome("");
    setDisciplina("");
    setAberto(false);
  }

  return (
    <Dialog open={aberto} onOpenChange={setAberto}>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            className="h-11 border-slate-200 px-5 text-sm text-slate-700"
          />
        }
      >
        <Plus className="size-4" />
        Nova Turma
      </DialogTrigger>

      <DialogContent className="gap-5 bg-[#fbfaff] p-6 sm:max-w-[460px]">
        <DialogHeader className="gap-1.5">
          <DialogTitle className="text-lg font-semibold text-slate-950">
            Criar Nova Turma
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-500">
            Informe os dados para adicionar uma turma.
          </DialogDescription>
        </DialogHeader>

        <form className="space-y-4" onSubmit={criarTurma}>
          <div className="space-y-1.5">
            <label
              htmlFor="nome-nova-turma"
              className="text-sm font-medium text-slate-800"
            >
              Nome da turma
            </label>
            <Input
              id="nome-nova-turma"
              value={nome}
              onChange={(evento) => setNome(evento.target.value)}
              placeholder="Ex.: 6º Ano A"
              className="h-11 bg-white"
              autoFocus
              required
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="disciplina-nova-turma"
              className="text-sm font-medium text-slate-800"
            >
              Disciplina
            </label>
            <Input
              id="disciplina-nova-turma"
              value={disciplina}
              onChange={(evento) => setDisciplina(evento.target.value)}
              placeholder="Ex.: Matemática"
              className="h-11 bg-white"
              required
            />
          </div>

          <div className="flex justify-end gap-2 pt-2 ">
            <Button
              type="button"
              className="w-[130px] h-[40px]"
              variant="outline"
              onClick={fechar}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="bg-violet-700 text-white hover:bg-violet-800 w-[130px] h-[40px]"
            >
              Criar Turma
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
