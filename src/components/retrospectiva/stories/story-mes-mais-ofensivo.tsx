import { motion } from "motion/react";
import { Flame, Zap } from "lucide-react";

interface StoryMesMaisOfensivoProps {
  mes: string;
  participacoesOfensivas: number;
}

export default function StoryMesMaisOfensivo({
  mes,
  participacoesOfensivas,
}: StoryMesMaisOfensivoProps) {
  return (
    <div className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#0B1120] px-6 pb-24 pt-24 text-white">
      {/* Textura e elementos de fundo */}
      <div className="pointer-events-none absolute -right-20 top-1/4 h-72 w-72 rounded-full bg-[#2563EB]/10 blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 0.035, x: 0 }}
        transition={{ duration: 1 }}
        className="pointer-events-none absolute -right-8 top-1/3 select-none text-[clamp(8rem,30vw,16rem)] font-black leading-none tracking-tighter"
      >
        +
      </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col">
        {/* Identidade do story */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB] text-white">
            <Flame size={23} />
          </div>

          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#60A5FA]">
              Seu auge ofensivo
            </p>
            <p className="mt-1 text-xs text-white/40">
              O mês em que você mais produziu
            </p>
          </div>
        </motion.div>

        {/* Mês como elemento principal */}
        <div className="relative mb-8">
          <motion.p
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mb-2 text-[10px] font-bold uppercase tracking-[0.4em] text-white/35"
          >
            O mês foi
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 60, skewY: 5 }}
            animate={{ opacity: 1, y: 0, skewY: 0 }}
            transition={{
              type: "spring",
              stiffness: 90,
              damping: 14,
              delay: 0.25,
            }}
            className="break-words text-[clamp(3.5rem,15vw,5.8rem)] font-black uppercase leading-[0.85] tracking-[-0.07em] text-[#60A5FA]"
          >
            {mes}
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-6 h-1 rounded-full bg-[#2563EB]"
          />
        </div>

        {/* Placar de participações */}
        <motion.div
          initial={{ opacity: 0, y: 45, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 15,
            delay: 0.7,
          }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] p-5"
        >
          <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full border-[24px] border-[#2563EB]/[0.06]" />

          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-white/40">
                Participações
              </p>
              <p className="mt-1 text-sm font-bold text-white/80">
                Gols + assistências
              </p>
            </div>

            <Zap size={22} className="text-[#60A5FA]" />
          </div>

          <div className="relative mt-5 flex items-end gap-3">
            <motion.span
              initial={{ opacity: 0, scale: 0.4, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 160,
                damping: 12,
                delay: 1,
              }}
              className="text-8xl font-black leading-[0.8] tracking-tighter text-white"
            >
              {participacoesOfensivas}
            </motion.span>

            <span className="pb-1 text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
              {participacoesOfensivas === 1 ? "participação" : "participações"}
            </span>
          </div>
        </motion.div>

        {/* Fechamento */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-7 flex items-center gap-3"
        >
          <div className="h-px flex-1 bg-white/15" />
          <p className="text-center text-[9px] font-bold uppercase tracking-[0.3em] text-white/30">
            Você estava impossível
          </p>
          <div className="h-px flex-1 bg-white/15" />
        </motion.div>
      </div>
    </div>
  );
}
