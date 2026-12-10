import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Sparkles, Trophy } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import useGetAllNamesJogadores from "@/hooks/jogadores/use-get-names-jogadores";

const anoAtual = new Date().getFullYear().toString();
const chaveLocalStorage = `peladasm:retrospectiva-aviso:${anoAtual}`;

function jaVisualizouAviso() {
  if (typeof window === "undefined") return true;

  return localStorage.getItem(chaveLocalStorage) === "true";
}

function marcarComoVisualizado() {
  localStorage.setItem(chaveLocalStorage, "true");
}

export default function AvisoRetrospectivaDialog() {
  const navigate = useNavigate();

  const hoje = new Date();
  const podeExibir = hoje.getMonth() === 11 && hoje.getDate() >= 10;

  const [open, setOpen] = useState(() => podeExibir && !jaVisualizouAviso());

  const [busca, setBusca] = useState("");

  const {
    data: jogadoresMap,
    isPending,
    error,
  } = useGetAllNamesJogadores(open);

  const jogadores = useMemo(() => {
    const termo = busca
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
      .toLowerCase();

    return Object.entries(jogadoresMap ?? {})
      .filter(([, jogador]) => {
        return jogador.status === "ATIVO" || jogador.status === "LESIONADO";
      })
      .filter(([, jogador]) => {
        if (!termo) return true;

        const nomeNormalizado = jogador.nome
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLowerCase();

        return nomeNormalizado.includes(termo);
      })
      .sort(([, a], [, b]) => a.nome.localeCompare(b.nome));
  }, [jogadoresMap, busca]);

  function handleFechar() {
    marcarComoVisualizado();
    setOpen(false);
  }

  function handleSelecionarJogador(jogadorId: string) {
    marcarComoVisualizado();
    setOpen(false);

    navigate(`/jogadores/${jogadorId}/retrospectiva/${anoAtual}`);
  }

  if (!podeExibir) return null;

  return (
    <Dialog
      open={open}
      onOpenChange={(novoEstado) => {
        if (!novoEstado) {
          handleFechar();
        }
      }}
    >
      <DialogContent className="max-h-[85dvh] overflow-hidden border border-white/10 bg-[#0B1120] p-0 text-white sm:max-w-md">
        <div className="relative overflow-hidden">
          {/* Elementos decorativos */}
          <div className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-[#2563EB]/20 blur-[80px]" />

          <div className="relative z-10 p-6">
            <DialogHeader className="text-left">
              <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-[#2563EB]/15">
                <Sparkles className="text-[#60A5FA]" size={25} />
              </div>

              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-black tracking-[0.2em] text-[#60A5FA]">
                  PELADA SM WRAPPED
                </span>

                <Trophy size={14} className="text-[#60A5FA]" />
              </div>

              <DialogTitle className="text-3xl font-black tracking-tight text-white">
                A retrospectiva chegou!
              </DialogTitle>

              <DialogDescription className="pt-2 text-sm leading-relaxed text-white/60">
                Uma temporada inteira de histórias, gols e momentos especiais.
                Escolha um jogador e descubra como foi o ano dele.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-6 space-y-3">
              <label
                htmlFor="busca-retrospectiva"
                className="text-xs font-bold uppercase tracking-wider text-white/60"
              >
                Quem você quer ver?
              </label>

              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
                />

                <Input
                  id="busca-retrospectiva"
                  value={busca}
                  onChange={(event) => setBusca(event.target.value)}
                  placeholder="Digite o nome do jogador..."
                  className="h-12 border-white/10 bg-[#172033] pl-10 text-white placeholder:text-white/30 focus-visible:ring-[#2563EB]"
                />
              </div>

              {busca.trim().length > 0 && (
                <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                  {isPending && (
                    <p className="py-4 text-center text-sm text-white/50">
                      Buscando jogadores...
                    </p>
                  )}

                  {error && (
                    <p className="py-4 text-center text-sm text-red-400">
                      Não foi possível carregar os jogadores.
                    </p>
                  )}

                  {!isPending && !error && jogadores.length === 0 && (
                    <p className="py-4 text-center text-sm text-white/50">
                      Nenhum jogador encontrado.
                    </p>
                  )}

                  {!isPending &&
                    !error &&
                    jogadores.map(([id, jogador]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleSelecionarJogador(id)}
                        className="flex w-full items-center gap-3 rounded-xl border border-white/5 bg-[#172033] p-3 text-left transition-colors hover:border-[#2563EB]/50 hover:bg-[#1E2B43]"
                      >
                        {jogador.fotoUrl ? (
                          <img
                            src={jogador.fotoUrl}
                            alt=""
                            className="size-11 shrink-0 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/20 text-sm font-black text-[#60A5FA]">
                            {jogador.nome
                              .split(" ")
                              .filter(Boolean)
                              .slice(0, 2)
                              .map((parte) => parte[0])
                              .join("")
                              .toUpperCase()}
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold text-white">
                            {jogador.nome}
                          </p>
                        </div>

                        <Sparkles
                          size={16}
                          className="shrink-0 text-[#60A5FA]"
                        />
                      </button>
                    ))}
                </div>
              )}
            </div>

            <p className="mt-5 text-center text-xs text-white/35">
              Você também pode fechar e acessar a retrospectiva depois.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
