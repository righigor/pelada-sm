
import { motion } from "motion/react";
import { Award, Crown, Star, Trophy } from "lucide-react";
import type { GrupoPremiacao } from "@/utils/retrospectiva/calcular-retrospectiva";
import type { PosicaoSelecaoTemporada } from "@/types/premiacao/Trofeu";

interface StoryPremiacaoProps {
  premiacao: GrupoPremiacao;
}

const POSICOES: Record<PosicaoSelecaoTemporada, string> = {
  goleiro: "Goleiro",
  fixo: "Fixo",
  alaEsquerdo: "Ala esquerdo",
  alaDireito: "Ala direito",
  pivo: "Pivô",
};

export default function StoryPremiacao({
  premiacao,
}: StoryPremiacaoProps) {
  const totalTrofeus = premiacao.trofeus.length;

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#090B09] px-6 pb-24 pt-24 text-white">
      {/* Brilho dourado */}
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-[#D6AD52]/10 blur-[100px]" />

      <div className="pointer-events-none absolute -right-12 top-24 rotate-12 text-[#D6AD52]/[0.04]">
        <Trophy size={260} strokeWidth={0.7} />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col">
        {/* Símbolo da conquista */}
        <motion.div
          initial={{ opacity: 0, scale: 0.3, rotate: -25 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 110,
            damping: 11,
          }}
          className="relative mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full border border-[#D6AD52]/40 bg-gradient-to-br from-[#D6AD52]/25 to-[#D6AD52]/5 shadow-[0_0_60px_rgba(214,173,82,0.12)]"
        >
          <div className="absolute inset-2 rounded-full border border-[#D6AD52]/20" />
          <Trophy
            size={42}
            strokeWidth={1.4}
            className="text-[#D6AD52]"
          />
        </motion.div>

        {/* Edição */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 text-center"
        >
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#D6AD52]">
            Conquista desbloqueada
          </p>

          <h2 className="mt-3 text-3xl font-black uppercase leading-tight tracking-tight">
            {premiacao.nomeEdicao}
          </h2>

          <p className="mt-2 text-xs text-white/40">
            Seu nome ficou marcado nesta edição.
          </p>
        </motion.div>

        {/* Lista de troféus */}
        <div className="flex flex-col gap-3">
          {premiacao.trofeus.map((trofeu, index) => {
            const isSelecao = trofeu.tipo === "SELECAO_TEMPORADA";

            const titulo = isSelecao
              ? "Seleção da Temporada"
              : trofeu.nomeCategoria;

            const descricao = isSelecao
              ? POSICOES[trofeu.posicao]
              : trofeu.detalhes;

            return (
              <motion.div
                key={trofeu.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -45 : 45 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.45 + index * 0.18,
                }}
                className="relative flex items-center gap-4 overflow-hidden rounded-2xl border border-[#D6AD52]/25 bg-gradient-to-r from-[#D6AD52]/10 to-white/[0.02] p-4"
              >
                <div className="absolute -right-5 -top-7 h-20 w-20 rounded-full border-[12px] border-[#D6AD52]/[0.04]" />

                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#D6AD52]/30 bg-[#D6AD52]/10">
                  {isSelecao ? (
                    <Crown size={27} className="text-[#D6AD52]" />
                  ) : (
                    <Award size={27} className="text-[#D6AD52]" />
                  )}
                </div>

                <div className="relative min-w-0 flex-1">
                  <p className="text-[9px] font-black uppercase tracking-[0.25em] text-[#D6AD52]/70">
                    {isSelecao ? "Reconhecimento especial" : "Categoria"}
                  </p>

                  <h3 className="mt-1 text-base font-black leading-tight text-white">
                    {titulo}
                  </h3>

                  <p className="mt-1 text-xs font-medium text-white/45">
                    {descricao}
                  </p>
                </div>

                <Star
                  size={16}
                  className="relative shrink-0 text-[#D6AD52]"
                  fill="currentColor"
                />
              </motion.div>
            );
          })}
        </div>

        {/* Rodapé */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.65 + totalTrofeus * 0.18,
          }}
          className="mt-7 flex items-center justify-center gap-3"
        >
          <div className="h-px flex-1 bg-[#D6AD52]/25" />

          <p className="text-center text-[10px] font-black uppercase tracking-[0.25em] text-[#D6AD52]">
            {totalTrofeus} {totalTrofeus === 1 ? "troféu conquistado" : "troféus conquistados"}
          </p>

          <div className="h-px flex-1 bg-[#D6AD52]/25" />
        </motion.div>
      </div>
    </div>
  );
}
