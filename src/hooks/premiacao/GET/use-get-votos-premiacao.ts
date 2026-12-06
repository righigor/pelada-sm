import { useQuery } from "@tanstack/react-query";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/firebase/config";
import type { VotoPremiacao } from "@/types/premiacao/VotosPremiacao";

export function useGetVotosPremiacao(premiacaoId: string | undefined) {
  return useQuery({
    queryKey: ["votos_premiacao", premiacaoId],
    queryFn: async (): Promise<VotoPremiacao[]> => {
      if (!premiacaoId) return [];

      const votosRef = collection(db, "premiacoes", premiacaoId, "votos");

      const snapshot = await getDocs(votosRef);

      return snapshot.docs.map((documento) => ({
        ...documento.data(),
        id: documento.id,
      })) as VotoPremiacao[];
    },
    enabled: !!premiacaoId,
    staleTime: 0,
  });
}
