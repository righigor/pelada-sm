import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import AvatarLoad from "../avatar-load";
import type { JogadorOpcao } from "./categoria-votacao-card";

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

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Escolher {nome}</DialogTitle>
          <DialogDescription>
            Selecione o jogador para essa posição.
          </DialogDescription>
        </DialogHeader>

        <Command>
          <CommandInput placeholder="Buscar jogador..." />
          <CommandList>
            <CommandEmpty>Nenhum jogador encontrado.</CommandEmpty>

            {jogadores.map((jogador) => (
              <CommandItem
                key={jogador.id}
                value={`${jogador.nome} ${jogador.id}`}
                onSelect={() => selecionarJogador(jogador)}
                className="cursor-pointer"
              >
                <Avatar className="size-10 rounded-md">
                  <AvatarImage
                    src={jogador.fotoUrl ?? undefined}
                    alt={jogador.nome}
                  />
                  <AvatarFallback>
                    {jogador.nome.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>

                <span>{jogador.nome}</span>
              </CommandItem>
            ))}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
