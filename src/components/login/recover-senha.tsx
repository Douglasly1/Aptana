import { ArrowLeft, KeyRound, Mail } from "lucide-react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

import { Button } from "../../../@/components/ui/button";
import { Input } from "../../../@/components/ui/input";
import { Label } from "../../../@/components/ui/label";

export function RecoverPasswordForm() {
  const navigate = useNavigate();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    toast.success("Enviamos as instruções de recuperação para o seu e-mail.");
  }

  return (
    <div className="animate-in fade-in slide-in-from-right-2 duration-200">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="-ml-2 mb-5 text-slate-600"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft data-icon="inline-start" /> Voltar
      </Button>

      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-violet-700 text-white">
          <KeyRound className="size-5" />
        </span>
        <h1 className="text-xl font-bold tracking-[-0.025em]">
          Recuperar senha
        </h1>
      </div>
      <p className="mt-3 text-sm text-slate-500">
        Informe seu e-mail para receber o link de redefinição.
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor="recover-email">
            <Mail className="size-4" /> Email
          </Label>
          <Input
            id="recover-email"
            name="email"
            type="email"
            placeholder="seu@email.com"
            autoComplete="email"
            autoFocus
            required
            className="h-10 bg-violet-50/50 focus-visible:border-violet-500 focus-visible:ring-violet-200"
          />
        </div>

        <Button
          type="submit"
          className="h-10 w-full bg-violet-700 text-white hover:bg-violet-800"
        >
          Enviar instruções
        </Button>
      </form>

      <p className="mt-5 text-center text-xs text-slate-500">
        Lembrou sua senha?{" "}
        <button
          type="button"
          className="font-medium text-violet-700 hover:underline"
          onClick={() => navigate("/login")}
        >
          Voltar ao login
        </button>
      </p>
    </div>
  );
}
