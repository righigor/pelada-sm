
import { motion } from "motion/react";
import { Handshake, Users, Zap } from "lucide-react";
import type { DuplaType } from "@/utils/estatisticas/duplas-helper";

interface StoryDuplasProps {
  duplaMaisFrequente: DuplaType | null;
  duplaMaisOfensiva: DuplaType | null;
}

const animacaoFrequencia = {
  hidden: {
    opacity: 0,
    x: -45,
    rotate: -4,
  },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const animacaoOfensiva = {
  hidden: {
    opacity: 0,
    scale: 0.78,
    y: 35,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const animacaoDuplaCompleta = {
  hidden: {
    opacity: 0,
    scale: 0.85,
    rotateX: 12,
  },
  visible: {
    opacity: 1,
    scale: 1,
    rotateX: 0,
    transition: {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function StoryDuplas({
  duplaMaisFrequente,
  duplaMaisOfensiva,
}: StoryDuplasProps) {
  if (!duplaMaisFrequente && !duplaMaisOfensiva) return null;

  const obterIdsOrdenados = (dupla: DuplaType) =>
    [dupla.id1, dupla.id2].sort().join("_");

  const mesmaDupla =
    !!duplaMaisFrequente &&
    !!duplaMaisOfensiva &&
    obterIdsOrdenados(duplaMaisFrequente) ===
      obterIdsOrdenados(duplaMaisOfensiva);

  const renderJogadores = (dupla: DuplaType, tipo: string) => {
    const jogadores = [
      {
        id: dupla.id1,
        nome: dupla.nome1,
        fotoUrl: dupla.fotoUrl1,
      },
      {
        id: dupla.id2,
        nome: dupla.nome2,
        fotoUrl: dupla.fotoUrl2,
      },
    ];

    return (
      <div className="flex items-start justify-center gap-3">
        {jogadores.map((jogador, index) => {
          const iniciais = jogador.nome
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((parte) => parte[0])
            .join("")
            .toUpperCase();

          return (
            <motion.div
              key={jogador.id}
              initial={{
                opacity: 0,
                x:
                  tipo === "frequencia"
                    ? index === 0
                      ? -35
                      : 35
                    : 0,
                y: tipo === "ofensiva" ? 25 : 12,
                scale: 0.8,
              }}
              animate={{
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
              }}
              transition={{
                duration: 0.6,
                delay: 0.2 + index * 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex min-w-0 flex-1 flex-col items-center"
            >
              <div className="relative size-20 overflow-hidden rounded-xl border-2 border-[#60A5FA]/50 bg-[#172033] shadow-[0_0_20px_rgba(37,99,235,0.18)]">
                {jogador.fotoUrl ? (
                  <img
                    src={jogador.fotoUrl}
                    alt={jogador.nome}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-2xl font-black text-[#60A5FA]">
                    {iniciais}
                  </div>
                )}
              </div>

              <p className="mt-2 max-w-full break-words text-center text-xs font-black uppercase leading-tight text-white">
                {jogador.nome}
              </p>
            </motion.div>
          );
        })}
      </div>
    );
  };

  const renderIndicador = (
    icone: "frequencia" | "ofensiva",
    titulo: string,
    descricao: string,
    valor: number,
    delay: number,
    tipo: string,
  ) => (
    <motion.div
      initial={{
        opacity: 0,
        x: tipo === "frequencia" ? -20 : 20,
        scale: 0.92,
      }}
      animate={{
        opacity: 1,
        x: 0,
        scale: 1,
      }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="flex items-center justify-between gap-3 rounded-2xl bg-[#0B1120] px-3 py-2"
    >
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/20 text-[#60A5FA]">
          {icone === "frequencia" ? (
            <Users size={19} />
          ) : (
            <Zap size={19} />
          )}
        </div>

        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-white/40">
            {titulo}
          </p>
          <p className="text-xs font-semibold text-white/80">
            {descricao}
          </p>
        </div>
      </div>

      <motion.span
        initial={{
          opacity: 0,
          scale: 0.4,
          y: 12,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.5,
          delay: delay + 0.15,
          type: "spring",
          stiffness: 180,
          damping: 12,
        }}
        className="shrink-0 text-2xl font-black tracking-tight text-[#60A5FA]"
      >
        {valor}
      </motion.span>
    </motion.div>
  );

  const renderCard = (
    dupla: DuplaType,
    tipo: "frequencia" | "ofensiva" | "ambos",
    delay: number,
  ) => {
    const variants =
      tipo === "frequencia"
        ? animacaoFrequencia
        : tipo === "ofensiva"
          ? animacaoOfensiva
          : animacaoDuplaCompleta;

    const entradaJogadores =
      tipo === "frequencia"
        ? "frequencia"
        : tipo === "ofensiva"
          ? "ofensiva"
          : "ambos";

    return (
      <motion.div
        key={`${dupla.id1}-${dupla.id2}-${tipo}`}
        variants={variants}
        initial="hidden"
        animate="visible"
        transition={{ delay }}
        className="relative overflow-hidden rounded-2xl border border-[#60A5FA]/20 bg-[#172033] p-3"
      >
        <div className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-[#2563EB]/10 blur-3xl" />

        {tipo === "ofensiva" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: [0, 0.7, 0.2], scale: [0.3, 1.5, 1] }}
            transition={{ duration: 1, delay: delay + 0.1 }}
            className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-[#2563EB]/20 blur-2xl"
          />
        )}

        <div className="relative z-10">
          {renderJogadores(dupla, entradaJogadores)}

          <div className="mt-2 grid gap-2">
            {(tipo === "frequencia" || tipo === "ambos") &&
              renderIndicador(
                "frequencia",
                "Partidas juntos",
                "Parceria mais frequente",
                dupla.vezesJuntos,
                delay + 0.65,
                tipo,
              )}

            {(tipo === "ofensiva" || tipo === "ambos") &&
              renderIndicador(
                "ofensiva",
                "Dupla mais letal",
                "Gols + assistências",
                dupla.gaJuntos,
                delay + (tipo === "ambos" ? 0.95 : 0.75),
                tipo,
              )}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <main className="relative flex h-[100dvh] min-h-0 w-full flex-col justify-center overflow-hidden bg-[#0B1120] px-4 pb-20 pt-20 text-white">
      {/* Elementos gráficos */}
      <div className="pointer-events-none absolute -right-32 top-[15%] size-80 rounded-full bg-[#2563EB]/10 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 size-80 rounded-full bg-[#60A5FA]/5 blur-[100px]" />

      <div className="pointer-events-none absolute -right-20 top-[38%] h-64 w-80 rotate-[-25deg] border border-[#60A5FA]/[0.07]">
        <div className="absolute -left-8 top-1/2 size-32 -translate-y-1/2 rounded-full border border-[#60A5FA]/[0.07]" />
        <div className="absolute -right-5 top-1/2 size-2 rounded-full bg-[#60A5FA]/20" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col">
        {/* Cabeçalho */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mb-2"
        >
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-3 flex items-center gap-2"
          >
            <Handshake size={17} className="text-[#60A5FA]" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#60A5FA]">
              Conexão dentro de campo
            </span>
          </motion.div>

          <h1 className="text-2xl font-black uppercase leading-[0.95] tracking-tight">
            Grandes parcerias
            <span className="text-[#60A5FA]">.</span>
          </h1>

          <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/50">
            Algumas parcerias fizeram a diferença na sua temporada.
          </p>
        </motion.div>

        {/* Uma dupla que liderou nos dois critérios */}
        {mesmaDupla && duplaMaisFrequente && (
          <>
            <motion.div
              initial={{ opacity: 0, scale: 0.7, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.25,
                type: "spring",
                stiffness: 150,
                damping: 14,
              }}
              className="mb-2 flex items-center justify-center gap-2"
            >
              <div className="h-px w-6 bg-[#60A5FA]/30" />

              <span className="rounded-full border border-[#60A5FA]/30 bg-[#2563EB]/15 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#60A5FA]">
                A dupla da temporada
              </span>

              <div className="h-px w-6 bg-[#60A5FA]/30" />
            </motion.div>

            {renderCard(duplaMaisFrequente, "ambos", 0.3)}
          </>
        )}

        {/* Duplas diferentes */}
        {!mesmaDupla && (
          <div className="flex flex-col gap-2">
            {duplaMaisFrequente &&
              renderCard(duplaMaisFrequente, "frequencia", 0.2)}

            {duplaMaisOfensiva &&
              renderCard(
                duplaMaisOfensiva,
                "ofensiva",
                duplaMaisFrequente ? 0.4 : 0.2,
              )}
          </div>
        )}

        {/* Assinatura */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.5 }}
          className="mt-2 flex items-center justify-center gap-2"
        >
          <div className="h-px w-8 bg-[#60A5FA]/30" />

          <p className="text-center text-[9px] font-bold uppercase tracking-[0.25em] text-white/30">
            Pelada SM · Juntos em campo
          </p>

          <div className="h-px w-8 bg-[#60A5FA]/30" />
        </motion.div>
      </div>
    </main>
  );
}
