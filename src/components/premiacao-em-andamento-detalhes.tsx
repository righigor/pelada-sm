import { useMemo } from "react";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { LinhaCategoria } from "./linha-categoria";
import LoadingButton from "./loading-button";
import type {
  PremiacaoEdicao,
  SelecaoDaTemporada,
} from "@/types/premiacao/Resultado";
import { useGetVotosPremiacao } from "@/hooks/premiacao/GET/use-get-votos-premiacao";
import { useGetJogadoresResumoPremiacao } from "@/hooks/jogadores/GET/use-get-jogadores-resumo-premiacao";
import { useGetResultadosAutomaticosPremiacao } from "@/hooks/premiacao/GET/use-get-resultados-automaticos-premiacao";
import { apurarVotosCategorias } from "@/utils/premiacao/apurar-votos-categorias";
import { apurarVotosSelecaoTemporada } from "@/utils/premiacao/apuracao-votos-selecao-temporada";
import { SELECAO_TEMPORADA } from "@/utils/constants";
import { useSalvarPremiacao } from "@/hooks/premiacao/POST/use-salvar-premiacao";

interface PremiacaoEmAndamentoDetalhesProps {
  p: PremiacaoEdicao;
  setPremiacaoSelecionada: (p: PremiacaoEdicao | null) => void;
}

interface DadosVencedor {
  vencedorId: string;
  vencedorNome: string;
  vencedorFotoUrl: string | null;
  detalhes: string;
}

