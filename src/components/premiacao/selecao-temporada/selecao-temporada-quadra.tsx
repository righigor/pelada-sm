
import { motion } from "motion/react";
import { CircleHelp, Check } from "lucide-react";
import AvatarLoad from "@/components/avatar-load";
import type { SelecaoDaTemporada } from "@/types/premiacao/Resultado";

type Posicao = keyof SelecaoDaTemporada;

interface SelecaoTemporadaQuadraProps {
  selecao: SelecaoDaTemporada;
  revelados: Posicao[];
  onRevelar: (posicao: Posicao) => void;
}

const jogadores: {
  chave: Posicao;
  nome: string;
  left?: string;
  top: string;
}[] = [
  { chave: "pivo", nome: "Pivô", top: "15%" },
  { chave: "alaEsquerdo", nome: "Ala esquerdo", left: "25%", top: "34%" },
  { chave: "alaDireito", nome: "Ala direito", left: "75%", top: "34%" },
  { chave: "fixo", nome: "Fixo", top: "58%" },
  { chave: "goleiro", nome: "Goleiro", top: "78%" },
];

export default function SelecaoTemporadaQuadra({
  selecao,
  revelados,
  onRevelar,
}: SelecaoTemporadaQuadraProps) {
  return (
    <div className="relative mx-auto h-[850px] w-full max-w-xl overflow-hidden rounded-xl border-2 border-white shadow-lg sm:h-auto sm:aspect-[2/3]">
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "#bd8952",
          backgroundImage: `
            repeating-linear-gradient(
              0deg,
              transparent 0px,
              transparent 38px,
              rgba(85, 48, 20, 0.35) 39px,
              rgba(85, 48, 20, 0.35) 41px
            ),
            repeating-linear-gradient(
              90deg,
              #d5a36b 0px,
              #d5a36b 58px,
              #bd8952 59px,
              #bd8952 116px
            )
          `,
        }}
      />

      <svg
        viewBox="0 0 600 900"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        <g fill="none" stroke="white" strokeWidth="4" opacity="0.95">
          <rect x="20" y="20" width="560" height="860" />
          <line x1="20" y1="450" x2="580" y2="450" />
          <circle cx="300" cy="450" r="75" />
          <path d="M 110 20 A 120 120 0 0 0 230 140 L 370 140 A 120 120 0 0 0 490 20" />
          <path d="M 110 880 A 120 120 0 0 1 230 760 L 370 760 A 120 120 0 0 1 490 880" />
          <circle cx="300" cy="140" r="4" fill="white" />
          <circle cx="300" cy="760" r="4" fill="white" />
          <rect x="230" y="2" width="140" height="18" />
          <rect x="230" y="880" width="140" height="18" />
        </g>
      </svg>

      {jogadores.map(({ chave, nome, left, top }) => {
        const jogador = selecao[chave];
        const revelado = revelados.includes(chave);

        return (
          <div
            key={chave}
            className="absolute -translate-x-1/2"
            style={{ left: left ?? "50%", top }}
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onRevelar(chave)}
              className={`flex w-32 flex-col items-center gap-2 rounded-xl border p-3 text-white shadow-lg backdrop-blur-sm transition-colors sm:w-36 ${
                revelado
                  ? "border-yellow-300/70 bg-black/70"
                  : "border-white/40 bg-black/50 hover:bg-black/75"
              }`}
            >
              {revelado ? (
                <>
                  <AvatarLoad
                    jogador={{
                      nome: jogador.nome,
                      fotoUrl: jogador.fotoUrl,
                    }}
                    avatarSizeClasses="size-14 sm:size-16"
                  />

                  <span className="max-w-full truncate text-xs font-bold">
                    {jogador.nome}
                  </span>

                  <span className="flex items-center gap-1 rounded-full border border-yellow-300/50 bg-yellow-500/20 px-2 py-0.5 text-[10px] font-medium text-yellow-200">
                    <Check size={11} />
                    {nome}
                  </span>
                </>
              ) : (
                <>
                  <CircleHelp className="size-14 sm:size-16" />
                  <span className="max-w-full truncate text-xs font-bold">
                    {nome}
                  </span>
                  <span className="text-[10px] text-white/80">
                    Revelar jogador
                  </span>
                </>
              )}
            </motion.button>
          </div>
        );
      })}
    </div>
  );
}
