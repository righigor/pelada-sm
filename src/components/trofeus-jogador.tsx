import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { CardFooter } from "./ui/card";
import { useGetPremiosJogador } from "@/hooks/premiacao/use-get-premiacao-jogador";
import type {
  PosicaoSelecaoTemporada,
  TrofeuJogador,
} from "@/types/premiacao/Trofeu";
import { useState } from "react";

interface TrofeusJogadorProps {
  jogadorId: string;
  temporada: string;
}

const nomesPosicoes: Record<PosicaoSelecaoTemporada, string> = {
  goleiro: "Goleiro",
  fixo: "Fixo",
  alaEsquerdo: "Ala Esquerdo",
  alaDireito: "Ala Direito",
  pivo: "Pivô",
};

export default function TrofeusJogador({
  jogadorId,
  temporada,
}: TrofeusJogadorProps) {
  const { data: trofeus, isLoading } = useGetPremiosJogador(jogadorId);
  const [trofeuAtivo, setTrofeuAtivo] = useState<string | null>(null);

  const trofeusFiltrados = trofeus?.filter((trofeu) => {
    if (temporada === "all" || !trofeu.dataFinalizacao) return true;

    const anoTrofeu = new Date(trofeu.dataFinalizacao).getFullYear().toString();

    return anoTrofeu === temporada;
  });

  if (isLoading || !trofeusFiltrados || trofeusFiltrados.length === 0) {
    return null;
  }

  const getDescricaoTrofeu = (trofeu: TrofeuJogador) => {
    if (trofeu.tipo === "SELECAO_TEMPORADA") {
      return nomesPosicoes[trofeu.posicao];
    }

    return trofeu.detalhes;
  };

  return (
    <CardFooter className="border-t">
      <div className="w-full px-4">
        <div className="scroll-trofeus mx-auto flex w-max items-center justify-center gap-4">
          {trofeusFiltrados.map((trofeu) => {
            return (
              <Tooltip
                key={trofeu.id}
                open={trofeuAtivo === trofeu.id}
                onOpenChange={(isOpen) => {
                  if (!isOpen) setTrofeuAtivo(null);
                }}
              >
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    aria-label={`Troféu: ${trofeu.nomeCategoria}`}
                    onClick={() => {
                      setTrofeuAtivo((prev) =>
                        prev === trofeu.id ? null : trofeu.id,
                      );
                    }}
                    className="shrink-0 transition-all duration-200 hover:scale-110 active:scale-95"
                  >
                    <img
                      src="/trofeu-pelada-sm.png"
                      alt=""
                      className="size-12 drop-shadow-[0_2px_8px_rgba(255,215,0,0.4)] hover:drop-shadow-[0_4px_12px_rgba(255,215,0,0.6)] md:size-14"
                    />
                  </button>
                </TooltipTrigger>

                <TooltipContent side="bottom" className="text-center">
                  <p className="font-semibold text-yellow-600">
                    {trofeu.nomeCategoria}
                  </p>

                  <p className="text-xs">{trofeu.nomeEdicao}</p>

                  {getDescricaoTrofeu(trofeu) && (
                    <p className="text-xs font-medium">
                      {getDescricaoTrofeu(trofeu)}
                    </p>
                  )}
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </div>
    </CardFooter>
  );
}
