import type {
  JogadorPremiado,
  SelecaoDaTemporada,
} from "@/types/premiacao/Resultado";

import type { ResultadoParcialSelecaoTemporada } from "@/utils/premiacao/apuracao-votos-selecao-temporada";

const POSICOES = [
  "goleiro",
  "fixo",
  "alaEsquerdo",
  "alaDireito",
  "pivo",
] as const;

export function montarSelecaoDaTemporada(
  resultado: ResultadoParcialSelecaoTemporada,
): SelecaoDaTemporada | null {
  const selecao = {} as SelecaoDaTemporada;

  for (const posicao of POSICOES) {
    const resultadoPosicao = resultado.posicoes[posicao];

    // Não permite finalizar com empate ou sem votos.
    if (resultadoPosicao.lideres.length !== 1) {
      return null;
    }

    const jogadorId = resultadoPosicao.lideres[0];

    const jogador = resultadoPosicao.jogadores.find(
      (j) => j.jogadorId === jogadorId,
    );

    if (!jogador) {
      return null;
    }

    const jogadorPremiado: JogadorPremiado = {
      id: jogador.jogadorId,
      nome: jogador.nome,
      fotoUrl: jogador.fotoUrl,
    };

    selecao[posicao] = jogadorPremiado;
  }

  return selecao;
}
