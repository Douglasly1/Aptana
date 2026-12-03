import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { BookOpen, FolderOpen } from "lucide-react";
import { useRef, useState } from "react";

import { Button } from "../../../../@/components/ui/button";
import {
  Dialog,
  DialogDescription,
  DialogPortal,
  DialogTitle,
} from "../../../../@/components/ui/dialog";
import { dificuldades } from "./dificuldades";

const chaveOnboarding = "aptana:onboarding-estudante";

const passos = [
  {
    titulo: "Oi! Que bom ter você aqui",
    descricao:
      "Seus cards de estudo ficam guardados em baralhos, dentro de pastas e turmas. A etiqueta laranja mostra quantos cards você tem para revisar hoje.",
  },
  {
    titulo: "Leia a pergunta e tente lembrar",
    descricao:
      'Pense na resposta antes de olhar. Depois, toque em “Mostrar Resposta” para ver se você acertou.',
  },
  {
    titulo: "Conte como foi",
    descricao:
      "Escolha um botão de 1 a 4. Se você esqueceu, o card volta logo. Se foi fácil, ele demora mais para voltar. Pode responder com calma: aqui não tem resposta errada.",
  },
];

const organizacao = [
  { tipo: "Turma", nome: "9º Ano - Matemática", Icon: BookOpen },
  { tipo: "Pasta", nome: "Revisão IFRN", Icon: FolderOpen, revisoes: "+ 12 revisões pendentes" },
  { tipo: "Baralho", nome: "Trigonometria", Icon: BookOpen, revisoes: "3 para revisar hoje" },
];

function deveExibirOnboarding() {
  try {
    return localStorage.getItem(chaveOnboarding) !== "visto";
  } catch {
    return true;
  }
}

