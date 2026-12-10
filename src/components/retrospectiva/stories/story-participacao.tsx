
import { motion } from "motion/react";
import { CalendarDays, Trophy } from "lucide-react";

interface StoryParticipacaoProps {
  totalPartidas: number;
  nomeJogador: string;
}

export default function StoryParticipacao({
  totalPartidas,
  nomeJogador,
}: StoryParticipacaoProps) {
  return (
    <main className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0B1120] px-6 pb-16 pt-28 text-white">
      {/* Elementos gráficos: linhas e marcações esportivas */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.svg
          viewBox="0 0 420 700"
          fill="none"
          className="absolute -right-40 top-[15%] h-[75%] w-[120%] rotate-[18deg]"
          initial={{ opacity: 0, x: 45 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          {/* Linhas diagonais de campo */}
          <path
            d="M40 0 L40 700"
            stroke="#60A5FA"
            strokeOpacity="0.1"
            strokeWidth="1.5"
          />
          <path
            d="M110 0 L110 700"
            stroke="#60A5FA"
            strokeOpacity="0.08"
            strokeWidth="1"
            strokeDasharray="8 12"
          />

          {/* Círculo de marcação parcialmente visível */}
          <circle
            cx="260"
            cy="330"
            r="145"
            stroke="#60A5FA"
            strokeOpacity="0.13"
            strokeWidth="1.5"
          />
          <circle
            cx="260"
            cy="330"
            r="105"
            stroke="#2563EB"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="5 10"
          />

          {/* Linha transversal */}
          <path
            d="M0 330 H420"
            stroke="#60A5FA"
            strokeOpacity="0.14"
            strokeWidth="1.5"
          />

          {/* Pontos de referência */}
          <circle cx="260" cy="330" r="4" fill="#60A5FA" fillOpacity="0.5" />
          <circle cx="110" cy="330" r="3" fill="#60A5FA" fillOpacity="0.35" />

          {/* Arco parcial */}
          <path
            d="M260 185 A145 145 0 0 1 405 330"
            stroke="#60A5FA"
            strokeOpacity="0.3"
            strokeWidth="2"
          />
        </motion.svg>

        {/* Luz ambiente */}
        <div className="absolute -right-32 top-[35%] size-80 rounded-full bg-[#2563EB]/[0.07] blur-[100px]" />

        {/* Pequenos detalhes */}
        <div className="absolute right-10 top-[22%] size-2 rotate-45 border border-[#60A5FA]/40" />
        <div className="absolute bottom-[28%] left-8 size-1.5 rounded-full bg-[#60A5FA]/40" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        <div className="mb-7 flex items-center gap-2">
          <CalendarDays size={17} className="text-[#60A5FA]" />
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#60A5FA]">
            Sua presença
          </span>
        </div>

        <p className="max-w-xs text-3xl font-black uppercase leading-[1.05] tracking-tight">
          Você fez parte de muitos momentos.
        </p>

        <p className="mt-4 text-sm text-white/50">
          E não deixou a pelada acontecer sem você, {nomeJogador.split(" ")[0]}.
        </p>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center py-8">
        <motion.div
          initial={{ scale: 0.65, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 12,
            delay: 0.2,
          }}
          className="relative"
        >
          <span className="absolute -inset-8 rounded-full bg-[#2563EB]/15 blur-3xl" />

          <span className="relative block text-[clamp(6rem,25vw,10rem)] font-black leading-none tracking-[-0.09em] text-[#60A5FA]">
            {totalPartidas}
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
          className="mt-5 text-center text-sm font-bold uppercase tracking-[0.3em] text-white"
        >
          Partidas disputadas
        </motion.p>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 64 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-5 h-1 rounded-full bg-[#2563EB]"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="relative z-10 flex items-center gap-3 border-t border-white/10 pt-5"
      >
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/15">
          <Trophy size={21} className="text-[#60A5FA]" />
        </div>

        <p className="text-xs leading-relaxed text-white/60">
          Cada partida foi mais uma oportunidade de jogar, competir e construir
          histórias com a Pelada SM.
        </p>
      </motion.div>
    </main>
  );
}
