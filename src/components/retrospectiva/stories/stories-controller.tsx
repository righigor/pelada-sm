/* eslint-disable react-hooks/set-state-in-effect */
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import type { RetrospectivaStory } from "@/utils/retrospectiva/calcular-retrospectiva";
import type { JogadorNewResponseType } from "@/types/jogadores/Jogador";
import StoryAbertura from "./story-abertura";
import { Pause, Play } from "lucide-react";
import StoryParticipacao from "./story-participacao";
import StoryMesMaisAtivo from "./story-mes-ativo";
import StoryRecordeGols from "./story-recorde-gols";
import StoryRecordeAssistencias from "./story-recorde-assistencias";
import StoryMelhorPartida from "./story-melhor-partida";
import StoryMesMaisOfensivo from "./story-mes-mais-ofensivo";
import StoryMvp from "./story-mvp";
import StoryPremiacao from "./story-premiacao";
import StoryEncerramento from "./story-encerramento";
import { StoryCompartilhamento } from "./story-compartilhamento";
import StoryDuplas from "./story-duplas";
import StorySelecao from "./story-selecao";

interface StoriesControllerProps {
  stories: RetrospectivaStory[];
  jogador: Pick<JogadorNewResponseType, "nome" | "fotoUrl">;
}

const STORY_DURATION = 7000;

