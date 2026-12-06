
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import AvatarLoad from "@/components/avatar-load";
import ConfettiCanvas from "../confetti-canvas";
import SparkleField from "../sparkle-field";
import type { JogadorPremiado } from "@/types/premiacao/Resultado";

interface PremiacaoJogadorRevealProps {
  jogador: JogadorPremiado;
  nomePosicao: string;
  onClose: () => void;
}

export default function PremiacaoJogadorReveal({
  jogador,
  nomePosicao,
  onClose,
}: PremiacaoJogadorRevealProps) {
  const [phase, setPhase] = useState<"sparkle" | "reveal">("sparkle");

  useEffect(() => {
    const timeout = setTimeout(() => setPhase("reveal"), 1800);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.4 } }}
        className="fixed inset-0 z-[160] flex items-center justify-center bg-black/95"
        onClick={phase === "reveal" ? onClose : undefined}
      >
        <AnimatePresence>
          {phase === "sparkle" && (
            <motion.div
              key="sparkle-phase"
              className="absolute inset-0 flex flex-col items-center justify-center gap-6"
              initial={{ opacity: 1 }}
              exit={{
                opacity: 0,
                scale: 0.95,
                transition: { duration: 0.5 },
              }}
            >
              <SparkleField />

              <motion.div
                animate={{
                  scale: [1, 1.15, 1, 1.1, 1],
                  rotate: [0, 8, -8, 5, 0],
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10 text-7xl"
              >
                🏆
              </motion.div>

              <motion.p
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="relative z-10 text-2xl font-extrabold tracking-wide text-yellow-400"
              >
                {nomePosicao}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {phase === "reveal" && (
            <motion.div
              key="reveal-phase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative flex w-full max-w-md flex-col items-center gap-6 px-8 text-center"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="pointer-events-none absolute -inset-24 rounded-full bg-yellow-500/20 opacity-30 blur-3xl" />

              <motion.p
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="relative z-10 text-sm font-bold uppercase tracking-[0.3em] text-yellow-400"
              >
                {nomePosicao}
              </motion.p>

              <motion.div
                initial={{ scale: 0, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 12,
                  delay: 0.25,
                }}
                className="relative z-10 overflow-hidden rounded-2xl shadow-[0_0_45px_rgba(250,204,21,0.35)] ring-4 ring-yellow-400 ring-offset-2 ring-offset-black"
              >
                <AvatarLoad
                  jogador={{
                    nome: jogador.nome,
                    fotoUrl: jogador.fotoUrl,
                  }}
                  avatarSizeClasses="size-52 md:size-64"
                />
              </motion.div>

              <motion.div
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.55 }}
                className="relative z-10"
              >
                <h2 className="text-4xl font-black text-white drop-shadow-2xl md:text-6xl">
                  {jogador.nome}
                </h2>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.85 }}
                  className="mt-3 text-xl font-semibold text-yellow-400"
                >
                  Seleção da Temporada
                </motion.p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          type="button"
          aria-label="Fechar revelação"
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
          className="absolute right-4 top-4 z-20 rounded-full bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
        >
          <X size={22} />
        </motion.button>
      </motion.div>

      {phase === "reveal" && <ConfettiCanvas />}
    </>
  );
}
