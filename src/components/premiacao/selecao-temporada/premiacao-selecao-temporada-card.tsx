import { motion } from "motion/react";
import { Trophy } from "lucide-react";

interface PremiacaoSelecaoTemporadaCardProps {
  onClick: () => void;
}

export default function PremiacaoSelecaoTemporadaCard({
  onClick,
}: PremiacaoSelecaoTemporadaCardProps) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="group flex h-full min-h-56 w-full flex-col items-center justify-center gap-4 rounded-2xl border border-yellow-500/30 bg-linear-to-br from-yellow-500/15 via-amber-500/10 to-background p-6 text-center shadow-lg transition-shadow hover:shadow-yellow-500/20"
    >
      <div className="rounded-full border border-yellow-500/30 bg-yellow-500/15 p-5 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
        <Trophy className="size-10 text-yellow-500" />
      </div>

      <div className="space-y-2">
        <h2 className="text-xl font-extrabold text-yellow-500">
          Seleção da Temporada
        </h2>

        <p className="text-sm text-muted-foreground">
          Conheça os cinco jogadores escolhidos para formar a equipe da
          temporada.
        </p>
      </div>
    </motion.button>
  );
}
