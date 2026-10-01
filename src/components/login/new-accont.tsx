import { ArrowLeft, LockKeyhole, Mail, UserRound, UserRoundPlus } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router";
import { toast } from "sonner";

import { Button } from "../../../@/components/ui/button";
import { Input } from "../../../@/components/ui/input";
import { Label } from "../../../@/components/ui/label";

export function NewAccountForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const profile = searchParams.get("perfil");
  const profileLabel =
    profile === "professor"
      ? "Professor"
      : profile === "estudante"
        ? "Estudante"
        : null;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    toast.success("Conta criada com sucesso!");
  }

  return (
    <div className="animate-in fade-in slide-in-from-right-2 duration-200">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="-ml-2 mb-5 text-slate-600"
        onClick={() => navigate("/login")}
      >
        <ArrowLeft data-icon="inline-start" /> Voltar
      </Button>

      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-violet-700 text-white">
          <UserRoundPlus className="size-5" />
        </span>
        <h1 className="text-xl font-bold tracking-[-0.025em]">
          {profileLabel ? `Criar conta de ${profileLabel}` : "Crie sua conta"}
        </h1>
      </div>
      <p className="mt-3 text-sm text-slate-500">
        Preencha seus dados para começar a estudar com a Aptana.
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor="name">
            <UserRound className="size-4" /> Nome
          </Label>
          <Input
            id="name"
            name="name"
            type="text"
            placeholder="Seu nome completo"
            autoComplete="name"
            required
            className="h-10 bg-violet-50/50 focus-visible:border-violet-500 focus-visible:ring-violet-200"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">
            <Mail className="size-4" /> Email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="seu@email.com"
            autoComplete="email"
            required
            className="h-10 bg-violet-50/50 focus-visible:border-violet-500 focus-visible:ring-violet-200"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">
            <LockKeyhole className="size-4" /> Senha
          </Label>
          <Input
            id="password"
            name="password"
            type="password"
            placeholder="Crie uma senha"
            autoComplete="new-password"
            minLength={6}
            required
            className="h-10 bg-violet-50/50 focus-visible:border-violet-500 focus-visible:ring-violet-200"
          />
          <p className="text-[11px] text-slate-500">
            Use pelo menos 6 caracteres.
          </p>
        </div>

        <Button
          type="submit"
          className="h-10 w-full bg-violet-700 text-white hover:bg-violet-800"
        >
          Criar conta
        </Button>
      </form>

      <p className="mt-5 text-center text-xs text-slate-500">
        Já tem uma conta?{" "}
        <button
          type="button"
          className="font-medium text-violet-700 hover:underline"
          onClick={() => navigate("/login")}
        >
          Entrar
        </button>
      </p>
    </div>
  );
}
