import { Link } from "react-router-dom";
import { Button } from "../ui/button";

export function PremiacaoSemCategorias() {
  return (
    <main className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-lg font-semibold">
        Esta premiação não possui categorias para votação.
      </p>
      <Button asChild variant="outline">
        <Link to="/premiacoes">Voltar para premiações</Link>
      </Button>
    </main>
  );
}
