import { useMutation, useQueryClient } from "@tanstack/react-query";
import { collection, doc, writeBatch } from "firebase/firestore";
import { toast } from "sonner";
import { db } from "@/firebase/config";
import type {
  PremiacaoEdicao,
  ResultadoPremio,
  SelecaoDaTemporada,
} from "@/types/premiacao/Resultado";
import { gerarTrofeusPremiacao } from "@/utils/premiacao/gerar-trofeu-premiacao";

interface UseSalvarPremiacaoProps {
  premiacaoOriginal: PremiacaoEdicao;
  valoresFinais: Record<string, ResultadoPremio>;
  selecaoDaTemporada?: SelecaoDaTemporada;
}

export function useSalvarPremiacao() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      premiacaoOriginal,
      valoresFinais,
      selecaoDaTemporada,
    }: UseSalvarPremiacaoProps) => {
      const dataFinalizacao = new Date().toISOString();

      const categoriasAtualizadas = premiacaoOriginal.categorias.map(
        (categoria) => {
          const resultado = valoresFinais[categoria.idCategoria];

          if (!resultado) return categoria;

          return {
            ...categoria,
            vencedorId: resultado.vencedorId,
            vencedorNome: resultado.vencedorNome,
            vencedorFotoUrl: resultado.vencedorFotoUrl,
            detalhes: resultado.detalhes,
          };
        },
      );

      const trofeus = gerarTrofeusPremiacao({
        premiacao: premiacaoOriginal,
        valoresFinais,
        selecaoDaTemporada,
        dataFinalizacao,
      });

      const batch = writeBatch(db);

      const premiacaoRef = doc(db, "premiacoes", premiacaoOriginal.id);

      batch.update(premiacaoRef, {
        categorias: categoriasAtualizadas,
        status: "FINALIZADA",
        updatedAt: new Date(),
        dataFinalizacao,
        ...(selecaoDaTemporada && { selecaoDaTemporada }),
      });

      trofeus.forEach((trofeu) => {
        const trofeuRef = doc(
          collection(db, "jogadores", trofeu.jogador.id, "trofeus"),
          trofeu.id,
        );

        batch.set(trofeuRef, trofeu);
      });

      await batch.commit();
    },

    onSuccess: () => {
      toast.success("Premiação e troféus salvos com sucesso!");

      queryClient.invalidateQueries({ queryKey: ["premiacoes"] });
      queryClient.invalidateQueries({
        queryKey: ["premiacao_em_andamento"],
      });
      queryClient.invalidateQueries({ queryKey: ["trofeus_jogador"] });
    },

    onError: (error) => {
      console.error("Erro ao salvar premiação:", error);
      toast.error("Houve um erro ao finalizar a premiação.");
    },
  });
}
