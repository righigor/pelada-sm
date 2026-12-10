import { useState } from "react";
import { db } from "@/firebase/config";
import { useGetAllJogadores } from "@/hooks/jogadores/use-get-all-jogadores";
import { useGetAllPartidas } from "@/hooks/partida/use-get-all-partidas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import AvatarLoad from "@/components/avatar-load";
import {
  collection,
  doc,
  setDoc,
  addDoc,
  Timestamp,
  getDoc,
  writeBatch,
  // query,
  // collectionGroup,
  // where,
  getDocs,
} from "firebase/firestore";
import useGetAllNamesJogadores from "@/hooks/jogadores/use-get-names-jogadores";
// import type { PremiacaoEdicao } from "@/types/premiacao/Resultado";
// import type {
//   TrofeuJogador,
//   PosicaoSelecaoTemporada,
// } from "@/types/premiacao/Trofeu";

type OpcaoVoto = "Linha" | "Goleiro" | "Espera";

export function AddPlayersManual() {
  const { data: jogadores, isPending: loadingJogadores } = useGetAllJogadores();
  const { data: partidas, isPending: loadingPartidas } = useGetAllPartidas();
  const {data:jogs} = useGetAllNamesJogadores();

  console.log("Jogadores carregados:", jogs);
  
  const [loading, setLoading] = useState(false);
  const [isNewPartida, setIsNewPartida] = useState(false);

  // Estados para nova partida
  const [newDate, setNewDate] = useState("");
  const [newLocal, setNewLocal] = useState("Colégio Santa Maria - Nova Suíça");
  const [premiacaoId, setPremiacaoId] = useState("");
  // const [migrandoTrofeus, setMigrandoTrofeus] = useState(false);
  const [excluindoPremiacao, setExcluindoPremiacao] = useState(false);

  // Estado da partida selecionada
  const [selectedPartidaId, setSelectedPartidaId] = useState<string | null>(
    null,
  );

  // Mapa de votos: chave = jogadorId, valor = OpcaoVoto
  const [votosMap, setVotosMap] = useState<Map<string, OpcaoVoto>>(new Map());

  // Filtra partidas aguardando
  const partidasAguardando = partidas?.filter((p) => p.status === "aguardando");

  function handleToggleVote(jogadorId: string, opcao: OpcaoVoto) {
    setVotosMap((prev) => {
      const newMap = new Map(prev);
      // Se já tá selecionado com a mesma opção, desseleciona (remove do map)
      if (newMap.get(jogadorId) === opcao) {
        newMap.delete(jogadorId);
      } else {
        newMap.set(jogadorId, opcao);
      }
      return newMap;
    });
  }

  async function handleSubmit() {
    // Validações
    if (!isNewPartida && !selectedPartidaId) {
      toast.error("Selecione uma partida existente ou crie uma nova.");
      return;
    }
    if (isNewPartida && !newDate) {
      toast.error("Informe a data da nova partida.");
      return;
    }
    if (votosMap.size === 0) {
      toast.error("Selecione pelo menos um jogador.");
      return;
    }

    setLoading(true);

    try {
      let partidaIdToUse = selectedPartidaId;

      // 1. Se for nova partida, cria no Firestore primeiro
      if (isNewPartida) {
        const partidasRef = collection(db, "partidas");
        const newPartidaDoc = await addDoc(partidasRef, {
          status: "aguardando",
          dataPartida: Timestamp.fromDate(new Date(newDate + "T12:00:00")),
          local: newLocal,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now(),
        });
        partidaIdToUse = newPartidaDoc.id;
        toast.success(`Nova partida criada! ID: ${partidaIdToUse}`);
      }

      if (!partidaIdToUse) {
        throw new Error("ID da partida não definido.");
      }

      // 2. Injeta os votos
      const jogadoresData = jogadores ?? [];
      const promises = [];

      for (const [jogadorId, opcao] of votosMap.entries()) {
        const jogador = jogadoresData.find((j) => j.id === jogadorId);
        const votoId = `${partidaIdToUse}_${jogadorId}`;
        const docRef = doc(db, "votos", votoId);

        promises.push(
          setDoc(docRef, {
            partidaId: partidaIdToUse,
            jogadorId: jogadorId,
            nome: jogador?.nome ?? "Desconhecido",
            opcao: opcao,
            timestamp: Date.now(),
          }),
        );
      }

      await Promise.all(promises);
      toast.success(`${votosMap.size} votos injetados com sucesso!`);

      // Limpa seleção após sucesso
      setVotosMap(new Map());
    } catch (error) {
      console.error("Erro ao salvar:", error);
      toast.error("Erro ao salvar votos/partida.");
    } finally {
      setLoading(false);
    }
  }

  if (loadingJogadores || loadingPartidas) {
    return <p className="p-4">Carregando dados...</p>;
  }

  // async function migrarTrofeusPremiacao(premiacaoId: string) {
  //   if (!premiacaoId.trim()) {
  //     throw new Error("Informe o ID da premiação.");
  //   }

  //   // 1. Busca a premiação antiga
  //   const premiacaoRef = doc(db, "premiacoes", premiacaoId);
  //   const premiacaoSnap = await getDoc(premiacaoRef);

  //   if (!premiacaoSnap.exists()) {
  //     throw new Error("Premiação não encontrada.");
  //   }

  //   const premiacao = {
  //     id: premiacaoSnap.id,
  //     ...premiacaoSnap.data(),
  //   } as PremiacaoEdicao;

  //   if (premiacao.status !== "FINALIZADA") {
  //     throw new Error("A premiação ainda não foi finalizada.");
  //   }

  //   if (!premiacao.dataFinalizacao) {
  //     throw new Error("A premiação não possui data de finalização.");
  //   }

  //   const batch = writeBatch(db);
  //   let totalTrofeus = 0;
  //   let categoriasMigradas = 0;
  //   let selecaoMigrada = 0;

  //   // 2. Cria os troféus das categorias
  //   for (const categoria of premiacao.categorias ?? []) {
  //     // A Seleção da Temporada é tratada separadamente
  //     if (categoria.idCategoria === "SELECAO_TEMPORADA") {
  //       continue;
  //     }

  //     // Ignora categorias sem vencedor
  //     if (!categoria.vencedorId || !categoria.vencedorNome) {
  //       continue;
  //     }

  //     const trofeuId = `${premiacao.id}_categoria_${categoria.idCategoria}`;

  //     const trofeu: TrofeuJogador = {
  //       id: trofeuId,
  //       tipo: "CATEGORIA",
  //       idPremiacao: premiacao.id,
  //       nomeEdicao: premiacao.nome,
  //       dataFinalizacao: premiacao.dataFinalizacao,
  //       jogador: {
  //         id: categoria.vencedorId,
  //         nome: categoria.vencedorNome,
  //         fotoUrl: categoria.vencedorFotoUrl ?? null,
  //       },
  //       idCategoria: categoria.idCategoria,
  //       nomeCategoria: categoria.nome,
  //       detalhes: categoria.detalhes ?? "",
  //     };

  //     const trofeuRef = doc(
  //       db,
  //       "jogadores",
  //       categoria.vencedorId,
  //       "trofeus",
  //       trofeuId,
  //     );

  //     batch.set(trofeuRef, trofeu);

  //     totalTrofeus++;
  //     categoriasMigradas++;
  //   }

  //   // 3. Cria os troféus da Seleção da Temporada
  //   const selecao = premiacao.selecaoDaTemporada;

  //   if (selecao) {
  //     const posicoes: PosicaoSelecaoTemporada[] = [
  //       "goleiro",
  //       "fixo",
  //       "alaEsquerdo",
  //       "alaDireito",
  //       "pivo",
  //     ];

  //     for (const posicao of posicoes) {
  //       const jogador = selecao[posicao];

  //       if (!jogador?.id || !jogador.nome) {
  //         continue;
  //       }

  //       const trofeuId = `${premiacao.id}_selecao_${posicao}`;

  //       const trofeu: TrofeuJogador = {
  //         id: trofeuId,
  //         tipo: "SELECAO_TEMPORADA",
  //         idPremiacao: premiacao.id,
  //         nomeEdicao: premiacao.nome,
  //         dataFinalizacao: premiacao.dataFinalizacao,
  //         jogador: {
  //           id: jogador.id,
  //           nome: jogador.nome,
  //           fotoUrl: jogador.fotoUrl ?? null,
  //         },
  //         nomeCategoria: "Seleção da Temporada",
  //         posicao,
  //       };

  //       const trofeuRef = doc(db, "jogadores", jogador.id, "trofeus", trofeuId);

  //       batch.set(trofeuRef, trofeu);

  //       totalTrofeus++;
  //       selecaoMigrada++;
  //     }
  //   }

  //   // 4. Grava todos os troféus
  //   if (totalTrofeus === 0) {
  //     throw new Error("Nenhum troféu válido encontrado para migrar.");
  //   }

  //   if (totalTrofeus > 500) {
  //     throw new Error(
  //       "A quantidade de troféus ultrapassa o limite de 500 operações por lote.",
  //     );
  //   }

  //   await batch.commit();

  //   return {
  //     totalTrofeus,
  //     categoriasMigradas,
  //     selecaoMigrada,
  //   };
  // }

  // async function handleMigrarTrofeus() {
  //   if (!premiacaoId.trim()) {
  //     toast.error("Informe o ID da premiação.");
  //     return;
  //   }

  //   setMigrandoTrofeus(true);

  //   try {
  //     const resultado = await migrarTrofeusPremiacao(premiacaoId.trim());

  //     toast.success(
  //       `Migração concluída! ${resultado.totalTrofeus} troféus criados.`,
  //     );

  //     console.log("Resultado da migração:", resultado);
  //   } catch (error) {
  //     console.error("Erro na migração dos troféus:", error);

  //     toast.error(
  //       error instanceof Error ? error.message : "Erro ao migrar os troféus.",
  //     );
  //   } finally {
  //     setMigrandoTrofeus(false);
  //   }
  // }

  async function excluirPremiacaoPorId(premiacaoId: string) {
    const id = premiacaoId.trim();

    if (!id) {
      throw new Error("Informe o ID da premiação.");
    }

    const premiacaoRef = doc(db, "premiacoes", id);
    const premiacaoSnapshot = await getDoc(premiacaoRef);

    if (!premiacaoSnapshot.exists()) {
      throw new Error("Premiação não encontrada.");
    }

    // Busca todos os troféus vinculados à premiação,
    // em todos os documentos de jogadores.
    const jogadoresSnapshot = await getDocs(collection(db, "jogadores"));

    const trofeusSnapshot = await Promise.all(
      jogadoresSnapshot.docs.map(async (jogadorDoc) => {
        const snapshot = await getDocs(
          collection(db, "jogadores", jogadorDoc.id, "trofeus"),
        );

        return snapshot.docs.filter(
          (trofeuDoc) => trofeuDoc.data().idPremiacao === id,
        );
      }),
    );

    const trofeusParaExcluir = trofeusSnapshot.flat();

    // Busca os votos da premiação.
    const votosSnapshot = await getDocs(
      collection(db, "premiacoes", id, "votos"),
    );

    const documentosParaExcluir = [
      ...trofeusParaExcluir,
      ...votosSnapshot.docs,
    ];

    // O Firestore permite até 500 operações por batch.
    for (let i = 0; i < documentosParaExcluir.length; i += 500) {
      const batch = writeBatch(db);
      const lote = documentosParaExcluir.slice(i, i + 500);

      lote.forEach((documento) => {
        batch.delete(documento.ref);
      });

      await batch.commit();
    }

    // Exclui a premiação somente depois dos documentos relacionados.
    await writeBatch(db).delete(premiacaoRef).commit();

    return {
      trofeusExcluidos: trofeusParaExcluir.length,
      votosExcluidos: votosSnapshot.size,
      premiacaoExcluida: true,
    };
  }

  async function handleExcluirPremiacao() {
    if (!premiacaoId.trim()) {
      toast.error("Informe o ID da premiação.");
      return;
    }

    const confirmar = window.confirm(
      `ATENÇÃO: deseja excluir a premiação ${premiacaoId}?\n\n` +
        "Todos os troféus e votos vinculados também serão excluídos. " +
        "Essa operação não poderá ser desfeita.",
    );

    if (!confirmar) return;

    setExcluindoPremiacao(true);

    try {
      const resultado = await excluirPremiacaoPorId(premiacaoId.trim());

      toast.success(
        `Premiação excluída! ${resultado.trofeusExcluidos} troféus e ` +
          `${resultado.votosExcluidos} votos removidos.`,
      );

      setPremiacaoId("");
      console.log("Resultado da exclusão:", resultado);
    } catch (error) {
      console.error("Erro ao excluir premiação:", error);

      toast.error(
        error instanceof Error ? error.message : "Erro ao excluir a premiação.",
      );
    } finally {
      setExcluindoPremiacao(false);
    }
  }


  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 p-4">
      <h1 className="text-2xl font-bold">Adicionar Votos Manualmente</h1>

      {/* SEÇÃO 1: PARTIDA */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Partida</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Button
              variant={!isNewPartida ? "default" : "outline"}
              onClick={() => setIsNewPartida(false)}
            >
              Existente
            </Button>
            <Button
              variant={isNewPartida ? "default" : "outline"}
              onClick={() => setIsNewPartida(true)}
            >
              Nova Partida
            </Button>
          </div>

          {!isNewPartida ? (
            <div className="space-y-2">
              <Label>Selecione a partida (Aguardando)</Label>
              <select
                className="w-full rounded-md border p-2 text-sm"
                value={selectedPartidaId ?? ""}
                onChange={(e) => setSelectedPartidaId(e.target.value)}
              >
                <option value="" disabled>
                  Selecione...
                </option>
                {partidasAguardando?.map((p) => (
                  <option key={p.id} value={p.id}>
                    {new Date(p.dataPartida?.seconds * 1000).toLocaleDateString(
                      "pt-BR",
                    )}{" "}
                    - {p.local}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Data</Label>
                <Input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Local</Label>
                <Input
                  value={newLocal}
                  onChange={(e) => setNewLocal(e.target.value)}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* SEÇÃO 2: JOGADORES E VOTOS */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Jogadores</CardTitle>
          <span className="text-sm text-muted-foreground">
            {votosMap.size} selecionado(s)
          </span>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {jogadores?.map((jogador) => {
              const currentVote = votosMap.get(jogador.id);

              return (
                <div
                  key={jogador.id}
                  className="flex items-center justify-between rounded-lg border p-2 hover:bg-muted/50"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <AvatarLoad jogador={jogador} avatarSizeClasses="h-8 w-8" />
                    <span className="truncate text-sm font-medium">
                      {jogador.nome}
                    </span>
                  </div>

                  <div className="flex gap-1.5 ml-4 shrink-0">
                    {(["Linha", "Goleiro", "Espera"] as OpcaoVoto[]).map(
                      (opcao) => (
                        <Button
                          key={opcao}
                          size="sm"
                          variant={
                            currentVote === opcao ? "default" : "outline"
                          }
                          className={`h-7 px-2 text-xs ${
                            opcao === "Linha" && currentVote === "Linha"
                              ? "bg-emerald-600 hover:bg-emerald-700"
                              : opcao === "Goleiro" && currentVote === "Goleiro"
                                ? "bg-yellow-600 hover:bg-yellow-700"
                                : opcao === "Espera" && currentVote === "Espera"
                                  ? "bg-blue-600 hover:bg-blue-700"
                                  : ""
                          }`}
                          onClick={() => handleToggleVote(jogador.id, opcao)}
                        >
                          {opcao === "Linha"
                            ? "📏"
                            : opcao === "Goleiro"
                              ? "🧤"
                              : "⏳"}{" "}
                          {opcao}
                        </Button>
                      ),
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* SEÇÃO 3: SUBMIT */}
      <Button
        onClick={handleSubmit}
        disabled={loading || votosMap.size === 0}
        className="w-full"
      >
        {loading ? "Salvando..." : `Salvar ${votosMap.size} Voto(s)`}
      </Button>

      <Separator />

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">
            Migrar troféus da premiação antiga
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>ID da premiação</Label>

            <Input
              value={premiacaoId}
              onChange={(e) => setPremiacaoId(e.target.value)}
              placeholder="Cole o ID da premiação antiga"
            />
          </div>

          <p className="text-sm text-muted-foreground">
            Essa operação cria os troféus dos vencedores das categorias e, caso
            exista, dos jogadores da Seleção da Temporada.
          </p>
          {/* 
          <Button
            onClick={handleMigrarTrofeus}
            disabled={migrandoTrofeus || !premiacaoId.trim()}
            className="w-full"
          >
            {migrandoTrofeus ? "Migrando troféus..." : "Migrar troféus"}
          </Button> */}

          <Button
            variant="destructive"
            onClick={handleExcluirPremiacao}
            disabled={
              excluindoPremiacao || !premiacaoId.trim()
            }
          >
            {excluindoPremiacao
              ? "Excluindo..."
              : "Excluir premiação e troféus"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
