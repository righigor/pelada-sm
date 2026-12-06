import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import type { ResultadoParcialPosicao } from "@/utils/premiacao/apuracao-votos-selecao-temporada";
interface GraficoVotosPosicaoProps {
  resultado: ResultadoParcialPosicao;
}

export function GraficoVotosPosicao({ resultado }: GraficoVotosPosicaoProps) {
  const jogadores = resultado.jogadores;

  const chartConfig = {
    votos: {
      label: "Votos",
      color: "var(--chart-1)",
    },
  };

  const dadosGrafico = jogadores.map((jogador) => ({
    nome: jogador.nome,
    votos: jogador.quantidadeVotos,
  }));

  if (jogadores.length === 0) {
    return (
      <div className="py-10 text-center text-sm text-muted-foreground">
        Ainda não existem votos para esta posição.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="font-semibold">Comparativo de votos</h3>

      <ChartContainer
        config={chartConfig}
        className="h-[300px] w-full aspect-auto"
      >
        <BarChart
          data={dadosGrafico}
          margin={{
            top: 10,
            right: 10,
            left: 0,
            bottom: 65,
          }}
        >
          <CartesianGrid vertical={false} />

          <XAxis
            dataKey="nome"
            tickLine={false}
            axisLine={false}
            interval={0}
            angle={-35}
            textAnchor="end"
            height={75}
            tick={{ fontSize: 11 }}
          />

          <YAxis
            type="number"
            allowDecimals={false}
            tickLine={false}
            axisLine={false}
            width={35}
          />

          <ChartTooltip content={<ChartTooltipContent />} />

          <Bar
            dataKey="votos"
            fill="var(--color-votos)"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ChartContainer>
    </div>
  );
}
