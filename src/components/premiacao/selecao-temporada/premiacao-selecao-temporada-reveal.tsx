import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import type { SelecaoDaTemporada } from "@/types/premiacao/Resultado";
import SelecaoTemporadaQuadra from "./selecao-temporada-quadra";
import PremiacaoJogadorReveal from "./premiacao-jogador-reveal";

type Posicao = keyof SelecaoDaTemporada;

interface PremiacaoSelecaoTemporadaRevealProps {
  selecao: SelecaoDaTemporada;
  onClose: () => void;
}

const nomesPosicoes: Record<Posicao, string> = {
  goleiro: "Goleiro",
  fixo: "Fixo",
  alaEsquerdo: "Ala Esquerdo",
  alaDireito: "Ala Direito",
  pivo: "Pivô",
};

export default function PremiacaoSelecaoTemporadaReveal({
  selecao,
  onClose,
}: PremiacaoSelecaoTemporadaRevealProps) {
  const [jogadorAtivo, setJogadorAtivo] = useState<Posicao | null>(null);
  const [revelados, setRevelados] = useState<Posicao[]>([]);

  const revelarJogador = (posicao: Posicao) => {
    setJogadorAtivo(posicao);
  };

  const concluirRevelacao = () => {
    if (jogadorAtivo) {
      setRevelados((atuais) =>
        atuais.includes(jogadorAtivo) ? atuais : [...atuais, jogadorAtivo],
      );
    }

    setJogadorAtivo(null);
  };

  const jogador = jogadorAtivo ? selecao[jogadorAtivo] : null;

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.4 } }}
        className="fixed inset-0 z-150 flex items-center justify-center overflow-y-auto bg-black/95 px-4 py-12"
        onClick={!jogadorAtivo ? onClose : undefined}
      >
        <div
          className="relative mx-auto flex w-full max-w-3xl flex-col items-center gap-6 text-center"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="relative z-10">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-yellow-400">
              Pelada SM apresenta
            </p>

            <h2 className="mt-2 text-3xl font-black text-white md:text-5xl">
              Seleção da Temporada
            </h2>

            <p className="mt-3 text-sm text-white/60">
              Clique em cada posição para revelar o jogador
            </p>
          </div>

          <SelecaoTemporadaQuadra
            selecao={selecao}
            revelados={revelados}
            onRevelar={revelarJogador}
          />

          <p className="text-sm font-semibold text-yellow-400">
            {revelados.length} de 5 jogadores revelados
          </p>
        </div>

        <button
          type="button"
          aria-label="Fechar seleção da temporada"
          onClick={onClose}
          className="fixed right-4 top-4 z-30 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
        >
          <X size={22} />
        </button>
      </motion.div>

      <AnimatePresence>
        {jogadorAtivo && jogador && (
          <PremiacaoJogadorReveal
            key={jogadorAtivo}
            jogador={jogador}
            nomePosicao={nomesPosicoes[jogadorAtivo]}
            onClose={concluirRevelacao}
          />
        )}
      </AnimatePresence>
    </>
  );
}
