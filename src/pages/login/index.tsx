import { useState } from "react";
import { useNavigate } from "react-router";
import { BookOpen, GraduationCap } from "lucide-react";

import { Button } from "../../../@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../../../@/components/ui/card";
import { Separator } from "../../../@/components/ui/separator";
import { Toaster } from "../../../@/components/ui/sonner";
import {
  AptanaBrand,
  LoginSidebar,
} from "../../components/login/login-sidebar";
import {
  LoginForm,
  type LoginProfile,
} from "../../components/login/login-form";
import { ProfileOption } from "../../components/login/profile-option";

const profileOptions = {
  estudante: {
    title: "Sou estudante",
    description: "Estude no seu ritmo e acompanhe sua evolução",
    tags: ["Flashcards", "Progresso"],
    icon: GraduationCap,
  },
  professor: {
    title: "Sou professor",
    description: "Organize turmas e acompanhe o desempenho",
    tags: ["Baralhos", "Analytics"],
    icon: BookOpen,
  },
};

function Login() {
  const navigate = useNavigate();
  const [activeProfile, setActiveProfile] = useState<LoginProfile | null>(null);

  return (
    <div className="w-full lg:flex">
      <LoginSidebar />
      <main className="relative flex flex-1 flex-col">
        <header className="bg-gradient-to-r from-[#7900e8] to-[#6900d1] px-5 py-4 lg:hidden">
          <AptanaBrand />
        </header>
        <div className="flex flex-1 items-center justify-center px-4 py-10 sm:px-8">
          <Card className="w-full max-w-[590px] gap-0 py-0 shadow-[0_22px_50px_-22px_rgba(30,20,50,0.30)] ring-slate-200">
            {activeProfile ? (
              <CardContent className="p-6 sm:p-7">
                <LoginForm
                  profile={activeProfile}
                  onBack={() => setActiveProfile(null)}
                />
              </CardContent>
            ) : (
              <>
                <CardHeader className="p-6 pb-0 sm:p-7 sm:pb-0">
                  <CardTitle className="text-xl font-bold tracking-[-0.025em] text-slate-950">
                    Como você vai usar a Aptana?
                  </CardTitle>
                  <CardDescription>
                    Escolha seu perfil para continuar.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 sm:p-7">
                  <div className="grid auto-rows-fr gap-4 sm:grid-cols-2">
                    {(Object.keys(profileOptions) as LoginProfile[]).map(
                      (profile) => (
                        <ProfileOption
                          key={profile}
                          {...profileOptions[profile]}
                          onSelect={() => setActiveProfile(profile)}
                        />
                      ),
                    )}
                  </div>
                </CardContent>
                <Separator />
                <CardFooter className="block border-0 bg-transparent p-6 pt-5 sm:p-7 sm:pt-5">
                  <p className="text-center text-[11px] text-slate-500 sm:text-left">
                    Quer só dar uma olhada? Entre com uma conta demo:
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    <Button
                      variant="outline"
                      className="h-9 bg-[#faf9fc] text-xs hover:border-violet-300 hover:bg-violet-50"
                      onClick={() => navigate("/dashboard-estudante")}
                    >
                      Demo Estudante
                    </Button>
                    <Button
                      variant="outline"
                      className="h-9 bg-[#faf9fc] text-xs hover:border-violet-300 hover:bg-violet-50"
                      onClick={() => navigate("/dashboard-professor")}
                    >
                      Demo Professor
                    </Button>
                  </div>
                </CardFooter>
              </>
            )}
          </Card>
        </div>
      </main>
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default Login;
