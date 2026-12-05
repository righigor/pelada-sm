import { Link } from "react-router-dom";
import { Button } from "../ui/button";

export function PremiacaoSemJogadores() {
  return (
    <main className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-lg font-semibold">
        Não há jogadores ativos disponíveis para votação.
      </p>
      <Button asChild variant="outline">
        <Link to="/premiacoes">Voltar para premiações</Link>
      </Button>
    </main>
  );
}
