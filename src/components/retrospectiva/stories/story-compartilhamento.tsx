import { useRef, useState } from "react";
import { toBlob } from "html-to-image";
import { Download, Share2, Trophy } from "lucide-react";
import type { EstatisticasRetrospectiva } from "@/utils/retrospectiva/calcular-retrospectiva";

interface StoryCompartilhamentoProps {
  nomeJogador: string;
  temporada: string;
  estatisticas: EstatisticasRetrospectiva;
}

export function StoryCompartilhamento({
  nomeJogador,
  temporada,
  estatisticas,
}: StoryCompartilhamentoProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [compartilhando, setCompartilhando] = useState(false);

  const totalTrofeus = estatisticas.premiacoes.reduce(
    (total, premiacao) => total + premiacao.trofeus.length,
    0,
  );

  const gerarImagem = async () => {
    if (!cardRef.current) return null;

    const blob = await toBlob(cardRef.current, {
      cacheBust: true,
      pixelRatio: 3,
      canvasWidth: 1080,
      canvasHeight: 1920,
    });

    return blob;
  };

  const compartilhar = async () => {
    try {
      setCompartilhando(true);

      const blob = await gerarImagem();
      if (!blob) throw new Error("Não foi possível gerar a imagem.");

      const arquivo = new File(
        [blob],
        `peladasm-retrospectiva-${temporada}.png`,
        { type: "image/png" },
      );

      if (navigator.share && navigator.canShare?.({ files: [arquivo] })) {
        await navigator.share({
          files: [arquivo],
          title: `Minha temporada ${temporada} no PeladaSM`,
          text: "Confira minha retrospectiva no PeladaSM!",
        });
      } else {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = arquivo.name;
        link.click();

        URL.revokeObjectURL(url);
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      console.error("Erro ao compartilhar retrospectiva:", error);
    } finally {
      setCompartilhando(false);
    }
  };

  const pluralizar = (valor: number, singular: string, plural: string) =>
    valor === 1 ? singular : plural;

  const totalDefesas = Number.isFinite(estatisticas.totalDefesasDificeis)
    ? estatisticas.totalDefesasDificeis
    : 0;

  // Indicadores complementares: somente valores maiores que zero.
  const indicadores = [
    {
      valor: estatisticas.participacoesOfensivas,
      label: pluralizar(
        estatisticas.participacoesOfensivas,
        "PARTICIPAÇÃO DE GOL OU ASSISTÊNCIA",
        "PARTICIPAÇÕES DE GOLS E ASSISTÊNCIAS",
      ),
    },
    {
      valor: estatisticas.totalMvps,
      label: pluralizar(estatisticas.totalMvps, "PRÊMIO MVP", "PRÊMIOS MVP"),
    },
    {
      valor: estatisticas.partidasComMvp,
      label: pluralizar(
        estatisticas.partidasComMvp,
        "PARTIDA COM MVP",
        "PARTIDAS COM MVP",
      ),
    },
    {
      valor: totalDefesas,
      label: pluralizar(totalDefesas, "DEFESA DIFÍCIL", "DEFESAS DIFÍCEIS"),
    },
    {
      valor: estatisticas.totalGolsContra,
      label: pluralizar(
        estatisticas.totalGolsContra,
        "GOL CONTRA",
        "GOLS CONTRA",
      ),
    },
    {
      valor: totalTrofeus,
      label: pluralizar(totalTrofeus, "TROFÉU", "TROFÉUS"),
    },
  ].filter((indicador) => indicador.valor > 0);

  // Indicadores principais: aparecem mesmo quando o valor é zero.
  const indicadoresPrincipais = [
    {
      valor: estatisticas.totalPartidas,
      label: pluralizar(estatisticas.totalPartidas, "PARTIDA", "PARTIDAS"),
    },
    {
      valor: estatisticas.totalGols,
      label: pluralizar(estatisticas.totalGols, "GOL", "GOLS"),
    },
    {
      valor: estatisticas.totalAssistencias,
      label: pluralizar(
        estatisticas.totalAssistencias,
        "ASSISTÊNCIA",
        "ASSISTÊNCIAS",
      ),
    },
  ];

  return (
    <section className="flex h-full w-full flex-col items-center justify-center gap-4 overflow-y-auto bg-[#0B1120] px-4 py-6">
      <div
        ref={cardRef}
        className="relative flex aspect-[9/16] w-full max-w-[360px] flex-col justify-between overflow-hidden rounded-2xl bg-[#0B1120] p-5 text-white"
      >
        {/* Elementos decorativos */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border-[35px] border-[#2563EB]/10" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full border-[30px] border-[#2563EB]/10" />

        {/* Cabeçalho */}
        <header className="relative z-10 flex items-center justify-between">
          <span className="text-sm font-black tracking-[0.2em] text-[#60A5FA]">
            PELADA SM
          </span>

          <span className="rounded-full border border-[#2563EB]/40 px-3 py-1 text-[9px] font-bold tracking-wider text-[#60A5FA]">
            RETROSPECTIVA {temporada}
          </span>
        </header>

        {/* Identificação */}
        <div className="relative z-10 mt-5">
          <p className="text-xs font-bold tracking-[0.25em] text-white/50">
            MINHA TEMPORADA
          </p>

          <h2 className="mt-2 break-words text-3xl font-black uppercase leading-[0.95] tracking-tight">
            {nomeJogador}
          </h2>

          <div className="mt-3 h-1 w-16 rounded-full bg-[#2563EB]" />
        </div>

        {/* Estatísticas principais */}
        <div className="relative z-10 mt-7 grid grid-cols-3 gap-2">
          {indicadoresPrincipais.map((item) => (
            <div
              key={item.label}
              className="flex min-w-0 flex-col justify-center rounded-xl bg-[#172033] px-2 py-4"
            >
              <strong className="text-center text-3xl font-black tabular-nums text-[#60A5FA]">
                {item.valor}
              </strong>

              <span className="mt-1 text-center text-[8px] font-bold tracking-wider text-white/60">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Estatísticas complementares */}
        {indicadores.length > 0 && (
          <div className="relative z-10 mt-6">
            <div className="mb-3 flex items-center gap-2">
              <div className="h-px flex-1 bg-white/15" />
              <span className="text-[9px] font-bold tracking-[0.2em] text-white/40">
                NÚMEROS DA TEMPORADA
              </span>
              <div className="h-px flex-1 bg-white/15" />
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-5">
              {indicadores.map((item) => (
                <div key={item.label} className="min-w-0">
                  <strong className="block text-2xl font-black tabular-nums text-white">
                    {item.valor}
                  </strong>

                  <span className="mt-1 block text-[8px] font-bold tracking-wider text-white/45">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Rodapé de destaque */}
        <div className="relative z-10 mt-6 rounded-xl bg-[#2563EB] p-4 text-white">
          <div className="flex items-center gap-2">
            <Trophy size={18} strokeWidth={2.5} />

            <span className="text-xs font-black uppercase tracking-wider">
              Essa foi a minha temporada!
            </span>
          </div>

          <p className="mt-2 text-[9px] font-semibold text-white/75">
            Futebol, amizade e histórias para contar.
          </p>
        </div>

        <footer className="relative z-10 mt-5 flex items-center justify-between">
          <span className="text-[8px] font-bold tracking-[0.15em] text-white/35">
            @righigor
          </span>

          <span className="text-[9px] font-black tracking-wider text-[#60A5FA]">
            PELADA SM
          </span>
        </footer>
      </div>

      {/* Ações fora da imagem */}
      <div className="flex w-full max-w-[360px] gap-3">
        <button
          type="button"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation();
            void compartilhar();
          }}
          disabled={compartilhando}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-black text-white transition-opacity hover:opacity-90 disabled:opacity-50 z-50"
        >
          <Share2 size={18} />
          {compartilhando ? "GERANDO..." : "COMPARTILHAR"}
        </button>

        <button
          type="button"
          onClick={async () => {
            try {
              setCompartilhando(true);

              const blob = await gerarImagem();
              if (!blob) return;

              const url = URL.createObjectURL(blob);
              const link = document.createElement("a");

              link.href = url;
              link.download = `peladasm-retrospectiva-${temporada}.png`;
              link.click();

              URL.revokeObjectURL(url);
            } catch (error) {
              console.error("Erro ao baixar imagem:", error);
            } finally {
              setCompartilhando(false);
            }
          }}
          disabled={compartilhando}
          aria-label="Baixar imagem"
          className="flex items-center justify-center rounded-xl border border-white/20 px-4 text-white transition-colors hover:bg-white/10 disabled:opacity-50 z-50"
        >
          <Download size={19} />
        </button>
      </div>
    </section>
  );
}
