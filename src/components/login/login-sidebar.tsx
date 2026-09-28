import { Sparkles } from "lucide-react";

import { Badge } from "../../../@/components/ui/badge";
import { Card, CardContent, CardHeader } from "../../../@/components/ui/card";

export function AptanaBrand() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex size-9 items-center justify-center rounded-lg bg-white/15 shadow-inner shadow-white/10">
        <span className="text-xl font-bold text-white">A</span>
        <span className="absolute inset-x-2 bottom-2 h-px bg-white/60" />
      </div>
      <span className="text-sm font-medium text-white">Aptana</span>
    </div>
  );
}

export function LoginSidebar() {
  return (
    <aside className="relative hidden min-h-screen w-[330px] shrink-0 overflow-hidden bg-gradient-to-b from-[#7900e8] via-[#7000dc] to-[#6900d1] px-10 py-11 text-white lg:flex lg:flex-col">
      <AptanaBrand />
      <div className="mt-14">
        <h1 className="max-w-60 text-[38px] leading-[0.94] font-bold tracking-[-0.045em]">
          O seu
          <br />
          companheiro
          <br />
          <span className="relative inline-block">
            de estudos
            <span className="absolute -right-1 -bottom-1 left-0 h-[3px] -rotate-2 rounded-full bg-violet-300/70" />
          </span>
        </h1>
        <p className="mt-6 max-w-60 text-[13px] leading-5 text-violet-100/90">
          Flashcards com repetição espaçada,
          <br /> pensados para a recomposição de
          <br /> aprendizagem.
        </p>
      </div>
      <div className="relative mt-28 w-[245px]">
        <div className="absolute inset-1 -rotate-5 rounded-xl bg-violet-200/70" />
        <div className="absolute inset-0 rotate-3 rounded-xl bg-white/85" />
        <Card className="relative gap-0 py-0 text-slate-950 shadow-xl ring-0">
          <CardHeader className="px-5 pt-5">
            <span className="text-[10px] text-slate-500">Pergunta</span>
          </CardHeader>
          <CardContent className="px-5 pb-5">
            <p className="mt-2 text-sm leading-5">
              Qual é a capital do Rio Grande do Norte?
            </p>
            <div className="mt-4 flex gap-2">
              <Badge className="h-5 bg-emerald-500 text-[10px] text-white">
                Bom
              </Badge>
              <Badge className="h-5 bg-violet-700 text-[10px] text-white">
                Fácil
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
      <Sparkles className="absolute right-10 bottom-20 size-5 text-violet-300/40" />
      <div className="mt-auto text-[10px] text-violet-200/60">
        Recurso Educacional Aberto · TCC · RIEH
      </div>
    </aside>
  );
}
