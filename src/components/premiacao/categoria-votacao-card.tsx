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

        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Escolher jogador</DialogTitle>
            <DialogDescription>
              Selecione quem merece o prêmio de {nome}.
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
    </section>
  );
}
