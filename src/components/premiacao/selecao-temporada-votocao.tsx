import type { PoteType } from "@/types/potes/Potes";
import type { JogadorOpcao } from "./categoria-votacao-card";
import { SeletorPosicao } from "./seletor-posicao";

export interface SelecaoTemporada {
  goleiro: JogadorOpcao | null;
  fixo: JogadorOpcao | null;
  alaEsquerdo: JogadorOpcao | null;
  alaDireito: JogadorOpcao | null;
  pivo: JogadorOpcao | null;
}

interface SelecaoTemporadaVotacaoProps {
  jogadoresAtivos: JogadorOpcao[];
  potes: PoteType[];
  selecao: SelecaoTemporada;
  onChange: (selecao: SelecaoTemporada) => void;
}

export function SelecaoTemporadaVotacao({
  jogadoresAtivos,
  potes,
  selecao,
  onChange,
}: SelecaoTemporadaVotacaoProps) {
  const jogadoresDoPote = (numeroPote: number) => {
    const pote = potes.find((pote) => Number(pote.id) === numeroPote);

    if (!pote) return [];

    const idsDoPote = new Set(pote.jogadores.map((jogador) => jogador.id));

    return jogadoresAtivos
      .filter((jogador) => idsDoPote.has(jogador.id))
      .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
  };

  const posicoes = [
    {
      chave: "pivo",
      nome: "Pivô",
      jogadores: jogadoresDoPote(1),
    },
    {
      chave: "alaEsquerdo",
      nome: "Ala esquerdo",
      jogadores: jogadoresDoPote(2),
    },
    {
      chave: "alaDireito",
      nome: "Ala direito",
      jogadores: jogadoresDoPote(3),
    },
    {
      chave: "fixo",
      nome: "Fixo",
      jogadores: jogadoresDoPote(4),
    },
  ] as const;

  function atualizarPosicao(
    posicao: keyof SelecaoTemporada,
    jogador: JogadorOpcao,
  ) {
    onChange({
      ...selecao,
      [posicao]: jogador,
    });
  }

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-bold">Seleção da Temporada</h2>
        <p className="text-sm text-muted-foreground">
          Monte sua equipe escolhendo um jogador para cada posição. A seleção da temporada é formada por um jogador de cada pote, e o goleiro pode ser escolhido entre todos os jogadores ativos. As posições de linha são meramente ilustrativas.
        </p>
      </div>

      <div className="relative mx-auto h-[850px] w-full max-w-xl overflow-hidden rounded-xl border-2 border-white shadow-lg sm:h-auto sm:aspect-[2/3]">
        {/* Piso de madeira */}
        <div
          className="absolute inset-0"
          style={{
            backgroundColor: "#bd8952",
            backgroundImage: `
        repeating-linear-gradient(
          0deg,
          transparent 0px,
          transparent 38px,
          rgba(85, 48, 20, 0.35) 39px,
          rgba(85, 48, 20, 0.35) 41px
        ),
        repeating-linear-gradient(
          90deg,
          #d5a36b 0px,
          #d5a36b 58px,
          #bd8952 59px,
          #bd8952 116px
        )
      `,
          }}
        />

        {/* Marcações da quadra */}
        <svg
          viewBox="0 0 600 900"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full"
          aria-hidden="true"
        >
          <g fill="none" stroke="white" strokeWidth="4" opacity="0.95">
            {/* Linhas externas */}
            <rect x="20" y="20" width="560" height="860" />

            {/* Linha central */}
            <line x1="20" y1="450" x2="580" y2="450" />

            {/* Círculo central */}
            <circle cx="300" cy="450" r="75" />

            {/* Área penal superior */}
            <path d="M 110 20 A 120 120 0 0 0 230 140 L 370 140 A 120 120 0 0 0 490 20" />

            {/* Área penal inferior */}
            <path d="M 110 880 A 120 120 0 0 1 230 760 L 370 760 A 120 120 0 0 1 490 880" />

            {/* Marcas de pênalti */}
            <circle cx="300" cy="140" r="4" fill="white" />
            <circle cx="300" cy="760" r="4" fill="white" />

            {/* Gols */}
            <rect x="230" y="2" width="140" height="18" />
            <rect x="230" y="880" width="140" height="18" />
          </g>
        </svg>

        {/* Pivô */}
        <div className="absolute left-1/2 top-[15%] -translate-x-1/2">
          <SeletorPosicao
            nome="Pivô"
            jogadorSelecionado={selecao.pivo}
            jogadores={posicoes[0].jogadores}
            descricao="Pote 1"
            onSelect={(jogador) => atualizarPosicao("pivo", jogador)}
          />
        </div>

        {/* Ala esquerdo */}
        <div className="absolute left-[25%] top-[34%] -translate-x-1/2">
          <SeletorPosicao
            nome="Ala esquerdo"
            descricao="Pote 2"
            jogadorSelecionado={selecao.alaEsquerdo}
            jogadores={posicoes[1].jogadores}
            onSelect={(jogador) => atualizarPosicao("alaEsquerdo", jogador)}
          />
        </div>

        {/* Ala direito */}
        <div className="absolute left-[75%] top-[34%] -translate-x-1/2">
          <SeletorPosicao
            nome="Ala direito"
            descricao="Pote 3"
            jogadorSelecionado={selecao.alaDireito}
            jogadores={posicoes[2].jogadores}
            onSelect={(jogador) => atualizarPosicao("alaDireito", jogador)}
          />
        </div>

        {/* Fixo */}
        <div className="absolute left-1/2 top-[58%] -translate-x-1/2">
          <SeletorPosicao
            nome="Fixo"
            descricao="Pote 4"
            jogadorSelecionado={selecao.fixo}
            jogadores={posicoes[3].jogadores}
            onSelect={(jogador) => atualizarPosicao("fixo", jogador)}
          />
        </div>

        {/* Goleiro */}
        <div className="absolute left-1/2 top-[78%] -translate-x-1/2">
          <SeletorPosicao
            nome="Goleiro"
            descricao="Goleiro"
            jogadorSelecionado={selecao.goleiro}
            jogadores={jogadoresAtivos}
            onSelect={(jogador) => atualizarPosicao("goleiro", jogador)}
          />
        </div>
      </div>
    </section>
  );
}
