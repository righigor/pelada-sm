import type { ResultadoParcialSelecaoTemporada } from "@/utils/premiacao/apuracao-votos-selecao-temporada";

import { CardPosicaoSelecao } from "./card-posicao-selecao";

interface ResumoSelecaoTemporadaProps {
  resultado: ResultadoParcialSelecaoTemporada;
}

const POSICOES = [
  { chave: "goleiro", titulo: "Goleiro" },
  { chave: "fixo", titulo: "Fixo" },
  { chave: "alaEsquerdo", titulo: "Ala esquerdo" },
  { chave: "alaDireito", titulo: "Ala direito" },
  { chave: "pivo", titulo: "Pivô" },
] as const;

export function ResumoSelecaoTemporada({
  resultado,
}: ResumoSelecaoTemporadaProps) {
  return (
    <section className="space-y-4">
      <div className="rounded-lg border bg-muted/40 p-4">
        <p className="text-sm text-muted-foreground">
          Total de votos na Seleção da Temporada
        </p>

        <p className="text-3xl font-bold tabular-nums">
          {resultado.totalVotos}
        </p>
      </div>

      <div className="space-y-3">
        <h3 className="font-semibold">Líderes por posição</h3>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {POSICOES.map((posicao) => {
            const resultadoPosicao = resultado.posicoes[posicao.chave];

            const lider = resultadoPosicao.jogadores.find((jogador) =>
              resultadoPosicao.lideres.includes(jogador.jogadorId),
            );

            return (
              <CardPosicaoSelecao
                key={posicao.chave}
                titulo={posicao.titulo}
                jogador={
                  resultadoPosicao.lideres.length === 1 ? lider : undefined
                }
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
