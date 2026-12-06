import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { ResultadoParcialCategoria } from "@/utils/premiacao/apurar-votos-categorias";

interface DialogDetalhesCategoriaProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  categoriaNome: string;
  resultadoParcial?: ResultadoParcialCategoria;
}

export function DialogDetalhesCategoria({
  open,
  onOpenChange,
  categoriaNome,
  resultadoParcial,
}: DialogDetalhesCategoriaProps) {
  const jogadores = resultadoParcial?.jogadores ?? [];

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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{categoriaNome}</DialogTitle>
          <DialogDescription>
            Resultado parcial da votação pública.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="rounded-lg bg-muted/40 p-4">
            <p className="text-sm text-muted-foreground">
              Total de votos recebidos
            </p>

            <p className="text-2xl font-bold">
              {resultadoParcial?.totalVotos ?? 0}
            </p>
          </div>

          {jogadores.length > 0 ? (
            <>
              <div className="space-y-3">
                <h3 className="font-semibold">Votos por jogador</h3>

                <div className="space-y-3">
                  {jogadores.map((jogador) => (
                    <div
                      key={jogador.jogadorId}
                      className="flex items-center gap-3"
                    >
                      <div className="size-10 shrink-0 overflow-hidden rounded-full bg-muted">
                        {jogador.fotoUrl ? (
                          <img
                            src={jogador.fotoUrl}
                            alt={jogador.nome}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-xs font-bold">
                            {jogador.nome.substring(0, 2).toUpperCase()}
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {jogador.nome}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {jogador.quantidadeVotos} votos
                        </p>
                      </div>

                      <span className="text-sm font-semibold tabular-nums">
                        {jogador.percentual.toFixed(1)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold">Comparativo de votos</h3>

                <ChartContainer
                  config={chartConfig}
                  className="h-[320px] w-full aspect-auto"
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
            </>
          ) : (
            <div className="py-10 text-center text-sm text-muted-foreground">
              Ainda não existem votos para esta categoria.
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
