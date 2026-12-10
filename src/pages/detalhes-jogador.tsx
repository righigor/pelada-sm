import { useParams, Link } from "react-router-dom";
import { useGetJogadorDetails } from "@/hooks/jogadores/use-get-jogador-by-id";
import JogadorHeaderDetalhes from "@/components/jogador-header-detalhes";
import JogadorTimesDetalhes from "@/components/jogador-times-detalhes";
import CompanheirosDeTime from "@/components/companheiros-de-time";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { JogadorDetalhesStatsType } from "@/types/jogadores/Jogador";
import { PlayerHeatmap } from "@/components/heatmap-presenca";
import { Sparkles } from "lucide-react";

export default function DetalhesJogadorPage() {
  const { id } = useParams<{ id: string }>();
  const { data: jogador, isPending, error } = useGetJogadorDetails(id || "");
  const anoAtual = new Date().getFullYear().toString();
  const [temporada, setTemporada] = useState<string>(anoAtual);

  if (isPending) {
    return (
      <div className="p-8 text-center">Carregando detalhes do jogador...</div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center text-red-600">Erro: {error.message}</div>
    );
  }

  if (!jogador) {
    return <div className="p-8 text-center">Jogador não encontrado.</div>;
  }

  const anosDisponiveis = Object.keys(jogador.stats.temporadas || {}).sort(
    (a, b) => b.localeCompare(a),
  );

  if (!anosDisponiveis.includes(anoAtual)) {
    anosDisponiveis.unshift(anoAtual);
  }

  const statsExibicao =
    temporada === "all"
      ? jogador.stats
      : jogador.stats.temporadas?.[temporada] ||
        ({
          gols: 0,
          assistencias: 0,
          golsContra: 0,
          partidas: 0,
          defesasDificeis: 0,
          mvpsGeral: 0,
          mvpsPorTime: 0,
          times: {},
          companheiros: {},
        } as JogadorDetalhesStatsType);

  const mesAtual = new Date().getMonth(); // Janeiro = 0, dezembro = 11
  const mostrarRetrospectiva = mesAtual === 11;

  console.log(mostrarRetrospectiva, "mostrarRetrospectiva");

  return (
    <div className="container mx-auto space-y-8 p-4 sm:p-8">
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {mostrarRetrospectiva && (
          <Link
            to={`/jogadores/${jogador.id}/retrospectiva/${anoAtual}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/20 transition-all hover:bg-[#1D4ED8] hover:shadow-blue-900/30"
          >
            <Sparkles size={18} />
            Ver retrospectiva {anoAtual}
          </Link>
        )}

        <div className="ml-auto flex items-center justify-end gap-4">
          <span className="text-sm font-medium text-zinc-400">
            Filtrar Temporada:
          </span>

          <Select value={temporada} onValueChange={setTemporada}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Selecione o ano" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">Histórico Geral</SelectItem>

              {anosDisponiveis.map((ano) => (
                <SelectItem key={ano} value={ano}>
                  Temporada {ano}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <JogadorHeaderDetalhes
        jogador={jogador}
        statsExibicao={statsExibicao}
        temporada={temporada}
      />

      <JogadorTimesDetalhes jogador={jogador} statsExibicao={statsExibicao} />

      <PlayerHeatmap jogadorId={jogador.id} />

      <CompanheirosDeTime jogador={jogador} statsExibicao={statsExibicao} />
    </div>
  );
}
