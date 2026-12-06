import type { ResultadoParcialJogador } from "@/utils/premiacao/apurar-votos-categorias";

interface CardPosicaoSelecaoProps {
  titulo: string;
  jogador?: ResultadoParcialJogador;
  carregando?: boolean;
}

export function CardPosicaoSelecao({
  titulo,
  jogador,
  carregando = false,
}: CardPosicaoSelecaoProps) {
  return (
    <div className="flex min-w-0 flex-col items-center gap-2 rounded-lg border bg-background p-3 text-center">
      <p className="text-xs font-semibold text-muted-foreground">{titulo}</p>

      {carregando ? (
        <div className="size-14 animate-pulse rounded-full bg-muted" />
      ) : jogador?.fotoUrl ? (
        <img
          src={jogador.fotoUrl}
          alt={jogador.nome}
          className="size-14 rounded-full object-cover"
        />
      ) : (
        <div className="flex size-14 items-center justify-center rounded-full bg-muted text-sm font-bold text-muted-foreground">
          {jogador?.nome ? jogador.nome.substring(0, 2).toUpperCase() : "—"}
        </div>
      )}

      <div className="min-w-0 w-full">
        <p className="truncate text-sm font-semibold">
          {carregando ? "Carregando..." : (jogador?.nome ?? "Sem votos")}
        </p>

        <p className="text-xs text-muted-foreground">
          {!carregando && jogador ? `${jogador.quantidadeVotos} votos` : ""}
        </p>
      </div>
    </div>
  );
}