export default function PremiacaoEmAndamentoDetalhes({
  p,
  setPremiacaoSelecionada,
}: PremiacaoEmAndamentoDetalhesProps) {
  const temporada = p.dataCriacao
    ? String(new Date(p.dataCriacao).getFullYear())
    : undefined;

  const { data: jogadoresResumo, isLoading: isLoadingJogadoresResumo } =
    useGetJogadoresResumoPremiacao(temporada);

  const {
    data: votos,
    isLoading: isLoadingVotos,
    error: errorVotos,
  } = useGetVotosPremiacao(p.id);

  const {
    resultados: resultadosAutomaticos,
    isLoading: isLoadingAutomaticos,
    isError: errorAutomaticos,
  } = useGetResultadosAutomaticosPremiacao(p.categorias);

  const { mutate: salvarPremiacao, isPending } = useSalvarPremiacao();

  const resultadosParciais = useMemo(
    () => apurarVotosCategorias(votos ?? [], jogadoresResumo ?? []),
    [votos, jogadoresResumo],
  );

  const resultadoSelecaoTemporada = useMemo(
    () => apurarVotosSelecaoTemporada(votos ?? [], jogadoresResumo ?? []),
    [votos, jogadoresResumo],
  );

  const selecaoDaTemporada = useMemo<SelecaoDaTemporada | undefined>(() => {
    const posicoes = [
      "goleiro",
      "fixo",
      "alaEsquerdo",
      "alaDireito",
      "pivo",
    ] as const;

    const selecao = {} as SelecaoDaTemporada;

    for (const posicao of posicoes) {
      const resultado = resultadoSelecaoTemporada.posicoes[posicao];

      // Precisamos de um único líder em cada posição.
      if (resultado.lideres.length !== 1) {
        return undefined;
      }

      const jogadorId = resultado.lideres[0];

      const jogador = resultado.jogadores.find(
        (item) => item.jogadorId === jogadorId,
      );

      if (!jogador) {
        return undefined;
      }

      selecao[posicao] = {
        id: jogador.jogadorId,
        nome: jogador.nome,
        fotoUrl: jogador.fotoUrl,
      };
    }

    return selecao;
  }, [resultadoSelecaoTemporada]);

  const valoresFinais = useMemo<Record<string, DadosVencedor>>(() => {
    const resultados: Record<string, DadosVencedor> = {};

    // Categorias automáticas
    Object.entries(resultadosAutomaticos).forEach(
      ([categoriaId, resultado]) => {
        if (resultado) {
          resultados[categoriaId] = resultado;
        }
      },
    );

    // Categorias manuais: considera apenas quando existe um líder único
    p.categorias.forEach((categoria) => {
      if (
        categoria.tipoCalculo !== "MANUAL" ||
        categoria.nome === SELECAO_TEMPORADA
      ) {
        return;
      }

      const resultado = resultadosParciais.find(
        (item) => item.categoriaId === categoria.idCategoria,
      );

      if (!resultado || resultado.lideres.length !== 1) return;

      const jogador = resultado.jogadores.find(
        (item) => item.jogadorId === resultado.lideres[0],
      );

      if (!jogador) return;

      resultados[categoria.idCategoria] = {
        vencedorId: jogador.jogadorId,
        vencedorNome: jogador.nome,
        vencedorFotoUrl: jogador.fotoUrl,
        detalhes: `${jogador.quantidadeVotos} Votos`,
      };
    });

    return resultados;
  }, [resultadosAutomaticos, resultadosParciais, p.categorias]);

  const handleSubmit = () => {
    const possuiSelecaoTemporada = p.categorias.some(
      (categoria) => categoria.nome === SELECAO_TEMPORADA,
    );

    if (possuiSelecaoTemporada && !selecaoDaTemporada) {
      toast.error(
        "A Seleção da Temporada precisa ter um vencedor definido em cada posição.",
      );
      return;
    }

    const categoriasComuns = p.categorias.filter(
      (categoria) => categoria.nome !== SELECAO_TEMPORADA,
    );

    const existemResultadosPendentes = categoriasComuns.some(
      (categoria) => !valoresFinais[categoria.idCategoria],
    );

    if (existemResultadosPendentes) {
      toast.error(
        "Existem categorias sem vencedor definido ou com empate na liderança.",
      );
      return;
    }
    
    salvarPremiacao({
      premiacaoOriginal: p,
      valoresFinais,
      ...(selecaoDaTemporada && { selecaoDaTemporada }),
    });
  };

  const carregandoResultados =
    isLoadingVotos || isLoadingJogadoresResumo || isLoadingAutomaticos;

  return (
    <div className="space-y-6">
      <div className="bg-muted/40 border rounded-xl p-6">
        <h3 className="text-lg font-medium mb-4">Categorias em Apuração</h3>

        <div className="text-sm text-muted-foreground mb-4">
          {isLoadingVotos
            ? "Carregando votos..."
            : errorVotos
              ? "Erro ao carregar votos."
              : `${votos?.length ?? 0} votos recebidos`}
        </div>

        {errorAutomaticos && (
          <p className="mb-4 text-sm text-destructive">
            Erro ao calcular uma ou mais categorias automáticas.
          </p>
        )}

        <div className="grid md:grid-cols-3 gap-4">
          {p.categorias.map((cat) => {
            if (cat.nome === SELECAO_TEMPORADA) {
              return (
                <LinhaCategoria
                  key={cat.idCategoria}
                  cat={cat}
                  resultadoSelecaoTemporada={resultadoSelecaoTemporada}
                  carregandoResultado={carregandoResultados}
                />
              );
            }

            const resultadoParcial = resultadosParciais.find(
              (resultado) => resultado.categoriaId === cat.idCategoria,
            );

            return (
              <LinhaCategoria
                key={cat.idCategoria}
                cat={cat}
                resultadoParcial={resultadoParcial}
                carregandoResultado={carregandoResultados}
              />
            );
          })}
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t">
        <Button variant="outline" onClick={() => setPremiacaoSelecionada(null)}>
          Voltar
        </Button>

        <LoadingButton
          isLoading={isPending}
          onClick={handleSubmit}
          disabled={carregandoResultados || !!errorVotos || errorAutomaticos}
        >
          Salvar Premiação
        </LoadingButton>
      </div>
    </div>
  );
}
