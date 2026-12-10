
import { motion } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";

interface StoryEncerramentoProps {
  temporada: string;
  nomeJogador: string;
}

export default function StoryEncerramento({
  temporada,
  nomeJogador,
}: StoryEncerramentoProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#0B1120] px-6 pb-24 pt-24 text-white">
      {/* Elementos gráficos de fundo */}
      <motion.div
        initial={{ scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[min(85vw,420px)] w-[min(85vw,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#2563EB]/10"
      />

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.2 }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[min(65vw,320px)] w-[min(65vw,320px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#2563EB]/10"
      />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563EB]/10 blur-[110px]" />

      {/* Conteúdo */}
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: -45 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 10,
            delay: 0.2,
          }}
          className="mb-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-[0_0_50px_rgba(37,99,235,0.2)]"
        >
          <Sparkles size={30} strokeWidth={1.8} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-[10px] font-black uppercase tracking-[0.45em] text-[#60A5FA]"
        >
          Fim de temporada
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 80,
            damping: 14,
            delay: 0.55,
          }}
          className="mt-6 text-5xl font-black uppercase leading-[0.9] tracking-[-0.06em]"
        >
          Essa foi
          <span className="mt-2 block text-[#60A5FA]">a sua</span>
          <span className="mt-2 block">temporada.</span>
        </motion.h2>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 64 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="my-8 h-1 rounded-full bg-[#2563EB]"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="max-w-xs text-base leading-relaxed text-white/55"
        >
          {nomeJogador},{" "}
          <span className="font-bold text-white">
            cada partida, cada gol e cada conquista
          </span>{" "}
          fizeram parte dessa história.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 120,
            damping: 12,
            delay: 1.4,
          }}
          className="mt-10 flex items-center gap-3 rounded-full border border-[#2563EB]/30 bg-[#2563EB]/[0.07] px-5 py-3"
        >
          <span className="text-xs font-black uppercase tracking-[0.25em] text-[#60A5FA]">
            Pelada SM · {temporada}
          </span>
          <ArrowUpRight size={15} className="text-[#60A5FA]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="mt-12 text-[9px] font-bold uppercase tracking-[0.4em] text-white/25"
        >
          A próxima história começa em quadra.
        </motion.p>
      </div>
    </div>
  );
}
