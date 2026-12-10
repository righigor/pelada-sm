
import { motion } from "motion/react";
import { CalendarDays, Crosshair, Footprints } from "lucide-react";

interface StoryMelhorPartidaProps {
  gols: number;
  assistencias: number;
  data: Date;
}

export default function StoryMelhorPartida({
  gols,
  assistencias,
  data,
}: StoryMelhorPartidaProps) {
  const dataPartes = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "America/Sao_Paulo",
  }).formatToParts(data);

  const dia = dataPartes.find((parte) => parte.type === "day")?.value ?? "";
  const mes = (
    dataPartes.find((parte) => parte.type === "month")?.value ?? ""
  )
    .replace(".", "")
    .toUpperCase();
  const ano = dataPartes.find((parte) => parte.type === "year")?.value ?? "";

  const total = gols + assistencias;

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-[#0B1120] px-5 pb-20 pt-20 text-white">
      {/* Elementos decorativos */}
      <div className="pointer-events-none absolute -right-32 top-28 h-80 w-80 rounded-full bg-[#2563EB]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#60A5FA]/5 blur-[100px]" />

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col">
        {/* Identificação do momento */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-7 flex items-center gap-3"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#60A5FA]/40 text-[#60A5FA]">
            <CalendarDays size={19} />
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#60A5FA]">
              Um dia para lembrar
            </p>
            <p className="mt-1 text-xs text-white/50">
              Sua melhor atuação ofensiva
            </p>
          </div>
        </motion.div>

        {/* Data em destaque */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 120,
            damping: 12,
            delay: 0.2,
          }}
          className="relative mb-6 overflow-hidden rounded-2xl border border-[#60A5FA]/30 bg-[#2563EB] px-5 py-5 text-white"
        >
          <div className="absolute -right-5 -top-8 h-28 w-28 rounded-full border-[18px] border-white/10" />

          <div className="relative mt-1 flex items-end gap-3">
            <span className="text-7xl font-black leading-[0.9] tracking-tighter">
              {dia}
            </span>

            <div className="pb-1">
              <p className="text-2xl font-black leading-none tracking-tight">
                {mes}
              </p>
              <p className="mt-1 text-sm font-bold tracking-[0.25em] text-white/70">
                {ano}
              </p>
            </div>
          </div>

          <div className="relative mt-3 h-px bg-white/20" />

          <p className="relative mt-2 text-[11px] font-bold uppercase tracking-widest text-white/90">
            O dia em que você fez a diferença.
          </p>
        </motion.div>

        {/* Estatísticas da partida */}
        <div className="grid grid-cols-2 gap-3">
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="relative flex min-h-36 flex-col justify-between overflow-hidden rounded-2xl bg-[#2563EB] p-4 text-white"
          >
            <div className="flex items-center justify-between">
              <Crosshair size={20} strokeWidth={2.5} />
              <span className="text-[9px] font-black uppercase tracking-widest text-white/70">
                Gols
              </span>
            </div>

            <motion.span
              initial={{ scale: 0.3 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 180,
                delay: 0.75,
              }}
              className="text-7xl font-black leading-none tracking-tighter"
            >
              {gols}
            </motion.span>

            <p className="text-[10px] font-black uppercase tracking-[0.15em] text-white/70">
              {gols === 1 ? "Gol marcado" : "Gols marcados"}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.55 }}
            className="relative flex min-h-36 flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#172033] p-4"
          >
            <div className="flex items-center justify-between gap-1">
              <Footprints size={20} className="shrink-0 text-[#60A5FA]" />
              <span className="text-[9px] font-black uppercase tracking-widest text-white/50">
                Assistências
              </span>
            </div>

            <motion.span
              initial={{ scale: 0.3 }}
              animate={{ scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 180,
                delay: 0.85,
              }}
              className="text-7xl font-black leading-none tracking-tighter text-white"
            >
              {assistencias}
            </motion.span>

            <p className="text-[10px] font-black uppercase tracking-[0.15em] text-white/40">
              {assistencias === 1 ? "Passe decisivo" : "Passes decisivos"}
            </p>
          </motion.div>
        </div>

        {/* Resultado combinado */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-[#60A5FA]/20 bg-[#172033] px-5 py-5"
        >
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
              Participações ofensivas
            </p>
            <p className="mt-1 text-sm font-bold text-white">
              Sua melhor partida
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span className="text-4xl font-black tracking-tighter text-[#60A5FA]">
              {total}
            </span>
            <span className="text-sm font-black tracking-tighter text-[#60A5FA]">
              G/A
            </span>
          </div>
        </motion.div>

        {/* Assinatura */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-6 text-center text-[9px] font-bold uppercase tracking-[0.25em] text-white/25"
        >
          Pelada SM · Temporada inesquecível
        </motion.p>
      </div>
    </div>
  );
}
