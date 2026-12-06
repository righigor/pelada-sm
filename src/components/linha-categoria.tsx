import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { funcoesPremiacoes } from "@/utils/dicionario/funcoes-premiacoes";
import type { ResultadoParcialCategoria } from "@/utils/premiacao/apurar-votos-categorias";
import { DialogDetalhesCategoria } from "./premiacao/dialog-detalhes-categoria";
import type { ResultadoParcialSelecaoTemporada } from "@/utils/premiacao/apuracao-votos-selecao-temporada";
import { DialogSelecaoTemporada } from "./premiacao/selecao-temporada/dialog-selecao-temporada";
import { SELECAO_TEMPORADA } from "@/utils/constants";

interface LinhaCategoriaProps {
  cat: {
    idCategoria: string;
    nome: string;
    tipoCalculo: "AUTOMATICO" | "MANUAL";
    funcaoReferencia: string | null;
  };
  resultadoParcial?: ResultadoParcialCategoria;
  resultadoSelecaoTemporada?: ResultadoParcialSelecaoTemporada;
  carregandoResultado?: boolean;
}

export function LinhaCategoria({
  cat,
  resultadoParcial,
  resultadoSelecaoTemporada,
  carregandoResultado,
}: LinhaCategoriaProps) {
  const [dialogAberto, setDialogAberto] = useState(false);

  const ehSelecaoTemporada = cat.nome === SELECAO_TEMPORADA;

  const funcaoDeCalculo = cat.funcaoReferencia
    ? funcoesPremiacoes[cat.funcaoReferencia]
    : null;

  const {
    data: resultadoAutomatico,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["parcial_categoria", cat.idCategoria],
    queryFn: async () => {
      if (!funcaoDeCalculo) return null;
      return await funcaoDeCalculo();
    },
    enabled: cat.tipoCalculo === "AUTOMATICO" && !!funcaoDeCalculo,
    staleTime: 1000 * 60 * 5,
  });

  const lideresParciais =
    resultadoParcial?.jogadores.filter((jogador) =>
      resultadoParcial.lideres.includes(jogador.jogadorId),
    ) ?? [];

  const conteudoCategoria = (
    <>
      <div className="space-y-1 pr-2">
        <p className="flex items-center gap-1.5 font-medium">🏆 {cat.nome}</p>

        <p className="text-[0.75rem] leading-tight text-muted-foreground">
          {cat.tipoCalculo === "AUTOMATICO"
            ? "Cálculo Automático"
            : "Votação pública"}
        </p>
      </div>

      <div className="flex items-center gap-3">
        {cat.tipoCalculo === "AUTOMATICO" && isLoading && (
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Loader2 className="h-3 w-3 animate-spin text-primary" />
            <span>Calculando...</span>
          </div>
        )}

        {cat.tipoCalculo === "AUTOMATICO" && error && (
          <p className="text-xs font-medium text-destructive">
            Erro ao calcular
          </p>
        )}

        {resultadoAutomatico && (
          <div className="flex items-center gap-3 text-right">
            <div>
              <p className="text-sm font-bold leading-tight text-primary">
                {resultadoAutomatico.vencedorNome}
              </p>

              <p className="text-[0.7rem] text-muted-foreground">
                {resultadoAutomatico.detalhes}
              </p>
            </div>

            <div className="size-10 shrink-0 overflow-hidden rounded-md">
              {resultadoAutomatico.vencedorFotoUrl ? (
                <img
                  src={resultadoAutomatico.vencedorFotoUrl}
                  alt={resultadoAutomatico.vencedorNome}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-muted text-[10px] font-bold text-muted-foreground">
                  {resultadoAutomatico.vencedorNome
                    .substring(0, 2)
                    .toUpperCase()}
                </div>
              )}
            </div>
          </div>
        )}

        {cat.tipoCalculo === "MANUAL" && (
          <div className="flex items-center gap-3 text-right">
            {lideresParciais.length > 0 ? (
              <>
                <div>
                  <p className="text-sm font-bold leading-tight text-primary">
                    {lideresParciais.length > 1
                      ? "Empate na liderança"
                      : lideresParciais[0].nome}
                  </p>

                  <p className="text-[0.7rem] text-muted-foreground">
                    {lideresParciais.length > 1
                      ? `${lideresParciais.length} jogadores empatados`
                      : `${lideresParciais[0].quantidadeVotos} votos`}
                  </p>
                </div>

                {lideresParciais.length === 1 && (
                  <div className="size-10 shrink-0 overflow-hidden rounded-md">
                    {lideresParciais[0].fotoUrl ? (
                      <img
                        src={lideresParciais[0].fotoUrl}
                        alt={lideresParciais[0].nome}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-muted text-[10px] font-bold text-muted-foreground">
                        {lideresParciais[0].nome.substring(0, 2).toUpperCase()}
                      </div>
                    )}
                  </div>
                )}
              </>
            ) : (
              <p className="text-xs italic text-muted-foreground">
                Ver detalhes
              </p>
            )}
          </div>
        )}

        {cat.tipoCalculo === "AUTOMATICO" &&
          !isLoading &&
          !resultadoAutomatico &&
          !error && (
            <p className="text-xs italic text-muted-foreground">Sem dados</p>
          )}
      </div>
    </>
  );

  const classesCard =
    "flex min-h-[88px] w-full items-center justify-between rounded-lg border bg-background p-4 text-left shadow-sm";

  if (cat.tipoCalculo === "MANUAL") {
    return (
      <>
        <button
          type="button"
          onClick={() => setDialogAberto(true)}
          disabled={carregandoResultado}
          className={`${classesCard} cursor-pointer transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-wait disabled:opacity-60`}
          aria-label={`Ver resultados da categoria ${cat.nome}`}
        >
          {conteudoCategoria}
        </button>

        {ehSelecaoTemporada ? (
          <DialogSelecaoTemporada
            open={dialogAberto}
            onOpenChange={setDialogAberto}
            resultado={resultadoSelecaoTemporada}
            carregando={carregandoResultado}
          />
        ) : (
          <DialogDetalhesCategoria
            open={dialogAberto}
            onOpenChange={setDialogAberto}
            categoriaNome={cat.nome}
            resultadoParcial={resultadoParcial}
          />
        )}
      </>
    );
  }

  return <div className={classesCard}>{conteudoCategoria}</div>;
}
