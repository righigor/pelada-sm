
import { motion } from "motion/react";
import { CalendarDays, Flame } from "lucide-react";

interface StoryMesMaisAtivoProps {
  mes: string;
  totalPartidas: number;
}

export default function StoryMesMaisAtivo({
  mes,
  totalPartidas,
}: StoryMesMaisAtivoProps) {
  return (
    <main className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0B1120] px-6 pb-24 pt-24 text-white">
      {/* Campo de futebol: área, marca do pênalti e meia-lua */}
      
      {/* Elementos gráficos: marcações abstratas de campo */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.svg
          viewBox="0 0 500 650"
          fill="none"
          className="absolute -right-44 top-[24%] h-[75%] w-[125%] rotate-[-24deg] opacity-70"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.3, ease: "easeOut" }}
        >
          {/* Contorno parcial da grande área */}
          <path
            d="M80 650 V290 Q80 250 120 250 H380 Q420 250 420 290 V650"
            stroke="#60A5FA"
            strokeWidth="2"
            strokeOpacity="0.16"
          />


          {/* Meia-lua */}
          <path
            d="M155 250 A95 95 0 0 0 345 250"
            stroke="#60A5FA"
            strokeWidth="2"
            strokeOpacity="0.3"
          />

          {/* Marca do pênalti */}
          <circle
            cx="250"
            cy="345"
            r="4"
            fill="#60A5FA"
            fillOpacity="0.45"
          />

          {/* Arco de destaque ao redor da marca */}
          <circle
            cx="250"
            cy="345"
            r="28"
            stroke="#2563EB"
            strokeWidth="1.5"
            strokeOpacity="0.2"
            strokeDasharray="4 8"
          />

          {/* Linhas de movimento */}
          <path
            d="M20 180 L480 180"
            stroke="#60A5FA"
            strokeWidth="1"
            strokeOpacity="0.12"
            strokeDasharray="8 12"
          />
          <path
            d="M20 205 L480 205"
            stroke="#60A5FA"
            strokeWidth="1"
            strokeOpacity="0.08"
          />
        </motion.svg>

        {/* Mancha de luz azul */}
        <div className="absolute -right-24 top-[42%] size-80 rounded-full bg-[#2563EB]/[0.07] blur-[100px]" />

        {/* Pequenos detalhes geométricos */}
        <div className="absolute right-8 top-[30%] size-2 rotate-45 border border-[#60A5FA]/30" />
        <div className="absolute bottom-[24%] left-8 size-1.5 rounded-full bg-[#60A5FA]/30" />
      </div>


      <motion.div
        initial={{ opacity: 0, x: -45 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10"
      >
        <div className="mb-7 flex items-center gap-2">
          <CalendarDays size={17} className="text-[#60A5FA]" />
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#60A5FA]">
            Seu ritmo
          </span>
        </div>

        <p className="max-w-xs text-3xl font-black uppercase leading-[1.05] tracking-tight">
          Teve um mês em que você simplesmente não parou.
        </p>

        <p className="mt-4 text-sm text-white/50">
          Quando o assunto era estar em quadra, você marcou presença.
        </p>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center py-8">
        <motion.div
          initial={{ opacity: 0, y: 65, scale: 0.8, rotate: -8 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          transition={{
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
            delay: 0.25,
          }}
          className="relative text-center"
        >
          <span className="absolute -inset-10 rounded-full bg-[#2563EB]/10 blur-3xl" />

          <span className="relative block text-xs font-bold uppercase tracking-[0.35em] text-white/40">
            Seu mês destaque
          </span>

          <h2 className="relative mt-4 max-w-full break-words text-[clamp(3rem,13vw,5.5rem)] font-black uppercase leading-[0.9] tracking-[-0.07em] text-[#60A5FA]">
            {mes}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-4 flex items-center gap-2"
        >
          <div className="flex size-12 items-center justify-center rounded-xl bg-[#2563EB]/15">
            <Flame size={24} className="text-[#60A5FA]" />
          </div>

          <div>
            <p className="text-3xl font-black tabular-nums text-white">
              {totalPartidas}
            </p>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
              partidas no mês
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="relative z-10 border-t border-white/10 pt-5"
      >
        <p className="text-xs leading-relaxed text-white/60">
          Um mês de frequência, futebol e resenha. Esse foi o seu momento de
          maior presença na Pelada SM.
        </p>
      </motion.div>
    </main>
  );
}
