import { DeckCard, type Baralho } from "./deck-card";

const baralhos: Baralho[] = [
  {
    id: 1,
    titulo: "Minhas Fórmulas Importantes",
    descricao: "Resumo das fórmulas que sempre esqueço para o IFRN",
    quantidade_cards: 3,
    criado_por_mim: true,
    compartilhado_forum: false,
    curtidas: 0,
  },
  {
    id: 2,
    titulo: "Ângulos Notáveis - Tabela Decorada",
    descricao: "Valores de seno, cosseno e tangente para 30°, 45° e 60°",
    quantidade_cards: 3,
    criado_por_mim: true,
    compartilhado_forum: true,
    curtidas: 12,
  },
];

export function MeusBaralhos() {
  return (
    <section className="w-full">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-slate-950">
          Meus Baralhos Pessoais
        </h2>

        <p className="text-sm text-slate-500">
          Baralhos criados por você ou copiados do fórum
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {baralhos.map((baralho) => (
          <DeckCard key={baralho.id} baralho={baralho} />
        ))}
      </div>
    </section>
  );
}
