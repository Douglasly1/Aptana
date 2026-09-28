import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../@/components/ui/card";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8f7fb] px-4">
      <Card className="w-full max-w-md text-center shadow-xl ring-slate-200">
        <CardHeader>
          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-xl bg-violet-700 text-2xl font-bold text-white">
            A
          </div>
          <CardTitle className="text-2xl font-bold">
            Bem-vindo à Aptana
          </CardTitle>
          <CardDescription>
            Seu companheiro de estudos com flashcards e repetição espaçada.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link
            to="/login"
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-violet-700 px-4 text-sm font-medium text-white transition-colors hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-200"
          >
            Acessar plataforma <ArrowRight className="size-4" />
          </Link>
        </CardContent>
      </Card>
    </main>
  );
}
