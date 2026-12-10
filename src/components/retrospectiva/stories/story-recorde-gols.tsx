
import { motion } from "motion/react";
import { Goal, Zap } from "lucide-react";

interface StoryRecordeGolsProps {
  gols: number;
}

export default function StoryRecordeGols({ gols }: StoryRecordeGolsProps) {
  return (
    <main className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0B1120] px-6 pb-24 pt-24 text-white">
      {/* Elementos gráficos */}

      {/* Elementos gráficos: campo de futebol estilizado */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Círculo central do campo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="absolute -right-36 top-[32%] size-[420px] rounded-full border border-[#60A5FA]/[0.12]"
        />

        <div className="absolute -right-20 top-[39%] size-[290px] rounded-full border border-[#2563EB]/[0.12]" />

        {/* Linhas diagonais */}
        <motion.svg
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.4 }}
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 390 844"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-80 390 L470 150"
            stroke="#60A5FA"
            strokeOpacity="0.12"
            strokeWidth="1"
            strokeDasharray="5 9"
          />
          <path
            d="M-60 470 L450 245"
            stroke="#2563EB"
            strokeOpacity="0.16"
            strokeWidth="1.5"
          />
          <path
            d="M-30 540 L420 340"
            stroke="#60A5FA"
            strokeOpacity="0.08"
            strokeWidth="1"
            strokeDasharray="3 8"
          />
        </motion.svg>

        {/* Pequenos pontos de luz */}
        {[
          { top: "24%", left: "12%", delay: 0 },
          { top: "43%", left: "82%", delay: 0.4 },
          { top: "61%", left: "18%", delay: 0.8 },
          { top: "76%", left: "88%", delay: 0.2 },
        ].map((point, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0.2, 0.8, 0.2], scale: [0.8, 1.2, 0.8] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: point.delay,
              ease: "easeInOut",
            }}
            className="absolute size-1.5 rounded-full bg-[#60A5FA] shadow-[0_0_12px_#2563EB]"
            style={{ top: point.top, left: point.left }}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute -right-24 top-1/4 size-80 rounded-full bg-[#2563EB]/[0.08] blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: -40, rotate: 2 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{
          duration: 0.75,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative z-10"
      >
        <div className="mb-7 flex items-center gap-2">
          <Goal size={18} className="text-[#60A5FA]" />
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#60A5FA]">
            Seu recorde individual
          </span>
        </div>

        <h2 className="max-w-xs text-3xl font-black uppercase leading-[1.05] tracking-tight">
          Teve um dia em que você não parou de balançar a rede.
        </h2>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center py-4">
        <motion.div
          initial={{ scale: 0, rotate: 25, opacity: 0 }}
          animate={{ scale: [0, 1.25, 0.92, 1], rotate: 0, opacity: 1 }}
          transition={{
            duration: 1.1,
            times: [0, 0.55, 0.8, 1],
            ease: "easeOut",
            delay: 0.15,
          }}
          className="relative"
        >
          <span className="absolute inset-0 scale-150 rounded-full bg-[#2563EB]/15 blur-3xl" />

          <span className="relative block text-[clamp(9rem,35vw,14rem)] font-black leading-[0.85] tracking-[-0.1em] text-[#60A5FA]">
            {gols}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5 }}
          className="mt-7 flex items-center gap-2"
        >
          <Zap size={17} className="text-[#60A5FA]" />
          <span className="text-xs font-black uppercase tracking-[0.25em] sm:text-sm sm:tracking-[0.3em]">
            GOLS EM UMA PARTIDA
          </span>
        </motion.div>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 90 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-6 h-1 rounded-full bg-[#2563EB]"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="relative z-10 border-t border-white/10 pt-5"
      >
        <p className="text-xs leading-relaxed text-white/60">
          Um daqueles dias em que tudo deu certo. Você encontrou o caminho do
          gol e fez história na sua temporada.
        </p>
      </motion.div>
    </main>
  );
}
