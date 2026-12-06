import type { JogadorResumoPremiacao } from "@/types/jogadores/JogadorResumo";
import type { VotoPremiacao } from "@/types/premiacao/VotosPremiacao";

export interface ResultadoParcialJogador {
  jogadorId: string;
  nome: string;
  fotoUrl: string | null;
  partidas: number;
  partidasTemporada: number;
  quantidadeVotos: number;
  percentual: number;
}

export interface ResultadoParcialCategoria {
  categoriaId: string;
  totalVotos: number;
  jogadores: ResultadoParcialJogador[];
  lideres: string[];
}

export function apurarVotosCategorias(
  votos: VotoPremiacao[],
  jogadoresResumo: JogadorResumoPremiacao[],
): ResultadoParcialCategoria[] {
  const resumoPorJogador = new Map(
    jogadoresResumo.map((jogador) => [jogador.id, jogador]),
  );

  const votosPorCategoria = new Map<string, Map<string, number>>();

  votos.forEach((voto) => {
    Object.entries(voto.votosCategorias ?? {}).forEach(
      ([categoriaId, jogadorId]) => {
        if (!votosPorCategoria.has(categoriaId)) {
          votosPorCategoria.set(categoriaId, new Map());
        }

        const votosPorJogador = votosPorCategoria.get(categoriaId)!;

        votosPorJogador.set(
          jogadorId,
          (votosPorJogador.get(jogadorId) ?? 0) + 1,
        );
      },
    );
  });

  return Array.from(votosPorCategoria.entries()).map(
    ([categoriaId, votosPorJogador]) => {
      const totalVotos = Array.from(votosPorJogador.values()).reduce(
        (total, quantidade) => total + quantidade,
        0,
      );

      const jogadores: ResultadoParcialJogador[] = Array.from(
        votosPorJogador.entries(),
      )
        .map(([jogadorId, quantidadeVotos]) => {
          const resumo = resumoPorJogador.get(jogadorId);

          return {
            jogadorId,
            nome: resumo?.nome ?? "Jogador não encontrado",
            fotoUrl: resumo?.fotoUrl ?? null,
            partidas: resumo?.partidas ?? 0,
            partidasTemporada: resumo?.partidasTemporada ?? 0,
            quantidadeVotos,
            percentual: (quantidadeVotos / totalVotos) * 100,
          };
        })
        .sort((a, b) => b.quantidadeVotos - a.quantidadeVotos);

      // 1º critério: maior quantidade de votos
      const maiorQuantidadeVotos = jogadores[0]?.quantidadeVotos ?? 0;

      const candidatosLideranca = jogadores.filter(
        (jogador) => jogador.quantidadeVotos === maiorQuantidadeVotos,
      );

      // 2º critério: mais partidas na temporada
      const maiorQuantidadePartidasTemporada = Math.max(
        ...candidatosLideranca.map((jogador) => jogador.partidasTemporada),
      );

      const candidatosAposTemporada = candidatosLideranca.filter(
        (jogador) =>
          (resumoPorJogador.get(jogador.jogadorId)?.partidasTemporada ?? 0) ===
          maiorQuantidadePartidasTemporada,
      );

      // 3º critério: mais partidas no total
      const maiorQuantidadePartidas = Math.max(
        ...candidatosAposTemporada.map(
          (jogador) => resumoPorJogador.get(jogador.jogadorId)?.partidas ?? 0,
        ),
      );

      const lideres = candidatosAposTemporada
        .filter(
          (jogador) =>
            (resumoPorJogador.get(jogador.jogadorId)?.partidas ?? 0) ===
            maiorQuantidadePartidas,
        )
        .map((jogador) => jogador.jogadorId);

      return {
        categoriaId,
        totalVotos,
        jogadores,
        lideres,
      };
    },
  );
}
