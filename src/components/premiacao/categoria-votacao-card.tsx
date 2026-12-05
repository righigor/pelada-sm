import { useState } from "react";
import { Check } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import AvatarLoad from "../avatar-load";

export interface JogadorOpcao {
  id: string;
  nome: string;
  fotoUrl: string | null;
}

interface CategoriaVotacaoCardProps {
  categoriaId: string;
  nome: string;
  descricao: string;
  jogadores: JogadorOpcao[];
  jogadorSelecionado?: JogadorOpcao;
  onSelectJogador: (categoriaId: string, jogador: JogadorOpcao) => void;
}

export function CategoriaVotacaoCard({
  categoriaId,
  nome,
  descricao,
  jogadores,
  jogadorSelecionado,
  onSelectJogador,
}: CategoriaVotacaoCardProps) {
  const [dialogAberto, setDialogAberto] = useState(false);

  function selecionarJogador(jogador: JogadorOpcao) {
    onSelectJogador(categoriaId, jogador);
    setDialogAberto(false);
  }

  return (
    <section className="space-y-3">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold">{nome}</h2>
        <p className="text-sm text-muted-foreground">{descricao}</p>
      </div>

      <Dialog open={dialogAberto} onOpenChange={setDialogAberto}>
        <DialogTrigger asChild>
          <button
            type="button"
            className="flex w-full flex-col items-center gap-4 rounded-xl border p-8 text-center transition-colors hover:border-primary/50 hover:bg-muted/40"
          >
            <AvatarLoad
              jogador={jogadorSelecionado ?? null}
              avatarSizeClasses="size-50 sm:size-54"
            />

            <div className="space-y-1">
              <p className="font-semibold">
                {jogadorSelecionado?.nome ?? "Escolher jogador"}
              </p>

              <p className="text-xs text-muted-foreground">
                {jogadorSelecionado
                  ? "Toque para trocar o jogador"
                  : "Toque para escolher um jogador"}
              </p>
            </div>
          </button>
        </DialogTrigger>

        <DialogContent className="flex max-h-[80dvh] flex-col sm:max-w-md">
          <DialogHeader className="shrink-0">
            <DialogTitle>Escolher jogador</DialogTitle>
            <DialogDescription>
              Selecione quem merece o prêmio de {nome}.
            </DialogDescription>
          </DialogHeader>

          <div className="min-h-0 flex-1 overflow-y-auto">
            {jogadores.length === 0 ? (
              <p className="py-4 text-center text-sm text-muted-foreground">
                Nenhum jogador disponível.
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {jogadores.map((jogador) => (
                  <button
                    key={jogador.id}
                    type="button"
                    onClick={() => selecionarJogador(jogador)}
                    className={`flex items-center justify-between rounded-lg border p-3 text-left transition-colors ${
                      jogadorSelecionado?.id === jogador.id
                        ? "border-primary bg-primary/10"
                        : "border-border hover:bg-accent"
                    }`}
                  >
                    <span className="text-sm font-medium">{jogador.nome}</span>

                    {jogadorSelecionado?.id === jogador.id && (
                      <Check className="size-4 text-primary" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
