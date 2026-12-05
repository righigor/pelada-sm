import { useMutation } from "@tanstack/react-query";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { toast } from "sonner";
import { db } from "@/firebase/config";
import type { CriarVotoPremiacaoInput } from "@/types/premiacao/VotosPremiacao";

export function useCreateVotoPremiacao() {
  return useMutation({
    mutationFn: async ({
      premiacaoId,
      votosCategorias,
      selecaoTemporada,
    }: CriarVotoPremiacaoInput) => {
      const votosRef = collection(db, "premiacoes", premiacaoId, "votos");

      const votoRef = await addDoc(votosRef, {
        votosCategorias,
        ...(selecaoTemporada && { selecaoTemporada }),
        dataVoto: serverTimestamp(),
      });

      return {
        votoId: votoRef.id,
      };
    },

    onSuccess: () => {
      toast.success("Votação enviada com sucesso!");
    },

    onError: (error) => {
      console.error("Erro ao enviar votação:", error);
      toast.error("Não foi possível enviar sua votação. Tente novamente.");
    },
  });
}
