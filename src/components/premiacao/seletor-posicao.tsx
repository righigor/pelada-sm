import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import AvatarLoad from "../avatar-load";
import type { JogadorOpcao } from "./categoria-votacao-card";
import { Check } from "lucide-react";

interface PosicaoProps {
  nome: string;
  descricao: string;
  jogadorSelecionado: JogadorOpcao | null;
  jogadores: JogadorOpcao[];
  onSelect: (jogador: JogadorOpcao) => void;
}

export function SeletorPosicao({
  nome,
  jogadorSelecionado,
  descricao,
  jogadores,
  onSelect,
}: PosicaoProps) {
  const [dialogAberto, setDialogAberto] = useState(false);

  function selecionarJogador(jogador: JogadorOpcao) {
    onSelect(jogador);
    setDialogAberto(false);
  }

  return (
    <Dialog open={dialogAberto} onOpenChange={setDialogAberto}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="flex w-32 flex-col items-center gap-2 rounded-xl border border-white/20 bg-black/20 p-3 transition-colors hover:bg-black/30 sm:w-36"
        >
          <AvatarLoad
            jogador={jogadorSelecionado}
            avatarSizeClasses="size-14 sm:size-16"
          />

          <div className="flex flex-col items-center gap-1">
            <span className="max-w-full truncate text-xs font-medium text-white">
              {jogadorSelecionado?.nome ?? nome}
            </span>

            <span className="rounded-full border border-white/30 bg-black/30 px-2 py-0.5 text-[10px] font-medium text-white">
              {descricao}
            </span>
          </div>

          <span className="text-xs text-white/70">
            {jogadorSelecionado ? "Trocar jogador" : "Selecionar"}
          </span>
        </button>
      </DialogTrigger>

      <DialogContent className="max-h-[80dvh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Escolher {nome}</DialogTitle>
          <DialogDescription>
            Selecione um jogador para essa posição.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-2 overflow-y-auto">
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
      </DialogContent>
    </Dialog>
  );
}
