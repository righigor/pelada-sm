import { useState } from "react";
import { useParams } from "react-router-dom";
import { Trophy } from "lucide-react";
import LoadingButton from "@/components/loading-button";
import { useGetPremiacaoById } from "@/hooks/premiacao/use-get-premiacao-by-id";
import { useCreateVotoPremiacao } from "@/hooks/premiacao/use-create-voto-premiacao";
import useGetAllNamesJogadores from "@/hooks/jogadores/use-get-names-jogadores";
import { useGetPotes } from "@/hooks/potes/use-get-potes";
import {
  CategoriaVotacaoCard,
  type JogadorOpcao,
} from "@/components/premiacao/categoria-votacao-card";
import {
  SelecaoTemporadaVotacao,
  type SelecaoTemporada,
} from "@/components/premiacao/selecao-temporada-votocao";
import type { CriarVotoPremiacaoInput } from "@/types/premiacao/VotosPremiacao";
import { LoadingPremiacao } from "@/components/premiacao/loading-premiacao";
import { ErrorPremiacao } from "@/components/premiacao/error-premiacao";
import { NotFoundPremiacao } from "@/components/premiacao/not-found-premiacao";
import { PremiacaoFinalizada } from "@/components/premiacao/premiacao-finalizada";
import { PremiacaoSemCategorias } from "@/components/premiacao/premiacao-sem-categorias";
import { PremiacaoSemJogadores } from "@/components/premiacao/premiacao-sem-jogadores";
import { CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { SELECAO_TEMPORADA } from "@/utils/constants";

const selecaoInicial: SelecaoTemporada = {
  goleiro: null,
  fixo: null,
  alaEsquerdo: null,
  alaDireito: null,
  pivo: null,
};

export default function PremiacaoVotacaoPage() {
  const { premiacaoId } = useParams<{ premiacaoId: string }>();
  const [dialogSucessoAberto, setDialogSucessoAberto] = useState(false);

  const {
    data: premiacao,
    isLoading: isLoadingPremiacao,
    error: errorPremiacao,
  } = useGetPremiacaoById(premiacaoId);

  const {
    data: jogadoresInfo,
    isLoading: isLoadingJogadores,
    error: errorJogadores,
  } = useGetAllNamesJogadores();

  const {
    data: potes,
    isLoading: isLoadingPotes,
    error: errorPotes,
  } = useGetPotes();

  const criarVoto = useCreateVotoPremiacao();

  const [votosSelecionados, setVotosSelecionados] = useState<
    Record<string, JogadorOpcao>
  >({});

  const [selecaoTemporada, setSelecaoTemporada] =
    useState<SelecaoTemporada>(selecaoInicial);

  // Mantém somente jogadores ativos e ordena alfabeticamente.
  const jogadoresAtivos: JogadorOpcao[] = Object.entries(jogadoresInfo ?? {})
    .filter(([, jogador]) => jogador.status === "ATIVO")
    .map(([id, jogador]) => ({
      id,
      nome: jogador.nome,
      fotoUrl: jogador.fotoUrl,
    }))
    .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));

  const possuiSelecaoTemporada =
    premiacao?.categorias.some(
      (categoria) => categoria.nome === SELECAO_TEMPORADA,
    ) ?? false;

  // A Seleção da Temporada é tratada separadamente das categorias manuais.
  const categoriasVotacao =
    premiacao?.categorias.filter(
      (categoria) =>
        categoria.tipoCalculo === "MANUAL" &&
        categoria.nome !== SELECAO_TEMPORADA,
    ) ?? [];

  function handleSelecionarJogador(categoriaId: string, jogador: JogadorOpcao) {
    setVotosSelecionados((estadoAtual) => ({
      ...estadoAtual,
      [categoriaId]: jogador,
    }));
  }

  const selecaoTemporadaCompleta =
    !possuiSelecaoTemporada ||
    Object.values(selecaoTemporada).every((jogador) => jogador !== null);

  const votacaoCompleta =
    categoriasVotacao.every((categoria) =>
      Boolean(votosSelecionados[categoria.idCategoria]),
    ) && selecaoTemporadaCompleta;

  const totalCategorias =
    categoriasVotacao.length + (possuiSelecaoTemporada ? 1 : 0);

  const totalCategoriasSelecionadas =
    categoriasVotacao.filter((categoria) =>
      Boolean(votosSelecionados[categoria.idCategoria]),
    ).length + (possuiSelecaoTemporada && selecaoTemporadaCompleta ? 1 : 0);

  const carregando =
    isLoadingPremiacao ||
    isLoadingJogadores ||
    (possuiSelecaoTemporada && isLoadingPotes);

  const erro =
    errorPremiacao || errorJogadores || (possuiSelecaoTemporada && errorPotes);

  function handleEnviarVotos() {
    if (!premiacaoId || !votacaoCompleta || criarVoto.isPending) {
      return;
    }

    const payload: CriarVotoPremiacaoInput = {
      premiacaoId,
      votosCategorias: Object.fromEntries(
        categoriasVotacao.map((categoria) => [
          categoria.idCategoria,
          votosSelecionados[categoria.idCategoria]!.id,
        ]),
      ),
    };

    if (possuiSelecaoTemporada) {
      payload.selecaoTemporada = {
        goleiro: selecaoTemporada.goleiro!.id,
        fixo: selecaoTemporada.fixo!.id,
        alaEsquerdo: selecaoTemporada.alaEsquerdo!.id,
        alaDireito: selecaoTemporada.alaDireito!.id,
        pivo: selecaoTemporada.pivo!.id,
      };
    }

    criarVoto.mutate(payload, {
      onSuccess: () => {
        // Limpa as seleções das categorias.
        setVotosSelecionados({});

        // Limpa a Seleção da Temporada.
        setSelecaoTemporada({
          ...selecaoInicial,
        });

        // Exibe a confirmação.
        setDialogSucessoAberto(true);
      },
    });
  }

  if (carregando) {
    return <LoadingPremiacao />;
  }

  if (erro) {
    return <ErrorPremiacao />;
  }
  if (!premiacao) {
    return <NotFoundPremiacao />;
  }

  if (premiacao.status === "FINALIZADA") {
    return <PremiacaoFinalizada />;
  }

  if (categoriasVotacao.length === 0 && !possuiSelecaoTemporada) {
    return <PremiacaoSemCategorias />;
  }

  if (jogadoresAtivos.length === 0) {
    return <PremiacaoSemJogadores />;
  }

  return (
    <main className="container mx-auto space-y-8 px-4 py-8">
      <header className="space-y-3 text-center">
        <div className="flex items-center justify-center gap-2">
          <Trophy className="size-7 text-primary" />

          <h1 className="text-2xl font-bold sm:text-3xl">{premiacao.nome}</h1>
        </div>

        <p className="text-muted-foreground">
          Escolha seus jogadores favoritos em cada categoria.
        </p>

        <p className="text-sm text-muted-foreground">
          {totalCategoriasSelecionadas} de {totalCategorias} categorias
          preenchidas
        </p>
      </header>

      {categoriasVotacao.length > 0 && (
        <section className="space-y-5">
          <div>
            <h2 className="text-xl font-bold">Categorias</h2>
            <p className="text-sm text-muted-foreground">
              Escolha um jogador para cada premiação.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {categoriasVotacao.map((categoria) => (
              <CategoriaVotacaoCard
                key={categoria.idCategoria}
                categoriaId={categoria.idCategoria}
                nome={categoria.nome}
                descricao={categoria.descricao}
                jogadores={jogadoresAtivos}
                jogadorSelecionado={votosSelecionados[categoria.idCategoria]}
                onSelectJogador={handleSelecionarJogador}
              />
            ))}
          </div>
        </section>
      )}

      {possuiSelecaoTemporada && (
        <SelecaoTemporadaVotacao
          jogadoresAtivos={jogadoresAtivos}
          potes={potes ?? []}
          selecao={selecaoTemporada}
          onChange={setSelecaoTemporada}
        />
      )}

      <footer className="space-y-4 border-t pt-6">
        <div className="flex flex-col gap-2 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-sm text-muted-foreground">
            Preencha todas as categorias para concluir sua participação.
          </p>

          <p className="text-sm font-medium">
            {totalCategoriasSelecionadas}/{totalCategorias} preenchidas
          </p>
        </div>

        <div className="flex justify-center sm:justify-end">
          <LoadingButton
            className="w-full sm:w-auto"
            onClick={handleEnviarVotos}
            isLoading={criarVoto.isPending}
            disabled={!votacaoCompleta || criarVoto.isPending}
          >
            Enviar votação
          </LoadingButton>
        </div>
      </footer>

      <Dialog open={dialogSucessoAberto} onOpenChange={setDialogSucessoAberto}>
        <DialogContent className="max-w-md text-center">
          <div className="flex justify-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-green-500/10">
              <CheckCircle2 className="size-9 text-green-600" />
            </div>
          </div>

          <DialogHeader className="items-center">
            <DialogTitle className="text-xl">
              Voto registrado com sucesso!
            </DialogTitle>

            <DialogDescription className="text-center">
              Sua participação foi registrada. Obrigado por ajudar a escolher os
              destaques da temporada!
            </DialogDescription>
          </DialogHeader>

          <div className="pt-2">
            <Button
              className="w-full"
              onClick={() => setDialogSucessoAberto(false)}
            >
              Entendi
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
