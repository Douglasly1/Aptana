import { Card, CardContent } from "../../../@/components/ui/card";
import { Toaster } from "../../../@/components/ui/sonner";
import { AptanaBrand, LoginSidebar } from "../../components/login/login-sidebar";
import { RecoverPasswordForm } from "../../components/login/recover-senha";

function RecuperarSenha() {
  return (
    <div className="min-h-screen bg-[#f8f7fb] text-slate-950 lg:flex">
      <LoginSidebar />
      <main className="relative flex min-h-screen flex-1 flex-col">
        <header className="bg-gradient-to-r from-[#7900e8] to-[#6900d1] px-5 py-4 lg:hidden">
          <AptanaBrand />
        </header>
        <div className="flex flex-1 items-center justify-center px-4 py-10 sm:px-8">
          <Card className="w-full max-w-[590px] gap-0 py-0 shadow-[0_22px_50px_-22px_rgba(30,20,50,0.30)] ring-slate-200">
            <CardContent className="p-6 sm:p-7">
              <RecoverPasswordForm />
            </CardContent>
          </Card>
        </div>
      </main>
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default RecuperarSenha;
