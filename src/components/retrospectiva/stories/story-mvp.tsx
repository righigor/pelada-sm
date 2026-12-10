
import { motion } from "motion/react";
import { Crown, Medal, Star, Trophy } from "lucide-react";

interface StoryMvpProps {
  total: number;
  mvpGeral: number;
  mvpPorTime: number;
  partidasComMvp: number;
}

export default function StoryMvp({
  total,
  mvpGeral,
  mvpPorTime,
  partidasComMvp,
}: StoryMvpProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#090B09] px-6 pb-24 pt-24 text-white">
      {/* Brilho de fundo */}
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-[#D6AD52]/10 blur-[100px]" />

      <div className="pointer-events-none absolute -right-10 top-20 rotate-12 text-[#D6AD52]/[0.04]">
        <Trophy size={240} strokeWidth={0.7} />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col">
        {/* Selo de reconhecimento */}
        <motion.div
          initial={{ opacity: 0, y: -30, rotate: -8 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 12,
          }}
          className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-[#D6AD52]/50 bg-gradient-to-br from-[#D6AD52]/25 to-[#D6AD52]/5 shadow-[0_0_50px_rgba(214,173,82,0.12)]"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D6AD52]/40">
            <Crown size={34} className="text-[#D6AD52]" strokeWidth={1.5} />
          </div>
        </motion.div>

        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 text-center"
        >
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#D6AD52]">
            Reconhecimento em quadra
          </p>

          <h2 className="mt-3 text-4xl font-black uppercase leading-[0.95] tracking-tight">
            Você foi
            <span className="mt-1 block text-[#D6AD52]">MVP!</span>
          </h2>

          <p className="mt-3 text-sm text-white/45">
            Seu desempenho não passou despercebido.
          </p>
        </motion.div>

        {/* Número principal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.65 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 120,
            damping: 12,
            delay: 0.45,
          }}
          className="relative mb-5 overflow-hidden rounded-3xl border border-[#D6AD52]/30 bg-gradient-to-br from-[#D6AD52]/15 to-white/[0.02] px-6 py-6 text-center"
        >
          <div className="absolute -right-8 -top-10 h-32 w-32 rounded-full border-[20px] border-[#D6AD52]/[0.05]" />

          <p className="relative text-[10px] font-bold uppercase tracking-[0.3em] text-[#D6AD52]/70">
            Total de reconhecimentos
          </p>

          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="relative mt-2 block text-8xl font-black leading-none tracking-tighter text-[#D6AD52]"
          >
            {total}
          </motion.span>

          <p className="relative mt-3 text-xs font-medium text-white/50">
            {total === 1 ? "vez eleito MVP" : "vezes eleito MVP"}
          </p>
        </motion.div>

        {/* Categorias de MVP */}
        <div className="grid grid-cols-2 gap-3">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="rounded-2xl border border-[#D6AD52]/20 bg-white/[0.04] p-4"
          >
            <div className="mb-4 flex items-center justify-between">
              <Trophy size={19} className="text-[#D6AD52]" />
              <span className="text-[9px] font-bold uppercase tracking-wider text-white/35">
                Geral
              </span>
            </div>

            <span className="text-4xl font-black tracking-tighter text-white">
              {mvpGeral}
            </span>

            <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/40">
              {mvpGeral === 1 ? "MVP geral" : "MVPs gerais"}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="rounded-2xl border border-[#D6AD52]/20 bg-white/[0.04] p-4"
          >
            <div className="mb-4 flex items-center justify-between">
              <Medal size={19} className="text-[#D6AD52]" />
              <span className="text-[9px] font-bold uppercase tracking-wider text-white/35">
                Por time
              </span>
            </div>

            <span className="text-4xl font-black tracking-tighter text-white">
              {mvpPorTime}
            </span>

            <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-white/40">
              {mvpPorTime === 1 ? "MVP por time" : "MVPs por time"}
            </p>
          </motion.div>
        </div>

        {/* Partidas distintas */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mt-4 flex items-center justify-center gap-3 rounded-xl bg-[#D6AD52] px-4 py-3 text-[#090B09]"
        >
          <Star size={18} fill="currentColor" />

          <p className="text-xs font-black uppercase tracking-wider">
            Reconhecido em {partidasComMvp}{" "}
            {partidasComMvp === 1 ? "partida" : "partidas"} diferentes
          </p>
        </motion.div>
      </div>
    </div>
  );
}
