
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ResultadoParcialSelecaoTemporada } from "@/utils/premiacao/apuracao-votos-selecao-temporada";
import { ResumoSelecaoTemporada } from "./resumo-selecao-temporada";
import { ResultadoPosicaoSelecao } from "./resultado-posicao-selecao";


interface DialogSelecaoTemporadaProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  resultado?: ResultadoParcialSelecaoTemporada;
  carregando?: boolean;
}

export function DialogSelecaoTemporada({
  open,
  onOpenChange,
  resultado,
  carregando = false,
}: DialogSelecaoTemporadaProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Seleção da Temporada</DialogTitle>
          <DialogDescription>
            Acompanhe os resultados parciais da votação para cada posição.
          </DialogDescription>
        </DialogHeader>

        {carregando ? (
          <div className="py-12 text-center text-sm text-muted-foreground">
            Carregando resultados da votação...
          </div>
        ) : resultado ? (
          <div className="space-y-6">
            <ResumoSelecaoTemporada resultado={resultado} />

            <ResultadoPosicaoSelecao resultado={resultado} />
          </div>
        ) : (
          <div className="py-12 text-center text-sm text-muted-foreground">
            Não foi possível carregar os resultados.
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
