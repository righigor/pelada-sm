import { useQueries } from "@tanstack/react-query";
import type { PremiacaoEdicao } from "@/types/premiacao/Resultado";
import { funcoesPremiacoes } from "@/utils/dicionario/funcoes-premiacoes";

export function useGetResultadosAutomaticosPremiacao(
  categorias: PremiacaoEdicao["categorias"],
) {
  const categoriasAutomaticas = categorias.filter(
    (categoria) =>
      categoria.tipoCalculo === "AUTOMATICO" && !!categoria.funcaoReferencia,
  );

  const queries = useQueries({
    queries: categoriasAutomaticas.map((categoria) => {
      const funcao = categoria.funcaoReferencia
        ? funcoesPremiacoes[categoria.funcaoReferencia]
        : undefined;

      return {
        queryKey: ["parcial_categoria", categoria.idCategoria],
        queryFn: async () => {
          if (!funcao) {
            throw new Error(
              `Função de premiação não encontrada: ${categoria.funcaoReferencia}`,
            );
          }

          return funcao();
        },
        enabled: !!funcao,
        staleTime: 1000 * 60 * 5,
      };
    }),
  });

  const resultados = Object.fromEntries(
    categoriasAutomaticas.map((categoria, index) => [
      categoria.idCategoria,
      queries[index].data ?? null,
    ]),
  );

  return {
    resultados,
    isLoading: queries.some((query) => query.isLoading),
    isError: queries.some((query) => query.isError),
  };
}
