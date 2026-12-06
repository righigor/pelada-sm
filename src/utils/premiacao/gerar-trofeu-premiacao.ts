import type {
  PremiacaoEdicao,
  ResultadoPremio,
  SelecaoDaTemporada,
} from "@/types/premiacao/Resultado";

import type {
  TrofeuJogador,
  TrofeuCategoria,
  TrofeuSelecaoTemporada,
  PosicaoSelecaoTemporada,
} from "@/types/premiacao/Trofeu";

interface GerarTrofeusPremiacaoProps {
  premiacao: PremiacaoEdicao;
  valoresFinais: Record<string, ResultadoPremio>;
  selecaoDaTemporada?: SelecaoDaTemporada;
  dataFinalizacao: string;
}

const POSICOES: PosicaoSelecaoTemporada[] = [
  "goleiro",
  "fixo",
  "alaEsquerdo",
  "alaDireito",
  "pivo",
];

export function gerarTrofeusPremiacao({
  premiacao,
  valoresFinais,
  selecaoDaTemporada,
  dataFinalizacao,
}: GerarTrofeusPremiacaoProps): TrofeuJogador[] {
  const trofeusCategorias: TrofeuCategoria[] = premiacao.categorias.flatMap(
    (categoria) => {
      const resultado = valoresFinais[categoria.idCategoria];

      if (!resultado) return [];

      return [
        {
          id: `${premiacao.id}_${categoria.idCategoria}`,
          idPremiacao: premiacao.id,
          nomeEdicao: premiacao.nome,
          jogador: {
            id: resultado.vencedorId,
            nome: resultado.vencedorNome,
            fotoUrl: resultado.vencedorFotoUrl,
          },
          dataFinalizacao,
          tipo: "CATEGORIA",
          idCategoria: categoria.idCategoria,
          nomeCategoria: categoria.nome,
          detalhes: resultado.detalhes,
        },
      ];
    },
  );

  const trofeusSelecao: TrofeuSelecaoTemporada[] = selecaoDaTemporada
    ? POSICOES.map((posicao) => ({
        id: `${premiacao.id}_selecao_${posicao}`,
        idPremiacao: premiacao.id,
        nomeEdicao: premiacao.nome,
        jogador: selecaoDaTemporada[posicao],
        dataFinalizacao,
        tipo: "SELECAO_TEMPORADA",
        nomeCategoria: "Seleção da Temporada",
        posicao,
      }))
    : [];

  return [...trofeusCategorias, ...trofeusSelecao];
}
