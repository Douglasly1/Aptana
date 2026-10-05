import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Flame,
  RotateCcw,
  Trophy,
  TriangleAlert,
  Zap,
} from "lucide-react";
import { useNavigate, useParams } from "react-router";

import { Button } from "../../../@/components/ui/button";
import { dadosTurmas } from "./student-tabs/dashboard-estudante-data";

type Etapa = "pergunta" | "resposta" | "conclusao";

const dificuldades = [
  {
    valor: 1,
    titulo: "De novo",
    descricao: "Esqueci",
    icon: RotateCcw,
    estilo: "bg-red-500 hover:bg-red-600",
  },
  {
    valor: 2,
    titulo: "Difícil",
    descricao: "Lembrei com dificuldade",
    icon: TriangleAlert,
    estilo: "bg-orange-500 hover:bg-orange-600",
  },
  {
    valor: 3,
    titulo: "Bom",
    descricao: "Lembrei",
    icon: CheckCircle2,
    estilo: "bg-emerald-500 hover:bg-emerald-600",
  },
  {
    valor: 4,
    titulo: "Fácil",
    descricao: "Não vou esquecer",
    icon: Zap,
    estilo: "bg-violet-700 hover:bg-violet-800",
  },
] as const;

export default function EstudarBaralho() {
  const navigate = useNavigate();
  const { baralhoId } = useParams();
  const inicio = useRef(0);
  const [indice, setIndice] = useState(0);
  const [etapa, setEtapa] = useState<Etapa>("pergunta");
  const [acertos, setAcertos] = useState(0);
  const [minutos, setMinutos] = useState(1);

  const baralho = useMemo(
    () =>
      dadosTurmas
        .flatMap((turma) => turma.pastas)
        .flatMap((pasta) => pasta.baralhos)
        .find((item) => item.id === Number(baralhoId)),
    [baralhoId],
  );

  const responder = useCallback(
    (dificuldade: number) => {
      if (!baralho || etapa !== "resposta") return;

      if (dificuldade >= 3) setAcertos((total) => total + 1);

      if (indice === baralho.cards.length - 1) {
        setMinutos(
          Math.max(1, Math.round((Date.now() - inicio.current) / 60_000)),
        );
        setEtapa("conclusao");
        return;
      }

      setIndice((atual) => atual + 1);
      setEtapa("pergunta");
    },
    [baralho, etapa, indice],
  );

  useEffect(() => {
    inicio.current = Date.now();
  }, []);

  useEffect(() => {
    function aoPressionarTecla(evento: KeyboardEvent) {
      if (evento.code === "Space" && etapa === "pergunta") {
        evento.preventDefault();
        setEtapa("resposta");
      }

      const dificuldade = Number(evento.key);
      if (etapa === "resposta" && dificuldade >= 1 && dificuldade <= 4) {
        responder(dificuldade);
      }
    }

    window.addEventListener("keydown", aoPressionarTecla);
    return () => window.removeEventListener("keydown", aoPressionarTecla);
  }, [etapa, responder]);

  if (!baralho || baralho.cards.length === 0) {
    return (
      <main className="grid place-items-center p-6">
        <section className="rounded-2xl bg-white p-8 text-center shadow-lg">
          <h1 className="text-xl font-semibold">Baralho não encontrado</h1>
          <Button
            className="mt-5"
            onClick={() => navigate("/dashboard-estudante")}
          >
            Voltar às disciplinas
          </Button>
        </section>
      </main>
    );
  }

  const card = baralho.cards[indice];
  const concluidos = etapa === "conclusao" ? baralho.cards.length : indice;
  const progresso = (concluidos / baralho.cards.length) * 100;
  const aproveitamento = Math.round((acertos / baralho.cards.length) * 100);

  function voltarCard() {
    if (indice === 0) return;
    setIndice((atual) => atual - 1);
    setEtapa("pergunta");
  }

  return (
    <div className="w-full">
      <header className="bg-[#8000e5] text-white">
        <div className="mx-auto max-w-6xl px-4 pb-3 pt-4 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="secondary"
                className="h-9 gap-2 bg-white text-slate-800 hover:bg-violet-50"
                onClick={() => navigate("/dashboard-estudante")}
              >
                <ArrowLeft className="size-4" />
                Voltar
              </Button>
              <img
                src="/Aptana_branco.png"
                alt="Aptana"
                className="size-9 rounded-md bg-white object-contain"
              />
              <span>
                <strong className="block text-sm font-medium">
                  {baralho.nome}
                </strong>
                <span className="block text-xs text-violet-200">
                  {etapa === "conclusao"
                    ? "Baralho concluído"
                    : `Card ${indice + 1} de ${baralho.cards.length}`}
                </span>
              </span>
            </div>

            <div className="hidden text-right sm:block">
              <span className="block text-xs text-violet-300">Progresso</span>
              <span
                className="flex gap-1"
                aria-label={`${concluidos} cards concluídos`}
              >
                {baralho.cards.map((item, posicao) => (
                  <span
                    key={item.id}
                    className={`size-2 rounded-full transition-colors duration-300 ${
                      etapa === "conclusao"
                        ? "bg-emerald-300"
                        : posicao < indice
                          ? "bg-white"
                          : "bg-violet-400"
                    }`}
                  />
                ))}
              </span>
            </div>
          </div>
          <div
            className="mt-3 h-1.5 overflow-hidden rounded-full bg-violet-500"
            role="progressbar"
            aria-label="Progresso do baralho"
            aria-valuemin={0}
            aria-valuemax={baralho.cards.length}
            aria-valuenow={concluidos}
          >
            <div
              className="h-full rounded-full bg-[#ffbf33] transition-[width] duration-300 ease-out"
              style={{ width: `${progresso}%` }}
            />
          </div>
        </div>
      </header>

      <main className="flex w-full flex-col items-center px-4 py-12 sm:py-20">
        {etapa === "conclusao" ? (
          <>
            <section className="w-full max-w-xl rounded-2xl border border-violet-200 bg-white px-6 py-10 text-center shadow-xl sm:px-10">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-amber-400 text-amber-900">
                <Trophy className="size-8" />
              </span>
              <h1 className="mt-4 text-2xl font-bold">Mandou bem! 🎉</h1>
              <p className="mt-3 text-sm text-slate-500">
                Você concluiu o baralho de {baralho.nome}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-violet-50 p-5 sm:grid-cols-4">
                <Resumo
                  valor={baralho.cards.length}
                  legenda="cards estudados"
                  cor="text-violet-700"
                />
                <Resumo
                  valor={`${minutos} min`}
                  legenda="tempo de estudo"
                  cor="text-emerald-600"
                />
                <Resumo
                  valor={`${aproveitamento}%`}
                  legenda="aproveitamento"
                  cor="text-orange-500"
                />
                <Resumo
                  valor="7"
                  legenda="dias seguidos"
                  cor="text-violet-700"
                  icon={<Flame className="size-4 text-orange-500" />}
                />
              </div>
            </section>
            <div className="mt-8  flex flex-wrap justify-center gap-3">
              <Button
                variant="outline"
                className="bg-white h-[45px] rounded-full p-3 w-[200px]"
                onClick={() => navigate("/dashboard-estudante?tab=baralhos")}
              >
                Estudar outro baralho
              </Button>
              <Button
                className=" flex h-[45px] w-[200px] rounded-full bg-violet-700 text-white hover:bg-violet-800"
                onClick={() => navigate("/dashboard-estudante")}
              >
                Voltar às Disciplinas
              </Button>
            </div>
          </>
        ) : (
          <>
            <section className="w-full max-w-xl rounded-2xl border border-violet-200 bg-white p-6 text-center shadow-2xl sm:p-10">
              <span className="inline-flex rounded-full bg-violet-100 px-4 py-2 text-xs font-semibold uppercase text-violet-700">
                Pergunta
              </span>
              <p className="mt-5 rounded-lg bg-[#f1eef9] px-5 py-6 text-sm">
                {card.frente}
              </p>

              {etapa === "pergunta" ? (
                <>
                  <Button
                    className="mt-6 min-w-48 rounded-full bg-violet-700 text-white hover:bg-violet-800"
                    onClick={() => setEtapa("resposta")}
                  >
                    Mostrar Resposta
                  </Button>
                  <p className="mt-4 text-xs text-slate-500">
                    Ou pressione Espaço para revelar
                  </p>
                </>
              ) : (
                <>
                  <span className="mt-5 inline-flex rounded-full bg-emerald-100 px-4 py-2 text-xs font-semibold uppercase text-emerald-700">
                    Resposta
                  </span>
                  <p className="mt-3 rounded-lg border border-violet-200 bg-violet-100 px-5 py-6 text-sm text-violet-950">
                    {card.verso}
                  </p>
                </>
              )}
            </section>

            {etapa === "resposta" && (
              <section className="mt-7 text-center">
                <h2 className="text-sm font-medium">Como você se saiu?</h2>
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {dificuldades.map((opcao) => {
                    const Icon = opcao.icon;
                    return (
                      <button
                        key={opcao.valor}
                        type="button"
                        onClick={() => responder(opcao.valor)}
                        className={`min-h-20 min-w-28 rounded-xl px-3 py-3 text-white shadow-md transition ${opcao.estilo}`}
                      >
                        <span className="flex items-center justify-center gap-1 text-sm font-semibold">
                          <Icon className="size-4" /> {opcao.valor}
                        </span>
                        <strong className="mt-1 block text-xs">
                          {opcao.titulo}
                        </strong>
                        <span className="block text-[10px]">
                          {opcao.descricao}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-3 text-xs text-slate-500">
                  Use as teclas 1–4 para responder rapidamente
                </p>
                <button
                  type="button"
                  className="mt-2 text-xs font-medium text-violet-700 hover:underline"
                  onClick={() => setEtapa("pergunta")}
                >
                  ↻ Virei o card sem querer
                </button>
              </section>
            )}

            <div className="mt-8 grid w-1/2 max-w-xl grid-cols-3 items-center text-xs text-slate-500">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={indice === 0}
                onClick={voltarCard}
                className="justify-self-start bg-white"
              >
                <ArrowLeft className="size-3" />
                Card anterior
              </Button>

              <span className="justify-self-center whitespace-nowrap">
                {indice} de {baralho.cards.length} estudados
              </span>

              <div />
            </div>
          </>
        )}
      </main>
    </div>
  );
}

function Resumo({
  valor,
  legenda,
  cor,
  icon,
}: {
  valor: string | number;
  legenda: string;
  cor: string;
  icon?: React.ReactNode;
}) {
  return (
    <div>
      <strong
        className={`flex items-center justify-center gap-1 text-lg ${cor}`}
      >
        {icon}
        {valor}
      </strong>
      <span className="block text-[10px] text-slate-500">{legenda}</span>
    </div>
  );
}
