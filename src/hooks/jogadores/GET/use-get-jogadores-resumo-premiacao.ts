import { useQuery } from "@tanstack/react-query";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/firebase/config";
import type { JogadorResumoPremiacao } from "@/types/jogadores/JogadorResumo";

export function useGetJogadoresResumoPremiacao(temporada: string | undefined) {
  return useQuery({
    queryKey: ["jogadores_resumo_premiacao", temporada],
    queryFn: async (): Promise<JogadorResumoPremiacao[]> => {
      if (!temporada) return [];

      const snapshot = await getDocs(collection(db, "jogadores"));

      return snapshot.docs.map((documento) => {
        const data = documento.data();

        return {
          id: documento.id,
          nome: data.nome ?? "",
          fotoUrl: data.fotoUrl ?? null,
          partidas: data.stats?.partidas ?? 0,
          partidasTemporada: data.stats?.temporadas?.[temporada]?.partidas ?? 0,
        };
      });
    },
    enabled: !!temporada,
    staleTime: 0,
  });
}
