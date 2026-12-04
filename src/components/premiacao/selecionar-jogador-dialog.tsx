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
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { ReactNode } from "react";
import type { JogadorOpcao } from "./categoria-votacao-card";

interface SelecionarJogadorDialogProps {
  categoriaNome: string;
  jogadores: JogadorOpcao[];
  trigger: ReactNode;
  onSelect: (jogador: JogadorOpcao) => void;
}

export function SelecionarJogadorDialog({
  categoriaNome,
  jogadores,
  trigger,
  onSelect,
}: SelecionarJogadorDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Escolher jogador</DialogTitle>
          <DialogDescription>
            Selecione quem merece o prêmio de {categoriaNome}.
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
                onSelect={() => onSelect(jogador)}
                className="cursor-pointer"
              >
                <Avatar className="h-9 w-9">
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
