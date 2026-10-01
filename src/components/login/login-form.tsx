import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  LockKeyhole,
  Mail,
  InfoIcon,
} from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router";

import { Button } from "../../../@/components/ui/button";
import { Input } from "../../../@/components/ui/input";
import { Label } from "../../../@/components/ui/label";

export type LoginProfile = "estudante" | "professor";

type LoginFormProps = {
  profile: LoginProfile;
  onBack: () => void;
};

const profileContent = {
  estudante: {
    label: "Estudante",
    email: "estudante@demo.com",
    Icon: GraduationCap,
  },
  professor: {
    label: "Professor",
    email: "professor@demo.com",
    Icon: BookOpen,
  },
};

export function LoginForm({ profile, onBack }: LoginFormProps) {
  const { label, email, Icon } = profileContent[profile];
  const navigate = useNavigate();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    toast.success(`Login de ${label.toLowerCase()} realizado com sucesso`);
  }

  return (
    <div className="animate-in fade-in slide-in-from-right-2 duration-200">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="-ml-2 mb-5 text-slate-600"
        onClick={onBack}
      >
        <ArrowLeft data-icon="inline-start" /> Voltar
      </Button>

      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-violet-700 text-white">
          <Icon className="size-5" />
        </span>
        <h2 className="text-xl font-bold tracking-[-0.025em]">
          Entrar como {label}
        </h2>
      </div>
      <p className="mt-3 text-sm text-slate-500">
        Entre com suas credenciais para continuar.
      </p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <Label htmlFor={`${profile}-email`}>
            <Mail className="size-4" /> Email
          </Label>
          <Input
            id={`${profile}-email`}
            name="email"
            type="email"
            placeholder="seu@email.com"
            autoComplete="email"
            required
            className="h-10 bg-violet-50/50 focus-visible:border-violet-500 focus-visible:ring-violet-200"
          />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor={`${profile}-password`}>
              <LockKeyhole className="size-4" /> Senha
            </Label>
            <button
              type="button"
              className="text-xs font-medium text-violet-700 hover:underline"
              onClick={() => navigate("/recuperar-senha")}
            >
              Esqueci minha senha?
            </button>
          </div>
          <Input
            id={`${profile}-password`}
            name="password"
            type="password"
            placeholder="Sua senha"
            autoComplete="current-password"
            required
            className="h-10 bg-violet-50/50 focus-visible:border-violet-500 focus-visible:ring-violet-200"
          />
        </div>
        <Button
          type="submit"
          className="h-10 w-full bg-violet-700 text-white hover:bg-violet-800"
        >
          Entrar
        </Button>
      </form>

      <p className="mt-5 text-center text-xs text-slate-500">
        Não tem conta?{" "}
        <button
          type="button"
          className="font-medium text-violet-700 hover:underline"
          onClick={() => navigate(`/cadastro?perfil=${profile}`)}
        >
          Cadastre-se
        </button>
      </p>
      <div className="mt-5 flex items-center gap-2 rounded-lg bg-violet-100 px-3 py-2.5 text-[11px] text-violet-950">
        <InfoIcon className="size-4 shrink-0" />
        <span>Conta demo: {email} / 123456</span>
      </div>
    </div>
  );
}
