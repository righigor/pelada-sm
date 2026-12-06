import { db } from "@/firebase/config";
import type { TrofeuJogador } from "@/types/premiacao/Trofeu";
import { useQuery } from "@tanstack/react-query";
import { collection, getDocs } from "firebase/firestore";

export function useGetPremiosJogador(jogadorId: string | undefined) {
  return useQuery<TrofeuJogador[]>({
    queryKey: ["premios_jogador", jogadorId],
    queryFn: async () => {
      if (!jogadorId) return [];

      const trofeusRef = collection(db, "jogadores", jogadorId, "trofeus");

      const querySnapshot = await getDocs(trofeusRef);

      const trofeus = querySnapshot.docs.map((documento) => ({
        ...documento.data(),
        id: documento.id,
      })) as TrofeuJogador[];

      return trofeus.sort((a, b) =>
        b.dataFinalizacao.localeCompare(a.dataFinalizacao),
      );
    },
    enabled: !!jogadorId,
  });
}
