import { CheckCircle2, RotateCcw, TriangleAlert, Zap } from "lucide-react";

export const dificuldades = [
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
