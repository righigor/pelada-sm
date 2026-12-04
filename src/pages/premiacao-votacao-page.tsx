
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Trophy } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useGetPremiacaoById } from "@/hooks/premiacao/use-get-premiacao-by-id";
import useGetAllNamesJogadores from "@/hooks/jogadores/use-get-names-jogadores";
import { useGetPotes } from "@/hooks/potes/use-get-potes";

import {
  CategoriaVotacaoCard,
  type JogadorOpcao,
} from "@/components/premiacao/categoria-votacao-card";
import { SelecaoTemporadaVotacao, type SelecaoTemporada } from "@/components/premiacao/selecao-temporada-votocao";

const SELECAO_TEMPORADA = "Seleção da Temporada";

const selecaoInicial: SelecaoTemporada = {
  goleiro: null,
  fixo: null,
  alaEsquerdo: null,
  alaDireito: null,
  pivo: null,
};

export default function PremiacaoVotacaoPage() {
  const { premiacaoId } = useParams<{ premiacaoId: string }>();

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

  const [votosSelecionados, setVotosSelecionados] = useState<
    Record<string, JogadorOpcao>
  >({});

  const [selecaoTemporada, setSelecaoTemporada] =
    useState<SelecaoTemporada>(selecaoInicial);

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

  const categoriasVotacao =
    premiacao?.categorias.filter(
      (categoria) =>
        categoria.tipoCalculo === "MANUAL" &&
        categoria.nome !== SELECAO_TEMPORADA,
    ) ?? [];

  function handleSelecionarJogador(
    categoriaId: string,
    jogador: JogadorOpcao,
  ) {
    setVotosSelecionados((estadoAtual) => ({
      ...estadoAtual,
      [categoriaId]: jogador,
    }));
  }

  const totalCategorias =
    categoriasVotacao.length + (possuiSelecaoTemporada ? 1 : 0);

  const totalCategoriasSelecionadas =
    categoriasVotacao.filter(
      (categoria) => votosSelecionados[categoria.idCategoria],
    ).length +
    (possuiSelecaoTemporada &&
    Object.values(selecaoTemporada).every((jogador) => jogador !== null)
      ? 1
      : 0);

  const carregando =
    isLoadingPremiacao ||
    isLoadingJogadores ||
    (possuiSelecaoTemporada && isLoadingPotes);

  const erro =
    errorPremiacao ||
    errorJogadores ||
    (possuiSelecaoTemporada && errorPotes);

  if (carregando) {
    return (
      <main className="container mx-auto flex min-h-[60vh] items-center justify-center px-4">
        <p className="text-muted-foreground">Carregando votação...</p>
      </main>
    );
  }

  if (erro) {
    return (
      <main className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-lg font-semibold">
          Não foi possível carregar a votação.
        </p>
        <p className="text-sm text-muted-foreground">
          Tente novamente mais tarde.
        </p>
        <Button asChild variant="outline">
          <Link to="/premiacoes">Voltar para premiações</Link>
        </Button>
      </main>
    );
  }

  if (!premiacao) {
    return (
      <main className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-lg font-semibold">
          Premiação não encontrada.
        </p>
        <Button asChild variant="outline">
          <Link to="/premiacoes">Voltar para premiações</Link>
        </Button>
      </main>
    );
  }

  if (premiacao.status === "FINALIZADA") {
    return (
      <main className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <Trophy className="size-12 text-muted-foreground" />
        <h1 className="text-2xl font-bold">Votação finalizada!</h1>
        <p className="text-muted-foreground">
          Esta votação não está mais recebendo participações.
        </p>
        <Button asChild>
          <Link to="/premiacoes">Ver premiações</Link>
        </Button>
      </main>
    );
  }

  if (categoriasVotacao.length === 0 && !possuiSelecaoTemporada) {
    return (
      <main className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-lg font-semibold">
          Esta premiação não possui categorias para votação.
        </p>
        <Button asChild variant="outline">
          <Link to="/premiacoes">Voltar para premiações</Link>
        </Button>
      </main>
    );
  }

  if (jogadoresAtivos.length === 0) {
    return (
      <main className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-lg font-semibold">
          Não há jogadores ativos disponíveis para votação.
        </p>
        <Button asChild variant="outline">
          <Link to="/premiacoes">Voltar para premiações</Link>
        </Button>
      </main>
    );
  }

  return (
    <main className="container mx-auto space-y-8 px-4 py-8">
      <header className="space-y-3 text-center">
        <div className="flex items-center justify-center gap-2">
          <Trophy className="size-7 text-primary" />
          <h1 className="text-2xl font-bold sm:text-3xl">
            {premiacao.nome}
          </h1>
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
                jogadorSelecionado={
                  votosSelecionados[categoria.idCategoria]
                }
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
      </footer>
    </main>
  );
}
