import { Trophy } from "lucide-react";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

export function PremiacaoFinalizada() {
  return (
    <main className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <Trophy className="size-12 text-muted-foreground" />
      <h1 className="text-2xl font-bold">Votação finalizada!</h1>
      <p className="text-muted-foreground">
        Esta votação não está mais recebendo participações.
      </p>
      <Button asChild>
        <Link to="/premiacoes">Ver premiações</Link>
      </Button>
    </main>
  );
}
