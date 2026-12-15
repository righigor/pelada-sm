import { useMemo } from "react";
import { useParams } from "react-router-dom";

import { useGetJogadorDetails } from "@/hooks/jogadores/use-get-jogador-by-id";
import { useGetAllPartidas } from "@/hooks/partida/use-get-all-partidas";
import { useGetPremiosJogador } from "@/hooks/premiacao/use-get-premiacao-jogador";

import {
  calcularRetrospectiva,
  gerarStoriesRetrospectiva,
} from "@/utils/retrospectiva/calcular-retrospectiva";

import StoriesController from "@/components/retrospectiva/stories/stories-controller";
import { useGetAllJogadores } from "@/hooks/jogadores/use-get-all-jogadores";

export default function RetrospectivaJogadorPage() {
  const { id, temporada } = useParams<{
    id: string;
    temporada: string;
  }>();

  const {
    data: jogador,
    isPending: carregandoJogador,
    error: erroJogador,
  } = useGetJogadorDetails(id || "");

  const {
    data: partidas,
    isPending: carregandoPartidas,
    error: erroPartidas,
  } = useGetAllPartidas();

  const {
    data: trofeus,
    isPending: carregandoTrofeus,
    error: erroTrofeus,
  } = useGetPremiosJogador(id);

  const {
    data: jogadores,
    isPending: carregandoJogadores,
    error: erroJogadores,
  } = useGetAllJogadores();

  const temporadaValida = !!temporada && /^\d{4}$/.test(temporada);

  const estatisticas = useMemo(() => {
    if (!id || !temporadaValida || !partidas || !trofeus || !jogadores) {
      return null;
    }

    return calcularRetrospectiva({
      jogadorId: id,
      temporada,
      partidas,
      trofeus,
      jogadores,
    });
  }, [id, temporada, temporadaValida, partidas, trofeus, jogadores]);

  const stories = useMemo(() => {
    if (!estatisticas) return [];

    return gerarStoriesRetrospectiva(estatisticas);
  }, [estatisticas]);

  if (!id || !temporadaValida) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#090B09] p-6 text-center text-white">
        Temporada ou jogador inválido.
      </div>
    );
  }

  if (
    carregandoJogador ||
    carregandoPartidas ||
    carregandoTrofeus ||
    carregandoJogadores
  ) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#090B09] text-white">
        Preparando sua retrospectiva...
      </div>
    );
  }

  const erro = erroJogador || erroPartidas || erroTrofeus || erroJogadores;

  if (erro) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#090B09] p-6 text-center text-white">
        Não foi possível carregar a retrospectiva.
      </div>
    );
  }

  if (!jogador || !estatisticas || stories.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#090B09] p-6 text-center text-white">
        Não foi possível gerar esta retrospectiva.
      </div>
    );
  }

  return (
    <StoriesController
      stories={stories}
      jogador={{
        nome: jogador.nome,
        fotoUrl: jogador.fotoUrl,
      }}
    />
  );
}
