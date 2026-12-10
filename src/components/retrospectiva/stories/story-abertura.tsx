
import { motion } from "motion/react";
import type { JogadorNewResponseType } from "@/types/jogadores/Jogador";

interface StoryAberturaProps {
  jogador: Pick<JogadorNewResponseType, "nome" | "fotoUrl">;
  temporada: string;
}

export default function StoryAbertura({
  jogador,
  temporada,
}: StoryAberturaProps) {
  const iniciais = jogador.nome
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();

  return (
    <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0B1120] px-6 py-15 text-white">
      {/* Elementos decorativos */}
      <div className="pointer-events-none absolute -right-40 top-[18%] size-[28rem] rounded-full bg-[#2563EB]/10 blur-[110px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 size-[28rem] rounded-full bg-[#2563EB]/10 blur-[110px]" />

      <div className="pointer-events-none absolute -right-20 top-[38%] h-64 w-80 rotate-[-25deg] border border-[#60A5FA]/[0.08]">
        <div className="absolute -left-8 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full border border-[#60A5FA]/[0.08]" />
        <div className="absolute -right-5 top-1/2 h-2 w-2 rounded-full bg-[#60A5FA]/20" />
      </div>

      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 flex items-center justify-between"
      >
        <span className="text-sm font-black tracking-[0.25em]">
          PELADA <span className="text-[#60A5FA]">SM</span>
        </span>

        <span className="rounded-full border border-white/20 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-white/60">
          WRAPPED {temporada}
        </span>
      </motion.header>

      <div className="relative z-10 flex flex-1 flex-col justify-center py-8">
        <motion.p
          initial={{ opacity: 0, x: -25 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#60A5FA]"
        >
          Uma temporada inesquecível
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.8 }}
          className="relative mb-9 flex aspect-square w-full max-w-[290px] items-center justify-center self-center overflow-hidden rounded-4xl border border-[#60A5FA]/40 bg-[#172033] shadow-[0_0_80px_rgba(37,99,235,0.18)]"
        >
          {jogador.fotoUrl ? (
            <img
              src={jogador.fotoUrl}
              alt={jogador.nome}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-7xl font-black text-[#60A5FA]">
              {iniciais}
            </span>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1120]/50 via-transparent to-transparent" />

          <div className="pointer-events-none absolute bottom-4 left-4 h-8 w-8 border-b-2 border-l-2 border-[#60A5FA]/70" />
          <div className="pointer-events-none absolute right-4 top-4 h-8 w-8 border-r-2 border-t-2 border-[#60A5FA]/70" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.8 }}
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-white/50">
            Essa foi a sua história
          </p>

          <h1 className="break-words text-5xl font-black uppercase leading-[0.95] tracking-[-0.05em] sm:text-6xl">
            {jogador.nome}
            <span className="text-[#60A5FA]">.</span>
          </h1>

          <div className="mt-6 flex items-center gap-3">
            <div className="h-[2px] w-12 bg-[#2563EB]" />
            <span className="text-sm font-bold tracking-[0.2em] text-white/70">
              TEMPORADA {temporada}
            </span>
          </div>
        </motion.div>
      </div>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="relative z-10 flex items-center justify-between"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
          Pelada SM • Sua retrospectiva
        </span>

        <span className="text-xs font-bold text-[#60A5FA]">
          01 / WRAPPED
        </span>
      </motion.footer>
    </section>
  );
}
