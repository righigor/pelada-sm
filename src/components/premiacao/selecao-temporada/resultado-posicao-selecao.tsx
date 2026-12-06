import { useState } from "react";
import { ChevronLeft, ChevronRight, Trophy } from "lucide-react";

import { Button } from "@/components/ui/button";

import type {
  PosicaoSelecaoTemporada,
  ResultadoParcialSelecaoTemporada,
} from "@/utils/premiacao/apuracao-votos-selecao-temporada";

import { GraficoVotosPosicao } from "./grafico-votos-posicao";

interface ResultadoPosicaoSelecaoProps {
  resultado: ResultadoParcialSelecaoTemporada;
}

const POSICOES: {
  chave: PosicaoSelecaoTemporada;
  titulo: string;
}[] = [
  { chave: "goleiro", titulo: "Goleiro" },
  { chave: "fixo", titulo: "Fixo" },
  { chave: "alaEsquerdo", titulo: "Ala esquerdo" },
  { chave: "alaDireito", titulo: "Ala direito" },
  { chave: "pivo", titulo: "Pivô" },
];

export function ResultadoPosicaoSelecao({
  resultado,
}: ResultadoPosicaoSelecaoProps) {
  const [indicePosicao, setIndicePosicao] = useState(0);

  const posicaoAtual = POSICOES[indicePosicao];
  const resultadoPosicao = resultado.posicoes[posicaoAtual.chave];

  const irParaAnterior = () => {
    setIndicePosicao((atual) =>
      atual === 0 ? POSICOES.length - 1 : atual - 1,
    );
  };

  const irParaProxima = () => {
    setIndicePosicao((atual) =>
      atual === POSICOES.length - 1 ? 0 : atual + 1,
    );
  };

  const lideres = new Set(resultadoPosicao.lideres);

  return (
    <section className="space-y-5 border-t pt-5">
      <div className="flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={irParaAnterior}
          aria-label="Posição anterior"
        >
          <ChevronLeft className="size-4" />
        </Button>

        <div className="min-w-0 text-center">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Resultado por posição
          </p>

          <h3 className="text-xl font-bold">{posicaoAtual.titulo}</h3>

          <p className="text-xs text-muted-foreground">
            {indicePosicao + 1} de {POSICOES.length}
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={irParaProxima}
          aria-label="Próxima posição"
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>

      <div className="flex justify-center gap-1.5">
        {POSICOES.map((posicao, indice) => (
          <button
            key={posicao.chave}
            type="button"
            onClick={() => setIndicePosicao(indice)}
            aria-label={`Ver resultado de ${posicao.titulo}`}
            aria-pressed={indice === indicePosicao}
            className={`h-1.5 rounded-full transition-all ${
              indice === indicePosicao
                ? "w-8 bg-primary"
                : "w-4 bg-muted-foreground/30 hover:bg-muted-foreground/50"
            }`}
          />
        ))}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold">Votos por jogador</h4>

          <span className="text-xs text-muted-foreground">
            {resultadoPosicao.totalVotos} votos
          </span>
        </div>

        {resultadoPosicao.jogadores.length > 0 ? (
          <div className="space-y-3">
            {resultadoPosicao.jogadores.map((jogador) => {
              const ehLider = lideres.has(jogador.jogadorId);

              return (
                <div
                  key={jogador.jogadorId}
                  className={`flex items-center gap-3 rounded-lg border p-3 ${
                    ehLider ? "border-primary/40 bg-primary/5" : "bg-background"
                  }`}
                >
                  <div className="size-11 shrink-0 overflow-hidden rounded-full bg-muted">
                    {jogador.fotoUrl ? (
                      <img
                        src={jogador.fotoUrl}
                        alt={jogador.nome}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs font-bold">
                        {jogador.nome.substring(0, 2).toUpperCase()}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold">
                        {jogador.nome}
                      </p>

                      {ehLider && (
                        <Trophy className="size-4 shrink-0 text-primary" />
                      )}
                    </div>

                    <p className="text-xs text-muted-foreground">
                      {jogador.quantidadeVotos} votos
                    </p>
                  </div>

                  <span className="text-sm font-semibold tabular-nums">
                    {jogador.percentual.toFixed(1)}%
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-8 text-center text-sm text-muted-foreground">
            Ainda não existem votos para esta posição.
          </div>
        )}
      </div>

      <GraficoVotosPosicao resultado={resultadoPosicao} />
    </section>
  );
}
