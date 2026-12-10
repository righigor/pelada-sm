
import { motion } from "motion/react";
import { Crosshair, Footprints } from "lucide-react";

interface StoryRecordeAssistenciasProps {
  assistencias: number;
}

export default function StoryRecordeAssistencias({
  assistencias,
}: StoryRecordeAssistenciasProps) {
  return (
    <main className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0B1120] px-6 pb-24 pt-24 text-white">
      {/* Linhas decorativas representando trajetórias de passe */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        viewBox="0 0 390 844"
        fill="none"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M-40 570 C 100 520, 170 680, 430 360"
          stroke="#2563EB"
          strokeWidth="1.5"
          strokeDasharray="8 10"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeInOut", delay: 0.3 }}
        />
        <motion.path
          d="M-30 650 C 120 580, 220 730, 420 490"
          stroke="#60A5FA"
          strokeWidth="1"
          strokeDasharray="4 12"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.5 }}
          transition={{ duration: 1.7, ease: "easeInOut", delay: 0.5 }}
        />
      </svg>

      {/* Cabeçalho */}
      <motion.div
        initial={{ opacity: 0, x: -45 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10"
      >
        <div className="mb-6 flex items-center gap-2">
          <Crosshair size={18} className="text-[#60A5FA]" />
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#60A5FA]">
            Visão de jogo
          </span>
        </div>

        <h2 className="max-w-xs text-3xl font-black uppercase leading-[1.05] tracking-tight">
          Você enxergou o que ninguém mais viu.
        </h2>

        <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
          Seus passes abriram caminhos e deixaram seus companheiros na cara do
          gol.
        </p>
      </motion.div>

      {/* Número em destaque */}
      <div className="relative z-10 flex flex-col items-center py-6">
        <motion.div
          initial={{ opacity: 0, x: -100, rotate: -12 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 90,
            damping: 14,
            delay: 0.25,
          }}
          className="relative"
        >
          <span className="absolute inset-0 scale-150 rounded-full bg-[#2563EB]/15 blur-3xl" />

          <span className="relative block text-[clamp(9rem,35vw,14rem)] font-black leading-[0.85] tracking-[-0.1em] text-[#60A5FA]">
            {assistencias}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 150,
            damping: 14,
            delay: 0.65,
          }}
          className="mt-7 flex items-center gap-3"
        >
          <Footprints size={21} className="text-[#60A5FA]" />
          <span className="text-center text-xs font-black uppercase tracking-[0.2em] sm:text-sm sm:tracking-[0.25em]">
            ASSISTÊNCIAS EM UMA PARTIDA
          </span>
        </motion.div>
      </div>

      {/* Mensagem final */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.85 }}
        className="relative z-10 border-t border-white/10 pt-5"
      >
        <p className="text-xs leading-relaxed text-white/60">
          Nem todo craque precisa finalizar. Às vezes, a melhor jogada é aquela
          que coloca o companheiro na posição perfeita para marcar.
        </p>
      </motion.div>
    </main>
  );
}