export function OnboardingEstudante() {
  const [aberto, setAberto] = useState(deveExibirOnboarding);
  const [passo, setPasso] = useState(0);
  const [respostaVisivel, setRespostaVisivel] = useState(false);
  const titulo = useRef<HTMLHeadingElement>(null);
  const ultimoPasso = passo === passos.length - 1;
  const { titulo: tituloPasso, descricao } = passos[passo];

  function fechar() {
    setAberto(false);
    try {
      localStorage.setItem(chaveOnboarding, "visto");
    } catch {
      // O tutorial pode ser fechado mesmo quando o navegador bloqueia o armazenamento.
    }
  }

  function irParaPasso(proximo: number) {
    setPasso(proximo);
    setRespostaVisivel(false);
    titulo.current?.focus();
  }

  return (
    <Dialog
      open={aberto}
      disablePointerDismissal
      onOpenChange={(open) => {
        if (!open) fechar();
      }}
    >
      <DialogPortal>
        <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-[#171322]/55" />
        <DialogPrimitive.Popup
          initialFocus={titulo}
          className="fixed top-[min(14dvh,8rem)] left-1/2 z-50 grid max-h-[85dvh] w-[calc(100%-2rem)] max-w-[720px] -translate-x-1/2 gap-5 overflow-y-auto rounded-2xl border border-violet-100 bg-white p-5 shadow-2xl outline-none sm:gap-6 sm:px-10 sm:py-8"
          onKeyDown={(event) => {
            if (passo === 1 && event.code === "Space" && (event.target === titulo.current || event.target === event.currentTarget)) {
              event.preventDefault();
              setRespostaVisivel(true);
            }
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-violet-700" aria-live="polite">
              Passo {passo + 1} de {passos.length}
            </span>
            <Button type="button" variant="ghost" onClick={fechar} className="h-11 text-slate-700">
              Pular
            </Button>
          </div>

          <div className="grid place-items-center rounded-xl bg-[#f4f1fa] px-3 py-6 sm:px-6 sm:py-7">
            {passo === 0 && (
              <div className="grid w-full max-w-[460px] gap-3">
                {organizacao.map(({ tipo, nome, Icon, revisoes }, indice) => (
                  <div key={tipo} className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-violet-200 bg-white px-3 py-2 sm:px-4">
                    <Icon aria-hidden="true" className={`size-4 shrink-0 text-violet-700 sm:size-5 ${indice === 1 ? "ml-3 sm:ml-7" : indice === 2 ? "ml-6 sm:ml-14" : ""}`} />
                    <div className="flex-1">
                      <span className="block text-[10px] uppercase text-slate-600">{tipo}</span>
                      <strong className="block text-sm font-semibold leading-tight">{nome}</strong>
                    </div>
                    {revisoes && (
                      <span className={`ml-auto rounded-md px-2 py-0.5 text-[11px] font-semibold ${indice === 2 ? "bg-amber-500 text-slate-950" : "bg-amber-100 text-amber-900"}`}>
                        {revisoes}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}

            {passo === 1 && (
              <div className="grid justify-items-center gap-3 text-center">
                <span className="rounded-full bg-violet-100 px-4 py-2 text-xs font-semibold uppercase text-violet-700">Pergunta</span>
                <p className="rounded-xl border border-violet-200 bg-white px-5 py-4 text-sm sm:text-base">
                  Qual é a fórmula do seno no triângulo retângulo?
                </p>
                <Button
                  type="button"
                  className="min-h-11 min-w-48 rounded-full bg-violet-700 text-white hover:bg-violet-800"
                  onClick={() => setRespostaVisivel(true)}
                  aria-expanded={respostaVisivel}
                  aria-controls="onboarding-resposta"
                >
                  Mostrar Resposta
                </Button>
                <span className="text-xs text-slate-600">ou aperte a tecla Espaço</span>
                <div id="onboarding-resposta" hidden={!respostaVisivel} className="rounded-lg bg-white px-4 py-2 text-sm text-violet-950" role="status">
                  Seno = cateto oposto ÷ hipotenusa.
                </div>
              </div>
            )}

            {passo === 2 && (
              <div className="grid w-full max-w-[480px] gap-3 text-center">
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {dificuldades.map(({ valor, titulo, descricao, icon: Icon, estilo }) => (
                    <li key={valor} className={`grid content-center gap-1 rounded-xl px-2 py-3 text-white shadow-md ${estilo}`}>
                      <span className="flex items-center justify-center gap-1 text-sm font-semibold">
                        <Icon aria-hidden="true" className="size-4" /> {valor}
                      </span>
                      <strong className="text-xs">{titulo}</strong>
                      <span className="text-[10px] leading-tight">{descricao}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-slate-700">Esqueceu? O card volta logo. Foi fácil? Ele demora mais para voltar.</p>
              </div>
            )}
          </div>

          <div className="grid gap-2">
            <DialogTitle ref={titulo} tabIndex={-1} className="text-xl font-bold outline-none sm:text-2xl">
              {tituloPasso}
            </DialogTitle>
            <DialogDescription className="text-sm leading-snug text-slate-600 sm:text-base">
              {descricao}
            </DialogDescription>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2" aria-hidden="true">
              {passos.map(({ titulo }, indice) => (
                <span key={titulo} className={`h-2 rounded-full ${indice === passo ? "w-6 bg-violet-700" : indice < passo ? "w-2 bg-violet-700" : "w-2 bg-violet-200"}`} />
              ))}
            </div>
            <div className="ml-auto flex flex-wrap justify-end gap-2">
              {passo > 0 && (
                <Button type="button" variant="outline" className="h-11 border-violet-200 px-5 sm:px-7" onClick={() => irParaPasso(passo - 1)}>
                  Voltar
                </Button>
              )}
              <Button
                type="button"
                className="h-11 bg-violet-700 px-5 text-white hover:bg-violet-800 sm:px-7"
                onClick={() => ultimoPasso ? fechar() : irParaPasso(passo + 1)}
              >
                {ultimoPasso ? "Começar a estudar" : "Próximo"}
              </Button>
            </div>
          </div>
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  );
}
