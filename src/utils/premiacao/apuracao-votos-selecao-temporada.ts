import type { JogadorResumoPremiacao } from "@/types/jogadores/JogadorResumo";
import type {
  SelecaoTemporadaVoto,
  VotoPremiacao,
} from "@/types/premiacao/VotosPremiacao";

import type { ResultadoParcialJogador } from "./apurar-votos-categorias";

export type PosicaoSelecaoTemporada = keyof SelecaoTemporadaVoto;

export interface ResultadoParcialPosicao {
  posicao: PosicaoSelecaoTemporada;
  totalVotos: number;
  jogadores: ResultadoParcialJogador[];
  lideres: string[];
}

export interface ResultadoParcialSelecaoTemporada {
  totalVotos: number;
  posicoes: Record<PosicaoSelecaoTemporada, ResultadoParcialPosicao>;
}

const POSICOES: PosicaoSelecaoTemporada[] = [
  "goleiro",
  "fixo",
  "alaEsquerdo",
  "alaDireito",
  "pivo",
];

export function apurarVotosSelecaoTemporada(
  votos: VotoPremiacao[],
  jogadoresResumo: JogadorResumoPremiacao[],
): ResultadoParcialSelecaoTemporada {
  const resumoPorJogador = new Map(
    jogadoresResumo.map((jogador) => [jogador.id, jogador]),
  );

  const votosPorPosicao = new Map<
    PosicaoSelecaoTemporada,
    Map<string, number>
  >();

  POSICOES.forEach((posicao) => {
    votosPorPosicao.set(posicao, new Map());
  });

  const votosSelecao = votos.filter((voto) => !!voto.selecaoTemporada);

  votosSelecao.forEach((voto) => {
    POSICOES.forEach((posicao) => {
      const jogadorId = voto.selecaoTemporada?.[posicao];

      if (!jogadorId) return;

      const votosPorJogador = votosPorPosicao.get(posicao)!;

      votosPorJogador.set(jogadorId, (votosPorJogador.get(jogadorId) ?? 0) + 1);
    });
  });

  const posicoes = {} as Record<
    PosicaoSelecaoTemporada,
    ResultadoParcialPosicao
  >;

  POSICOES.forEach((posicao) => {
    const votosPorJogador = votosPorPosicao.get(posicao)!;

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
          percentual: totalVotos ? (quantidadeVotos / totalVotos) * 100 : 0,
        };
      })
      .sort((a, b) => b.quantidadeVotos - a.quantidadeVotos);

    // 1º critério: maior quantidade de votos
    const maiorQuantidadeVotos = jogadores[0]?.quantidadeVotos ?? 0;

    const candidatosLideranca = jogadores.filter(
      (jogador) => jogador.quantidadeVotos === maiorQuantidadeVotos,
    );

    let lideres: string[] = [];

    if (candidatosLideranca.length > 0) {
      // 2º critério: mais partidas na temporada
      const maiorQuantidadePartidasTemporada = Math.max(
        ...candidatosLideranca.map((jogador) => jogador.partidasTemporada),
      );

      const candidatosAposTemporada = candidatosLideranca.filter(
        (jogador) =>
          jogador.partidasTemporada === maiorQuantidadePartidasTemporada,
      );

      // 3º critério: mais partidas no total
      const maiorQuantidadePartidas = Math.max(
        ...candidatosAposTemporada.map((jogador) => jogador.partidas),
      );

      lideres = candidatosAposTemporada
        .filter((jogador) => jogador.partidas === maiorQuantidadePartidas)
        .map((jogador) => jogador.jogadorId);
    }

    posicoes[posicao] = {
      posicao,
      totalVotos,
      jogadores,
      lideres,
    };
  });

  return {
    totalVotos: votosSelecao.length,
    posicoes,
  };
}