export default function StoriesController({
  stories,
  jogador,
}: StoriesControllerProps) {
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [pausado, setPausado] = useState(false);

  const tempoRestante = useRef(STORY_DURATION);
  const inicioContagem = useRef(0);

  const storyAtual = stories[indiceAtual];
  const ehCompartilhamento = storyAtual?.tipo === "COMPARTILHAMENTO";

  const avancar = useCallback(() => {
    setIndiceAtual((atual) => Math.min(atual + 1, stories.length - 1));
  }, [stories.length]);

  const voltar = useCallback(() => {
    setIndiceAtual((atual) => Math.max(atual - 1, 0));
  }, []);

  const pausar = useCallback(() => {
    if (pausado) return;

    const tempoDecorrido = Date.now() - inicioContagem.current;

    tempoRestante.current = Math.max(0, tempoRestante.current - tempoDecorrido);

    setPausado(true);
  }, [pausado]);

  const retomar = useCallback(() => {
    setPausado(false);
  }, []);

  useEffect(() => {
    tempoRestante.current = STORY_DURATION;
    setPausado(false);
  }, [indiceAtual]);

  // O story de compartilhamento não avança automaticamente.
  useEffect(() => {
    if (pausado || !storyAtual || ehCompartilhamento) return;

    inicioContagem.current = Date.now();

    const timeout = window.setTimeout(avancar, tempoRestante.current);

    return () => window.clearTimeout(timeout);
  }, [indiceAtual, pausado, avancar, storyAtual, ehCompartilhamento]);

  if (!storyAtual) return null;

  function renderStory() {
    switch (storyAtual.tipo) {
      case "ABERTURA":
        return (
          <StoryAbertura jogador={jogador} temporada={storyAtual.temporada} />
        );

      case "PARTICIPACAO":
        return (
          <StoryParticipacao
            totalPartidas={storyAtual.totalPartidas}
            nomeJogador={jogador.nome}
          />
        );

      case "MES_MAIS_ATIVO":
        return (
          <StoryMesMaisAtivo
            mes={storyAtual.mes}
            totalPartidas={storyAtual.totalPartidas}
          />
        );

      case "RECORDE_GOLS":
        return <StoryRecordeGols gols={storyAtual.gols} />;

      case "RECORDE_ASSISTENCIAS":
        return (
          <StoryRecordeAssistencias assistencias={storyAtual.assistencias} />
        );

      case "MELHOR_PARTIDA":
        return (
          <StoryMelhorPartida
            gols={storyAtual.gols}
            assistencias={storyAtual.assistencias}
            data={storyAtual.data}
          />
        );

      case "MES_MAIS_OFENSIVO":
        return (
          <StoryMesMaisOfensivo
            mes={storyAtual.mes}
            participacoesOfensivas={storyAtual.participacoesOfensivas}
          />
        );

      case "DUPLAS":
        return (
          <StoryDuplas
            duplaMaisFrequente={storyAtual.duplaMaisFrequente}
            duplaMaisOfensiva={storyAtual.duplaMaisOfensiva}
          />
        );

      case "SELECAO":
        return (
          <StorySelecao
            jogadores={storyAtual.jogadores}
            jogadorPrincipalNome={jogador.nome}
            jogadorPrincipalFoto={jogador.fotoUrl ?? null}
            totalPartidas={storyAtual.totalPartidas}
          />
        );

      case "MVP":
        return (
          <StoryMvp
            total={storyAtual.total}
            mvpGeral={storyAtual.mvpGeral}
            mvpPorTime={storyAtual.mvpPorTime}
            partidasComMvp={storyAtual.partidasComMvp}
          />
        );
      case "PREMIACAO":
        return (
          <StoryPremiacao premiacao={storyAtual.premiacao} pausado={pausado} />
        );

      case "ENCERRAMENTO":
        return (
          <StoryEncerramento
            temporada={storyAtual.temporada}
            nomeJogador={jogador.nome}
          />
        );

      case "COMPARTILHAMENTO":
        return (
          <StoryCompartilhamento
            nomeJogador={jogador.nome}
            temporada={storyAtual.estatisticas.temporada}
            estatisticas={storyAtual.estatisticas}
          />
        );

      default:
        return null;
    }
  }

  return (
    <main
      className="fixed inset-0 z-[100] overflow-hidden bg-[#0B1120] touch-pan-y"
      onPointerDown={ehCompartilhamento ? undefined : pausar}
      onPointerUp={ehCompartilhamento ? undefined : retomar}
      onPointerCancel={ehCompartilhamento ? undefined : retomar}
      onContextMenu={(event) => event.preventDefault()}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("button")) return;
      }}
    >
      <style>
        {`
          @keyframes story-progress {
            from { transform: scaleX(0); }
            to { transform: scaleX(1); }
          }
        `}
      </style>

      <div className="absolute top-0 left-0 right-0 z-50 flex items-center gap-3 px-4 pt-4">
        {/* Barras de progresso */}
        <div className="flex flex-1 items-center gap-1.5">
          {stories.map((story, index) => (
            <div
              key={story.id}
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/25"
            >
              <div
                className="h-full origin-left rounded-full bg-[#2563EB]"
                style={{
                  width: "100%",
                  transform:
                    index < indiceAtual
                      ? "scaleX(1)"
                      : index > indiceAtual || ehCompartilhamento
                        ? "scaleX(0)"
                        : undefined,
                  animation:
                    index === indiceAtual && !ehCompartilhamento
                      ? `story-progress ${STORY_DURATION}ms linear forwards`
                      : "none",
                  animationPlayState: pausado ? "paused" : "running",
                }}
              />
            </div>
          ))}
        </div>

        {/* Controle de reprodução */}
        <button
          type="button"
          aria-label={
            pausado ? "Continuar retrospectiva" : "Pausar retrospectiva"
          }
          onPointerDown={(event) => event.stopPropagation()}
          onPointerUp={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation();

            if (pausado) {
              retomar();
            } else {
              pausar();
            }
          }}
          className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/40 text-[#60A5FA] backdrop-blur-md transition-colors hover:bg-white/10"
        >
          {pausado ? (
            <Play size={17} fill="currentColor" />
          ) : (
            <Pause size={17} fill="currentColor" />
          )}
        </button>
      </div>

      <motion.div
        key={storyAtual.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="h-full w-full"
      >
        {renderStory()}
      </motion.div>

      <div className="absolute inset-0 z-40 flex">
        <button
          type="button"
          onClick={voltar}
          className="h-full w-1/2"
          aria-label="Voltar story"
        />
        <button
          type="button"
          onClick={avancar}
          className="h-full w-1/2"
          aria-label="Avançar story"
        />
      </div>

      <div className="pointer-events-none absolute bottom-5 left-0 right-0 z-50 flex justify-center">
        {!ehCompartilhamento && (
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
            {pausado ? "Pausado" : "Toque para avançar"}
          </span>
        )}
      </div>
    </main>
  );
}
