import { motion } from "motion/react";
import type { DuplaType } from "@/utils/estatisticas/duplas-helper";

interface StorySelecaoProps {
  jogadores: DuplaType[];
  jogadorPrincipalNome: string;
  jogadorPrincipalFoto: string | null;
  totalPartidas?: number;
}

interface JogadorQuadra {
  id: string;
  nome: string;
  fotoUrl: string | null;
  partidas: number;
  posicao: string;
  principal?: boolean;
}

function JogadorCard({
  jogador,
  delay,
}: {
  jogador: JogadorQuadra;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.65, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay,
        duration: 0.55,
        type: "spring",
        stiffness: 115,
        damping: 13,
      }}
      className="relative z-10 flex w-28 flex-col items-center"
    >
      {/* Foto */}
      <div
        className={`relative size-20 overflow-hidden rounded-2xl border bg-[#172033] ${
          jogador.principal
            ? "border-[#60A5FA] shadow-[0_0_24px_rgba(37,99,235,0.45)]"
            : "border-white/80 shadow-[0_4px_18px_rgba(0,0,0,0.3)]"
        }`}
      >
        {jogador.fotoUrl ? (
          <img
            src={jogador.fotoUrl}
            alt={jogador.nome}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xl font-black text-[#60A5FA]">
            {jogador.nome.slice(0, 1).toUpperCase()}
          </div>
        )}
      </div>

      {/* Nome */}
      <p className="mt-2 w-full truncate text-center text-xs font-black text-white">
        {jogador.nome}
      </p>

      {/* Partidas */}
      {jogador.posicao != "Pivô" && (
        <p className="mt-1 text-[10px] font-medium text-white/60">
          {jogador.partidas} {jogador.partidas === 1 ? "partida" : "partidas"}
        </p>
      )}
    </motion.div>
  );
}

export default function StorySelecao({
  jogadores,
  jogadorPrincipalNome,
  jogadorPrincipalFoto,
  totalPartidas = 0,
}: StorySelecaoProps) {
  const companheiros = jogadores
    .filter(
      (dupla) =>
        dupla.nome1 === jogadorPrincipalNome ||
        dupla.nome2 === jogadorPrincipalNome,
    )
    .map((dupla) => {
      const principalEhPrimeiro = dupla.nome1 === jogadorPrincipalNome;

      return {
        id: principalEhPrimeiro ? dupla.id2 : dupla.id1,
        nome: principalEhPrimeiro ? dupla.nome2 : dupla.nome1,
        fotoUrl: principalEhPrimeiro ? dupla.fotoUrl2 : dupla.fotoUrl1,
        partidas: dupla.vezesJuntos,
      };
    })
    .filter(
      (jogador, index, lista) =>
        lista.findIndex((item) => item.id === jogador.id) === index,
    );

  // O ranking já chega ordenado pela frequência de partidas juntos.
  const [companheiroMaisFrequente, segundoCompanheiro, terceiroCompanheiro] =
    companheiros;

  const pivo: JogadorQuadra = {
    id: "jogador-principal",
    nome: jogadorPrincipalNome,
    fotoUrl: jogadorPrincipalFoto,
    partidas: totalPartidas,
    posicao: "Pivô",
    principal: true,
  };

  const fixo: JogadorQuadra | null = companheiroMaisFrequente
    ? {
        ...companheiroMaisFrequente,
        posicao: "Fixo",
      }
    : null;

  const alas: JogadorQuadra[] = [segundoCompanheiro, terceiroCompanheiro]
    .filter((jogador) => jogador !== undefined)
    .map((jogador) => ({
      ...jogador,
      posicao: "Ala",
    }));

  return (
    <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-[#0B1120] px-4 pb-20 pt-14 text-white">
      {/* Iluminação de fundo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="pointer-events-none absolute -right-32 top-24 size-72 rounded-full bg-[#2563EB]/15 blur-[100px]"
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="pointer-events-none absolute -left-32 bottom-20 size-72 rounded-full bg-[#60A5FA]/10 blur-[100px]"
      />

      {/* Cabeçalho */}
      <motion.header
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 shrink-0 text-center"
      >
        <p className="text-[9px] font-black uppercase tracking-[0.35em] text-[#60A5FA]">
          Pelada SM · Retrospectiva
        </p>

        <h1 className="mt-2 text-2xl font-black uppercase tracking-tight">
          Minhas Maiores <span className="text-[#60A5FA]">Parcerias</span>
        </h1>

        <p className="mt-1 text-[11px] text-white/50">
          Quem mais dividiu a quadra com {jogadorPrincipalNome} nesta temporada
        </p>
      </motion.header>

      {/* Quadra */}
      <div className="relative mx-auto my-3 min-h-0 w-full max-w-[360px] flex-1">
        <svg
          viewBox="0 0 360 600"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Contorno da quadra */}
          <motion.rect
            x="5"
            y="5"
            width="350"
            height="590"
            rx="5"
            stroke="#60A5FA"
            strokeWidth="2"
            strokeOpacity=".5"
            pathLength={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeInOut", delay: 0.15 }}
          />

          {/* Linha central */}
          <motion.path
            d="M5 300H355"
            stroke="#60A5FA"
            strokeWidth="2"
            strokeOpacity=".45"
            pathLength={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeInOut", delay: 0.75 }}
          />

          {/* Círculo central */}
          <motion.circle
            cx="180"
            cy="300"
            r="48"
            stroke="#60A5FA"
            strokeWidth="2"
            strokeOpacity=".45"
            pathLength={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: "easeInOut", delay: 0.95 }}
          />

          <motion.circle
            cx="180"
            cy="300"
            r="3"
            fill="#60A5FA"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.7, scale: 1 }}
            transition={{ duration: 0.3, delay: 1.8 }}
          />

          {/* Área de meta superior */}
          <motion.path
            d="M120 5 A60 60 0 0 0 240 5"
            stroke="#60A5FA"
            strokeWidth="2"
            strokeOpacity=".45"
            pathLength={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut", delay: 1.2 }}
          />

          {/* Área de meta inferior */}
          <motion.path
            d="M120 595 A60 60 0 0 1 240 595"
            stroke="#60A5FA"
            strokeWidth="2"
            strokeOpacity=".45"
            pathLength={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut", delay: 1.4 }}
          />

          {/* Marcas de pênalti */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.65 }}
            transition={{ duration: 0.4, delay: 1.8 }}
            fill="#60A5FA"
          >
            <circle cx="180" cy="75" r="3" />
            <circle cx="180" cy="525" r="3" />
          </motion.g>
        </svg>

        {/* Pivô: jogador da retrospectiva */}
        <div className="absolute left-1/2 top-[7%] -translate-x-1/2">
          <JogadorCard jogador={pivo} delay={1.45} />
        </div>

        {/* Alas */}
        <div className="absolute left-0 right-0 top-[40%] flex justify-between">
          {alas.map((ala, index) => (
            <JogadorCard
              key={ala.id}
              jogador={ala}
              delay={1.9 + index * 0.25}
            />
          ))}
        </div>

        {/* Fixo: companheiro mais frequente */}
        {fixo && (
          <div className="absolute bottom-[7%] left-1/2 -translate-x-1/2">
            <JogadorCard jogador={fixo} delay={2.4} />
          </div>
        )}
      </div>

      {/* Rodapé */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 2.8 }}
        className="relative z-10 shrink-0 text-center text-[9px] font-bold uppercase tracking-[0.22em] text-white/35"
      >
        Uma temporada construída em equipe
      </motion.p>
    </div>
  );
}
