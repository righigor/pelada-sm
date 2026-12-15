import type { JogadorEstatistica } from "@/types/partida/Estatisticas";
import type { PartidaByIDResponseType } from "@/types/partida/PartidaById";
import type { PartidaKey } from "@/types/PartidaStore";
import type { TrofeuJogador } from "@/types/premiacao/Trofeu";
import { PARTIDA_STATUS } from "@/utils/constants";
import type { JogadorNewResponseType } from "@/types/jogadores/Jogador";
import {
  calcularRankingDuplas,
  type DuplaType,
} from "@/utils/estatisticas/duplas-helper";

const TIME_ZONE = "America/Sao_Paulo";

const TIMES: PartidaKey[] = ["azul", "preto", "branco", "vermelho", "goleiros"];

const MESES = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

interface DataCalendario {
  ano: number;
  mes: number;
}

export interface EstatisticaPartidaJogador {
  partidaId: string;
  data: Date;
  gols: number;
  assistencias: number;
  golsContra: number;
  defesasDificeis: number;
}

export interface EstatisticasMes {
  mes: number;
  nome: string;
  partidas: number;
  gols: number;
  assistencias: number;
  participacoesOfensivas: number;
}

export interface GrupoPremiacao {
  idPremiacao: string;
  nomeEdicao: string;
  dataFinalizacao: string;
  trofeus: TrofeuJogador[];
}

export interface EstatisticasRetrospectiva {
  temporada: string;
  totalPartidas: number;
  totalGols: number;
  totalAssistencias: number;
  totalGolsContra: number;
  totalDefesasDificeis: number;
  participacoesOfensivas: number;
  mvpGeral: number;
  mvpPorTime: number;
  totalMvps: number;
  partidasComMvp: number;
  mesMaisAtivo: EstatisticasMes | null;
  mesMaisOfensivo: EstatisticasMes | null;
  recordeGols: EstatisticaPartidaJogador | null;
  recordeAssistencias: EstatisticaPartidaJogador | null;
  melhorPartidaOfensiva: EstatisticaPartidaJogador | null;
  estatisticasMensais: EstatisticasMes[];
  premiacoes: GrupoPremiacao[];
  partidas: EstatisticaPartidaJogador[];
  duplaMaisFrequente: DuplaType | null;
  duplaMaisOfensiva: DuplaType | null;
  selecao: DuplaType[];
}

interface CalcularRetrospectivaParams {
  jogadorId: string;
  temporada: string;
  partidas: PartidaByIDResponseType[];
  trofeus: TrofeuJogador[];
  jogadores: JogadorNewResponseType[];
}

export type RetrospectivaStory =
  | {
      tipo: "ABERTURA";
      id: "abertura";
      temporada: string;
    }
  | {
      tipo: "PARTICIPACAO";
      id: "participacao";
      totalPartidas: number;
    }
  | {
      tipo: "MES_MAIS_ATIVO";
      id: "mes-mais-ativo";
      mes: string;
      totalPartidas: number;
    }
  | {
      tipo: "RECORDE_GOLS";
      id: "recorde-gols";
      gols: number;
      partidaId: string;
    }
  | {
      tipo: "RECORDE_ASSISTENCIAS";
      id: "recorde-assistencias";
      assistencias: number;
      partidaId: string;
    }
  | {
      tipo: "MELHOR_PARTIDA";
      id: "melhor-partida";
      gols: number;
      assistencias: number;
      partidaId: string;
      data: Date;
    }
  | {
      tipo: "MES_MAIS_OFENSIVO";
      id: "mes-mais-ofensivo";
      mes: string;
      participacoesOfensivas: number;
    }
  | {
      tipo: "MVP";
      id: "mvp";
      total: number;
      mvpGeral: number;
      mvpPorTime: number;
      partidasComMvp: number;
    }
  | {
      tipo: "PREMIACAO";
      id: string;
      premiacao: GrupoPremiacao;
    }
  | {
      tipo: "ENCERRAMENTO";
      id: "encerramento";
      temporada: string;
    }
  | {
      tipo: "COMPARTILHAMENTO";
      id: "compartilhamento";
      estatisticas: EstatisticasRetrospectiva;
    }
  | {
      tipo: "DUPLAS";
      id: "duplas";
      duplaMaisFrequente: DuplaType | null;
      duplaMaisOfensiva: DuplaType | null;
    }
  | {
      tipo: "SELECAO";
      id: "selecao";
      jogadores: DuplaType[];
      totalPartidas: number;
    };

interface CalcularRetrospectivaParams {
  jogadorId: string;
  temporada: string;
  partidas: PartidaByIDResponseType[];
  trofeus: TrofeuJogador[];
}

function obterDataCalendario(data: Date): DataCalendario {
  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "numeric",
  }).formatToParts(data);

  return {
    ano: Number(partes.find((parte) => parte.type === "year")?.value),
    mes: Number(partes.find((parte) => parte.type === "month")?.value),
  };
}

function obterDataPartida(partida: PartidaByIDResponseType): Date {
  return partida.dataPartida.toDate();
}

function obterDataTrofeu(dataFinalizacao: string): Date | null {
  const data = new Date(dataFinalizacao);

  return Number.isNaN(data.getTime()) ? null : data;
}

function pertenceATemporada(data: Date, temporada: string): boolean {
  return obterDataCalendario(data).ano === Number(temporada);
}

function obterMesMaisRelevante(
  meses: EstatisticasMes[],
  criterio: "partidas" | "participacoesOfensivas",
): EstatisticasMes | null {
  if (meses.length === 0) return null;

  return meses.reduce((melhor, atual) => {
    if (atual[criterio] > melhor[criterio]) return atual;
    return melhor;
  });
}

function calcularEstatisticasPartidas(
  jogadorId: string,
  partidas: PartidaByIDResponseType[],
  temporada: string,
): EstatisticaPartidaJogador[] {
  return partidas
    .filter((partida) => {
      if (partida.status !== PARTIDA_STATUS.FINALIZADO) return false;

      return pertenceATemporada(obterDataPartida(partida), temporada);
    })
    .flatMap((partida) => {
      const estatisticas = TIMES.map(
        (time) => partida.timesEstatisticas?.[time]?.jogadores?.[jogadorId],
      ).filter(
        (jogador): jogador is JogadorEstatistica => jogador !== undefined,
      );

      if (estatisticas.length === 0) return [];

      return [
        {
          partidaId: partida.id,
          data: obterDataPartida(partida),
          gols: estatisticas.reduce(
            (total, jogador) => total + jogador.gols,
            0,
          ),
          assistencias: estatisticas.reduce(
            (total, jogador) => total + jogador.assistencias,
            0,
          ),
          golsContra: estatisticas.reduce(
            (total, jogador) => total + jogador.golsContra,
            0,
          ),
          defesasDificeis: estatisticas.reduce(
            (total, jogador) => total + (jogador.dd ?? 0),
            0,
          ),
        },
      ];
    })
    .sort((a, b) => a.data.getTime() - b.data.getTime());
}

function calcularEstatisticasMensais(
  partidas: EstatisticaPartidaJogador[],
): EstatisticasMes[] {
  const meses = new Map<number, EstatisticasMes>();

  for (const partida of partidas) {
    const { mes } = obterDataCalendario(partida.data);

    const atual = meses.get(mes) ?? {
      mes,
      nome: MESES[mes - 1],
      partidas: 0,
      gols: 0,
      assistencias: 0,
      participacoesOfensivas: 0,
    };

    atual.partidas += 1;
    atual.gols += partida.gols;
    atual.assistencias += partida.assistencias;
    atual.participacoesOfensivas += partida.gols + partida.assistencias;

    meses.set(mes, atual);
  }

  return Array.from(meses.values()).sort((a, b) => a.mes - b.mes);
}

function calcularMvps(
  jogadorId: string,
  partidas: PartidaByIDResponseType[],
  temporada: string,
) {
  let mvpGeral = 0;
  let mvpPorTime = 0;
  const partidasComMvp = new Set<string>();

  for (const partida of partidas) {
    if (partida.status !== PARTIDA_STATUS.FINALIZADO) continue;
    if (!pertenceATemporada(obterDataPartida(partida), temporada)) continue;

    if (partida.resumoPartida?.mvpGeral?.jogadorId === jogadorId) {
      mvpGeral += 1;
      partidasComMvp.add(partida.id);
    }

    for (const time of TIMES) {
      if (partida.resumoPartida?.mvpPorTime?.[time]?.jogadorId === jogadorId) {
        mvpPorTime += 1;
        partidasComMvp.add(partida.id);
      }
    }
  }

  return {
    mvpGeral,
    mvpPorTime,
    totalMvps: mvpGeral + mvpPorTime,
    partidasComMvp: partidasComMvp.size,
  };
}

function agruparPremiacoes(
  jogadorId: string,
  trofeus: TrofeuJogador[],
  temporada: string,
): GrupoPremiacao[] {
  const grupos = new Map<string, GrupoPremiacao>();

  const trofeusDaTemporada = trofeus
    .filter((trofeu) => trofeu.jogador.id === jogadorId)
    .filter((trofeu) => {
      const data = obterDataTrofeu(trofeu.dataFinalizacao);

      return data !== null && pertenceATemporada(data, temporada);
    })
    .sort((a, b) => a.dataFinalizacao.localeCompare(b.dataFinalizacao));

  for (const trofeu of trofeusDaTemporada) {
    const grupo = grupos.get(trofeu.idPremiacao) ?? {
      idPremiacao: trofeu.idPremiacao,
      nomeEdicao: trofeu.nomeEdicao,
      dataFinalizacao: trofeu.dataFinalizacao,
      trofeus: [],
    };

    grupo.trofeus.push(trofeu);
    grupos.set(trofeu.idPremiacao, grupo);
  }

  return Array.from(grupos.values());
}

function calcularDestaquesDuplas(
  jogadorId: string,
  temporada: string,
  jogadores: JogadorNewResponseType[],
  partidas: PartidaByIDResponseType[],
) {
  // Cria uma versão dos jogadores com os companheiros
  // registrados especificamente na temporada selecionada.
  const jogadoresDaTemporada = jogadores.map((jogador) => ({
    ...jogador,
    stats: {
      ...jogador.stats,
      companheiros: jogador.stats?.temporadas?.[temporada]?.companheiros ?? {},
    },
  }));

  const partidasDaTemporada = partidas.filter(
    (partida) =>
      partida.status === PARTIDA_STATUS.FINALIZADO &&
      pertenceATemporada(obterDataPartida(partida), temporada),
  );

  const rankings = calcularRankingDuplas(
    jogadoresDaTemporada,
    partidasDaTemporada,
    Number.MAX_SAFE_INTEGER,
  );

  const duplasDoJogador = rankings.porFrequencia.filter(
    (dupla) => dupla.id1 === jogadorId || dupla.id2 === jogadorId,
  );

  const obterNomeCompanheiro = (dupla: DuplaType) =>
    dupla.id1 === jogadorId ? dupla.nome2 : dupla.nome1;

  const ordenarDesempate = (a: DuplaType, b: DuplaType) =>
    b.gaJuntos - a.gaJuntos ||
    obterNomeCompanheiro(a).localeCompare(obterNomeCompanheiro(b), "pt-BR");

  const porFrequencia = [...duplasDoJogador].sort(
    (a, b) => b.vezesJuntos - a.vezesJuntos || ordenarDesempate(a, b),
  );

  const porGA = [...duplasDoJogador].sort(
    (a, b) =>
      b.gaJuntos - a.gaJuntos ||
      b.vezesJuntos - a.vezesJuntos ||
      a.apelido.localeCompare(b.apelido, "pt-BR"),
  );

  return {
    duplaMaisFrequente: porFrequencia[0] ?? null,
    duplaMaisOfensiva: porGA[0] ?? null,
    selecao: porFrequencia.slice(0, 3),
  };
}

export function calcularRetrospectiva({
  jogadorId,
  temporada,
  partidas,
  trofeus,
  jogadores,
}: CalcularRetrospectivaParams): EstatisticasRetrospectiva {
  const partidasDoJogador = calcularEstatisticasPartidas(
    jogadorId,
    partidas,
    temporada,
  );

  const estatisticasMensais = calcularEstatisticasMensais(partidasDoJogador);

  const totalGols = partidasDoJogador.reduce(
    (total, partida) => total + partida.gols,
    0,
  );

  const totalAssistencias = partidasDoJogador.reduce(
    (total, partida) => total + partida.assistencias,
    0,
  );

  const mvps = calcularMvps(jogadorId, partidas, temporada);

  const premiacoes = agruparPremiacoes(jogadorId, trofeus, temporada);

  const recordeGols =
    partidasDoJogador.reduce<EstatisticaPartidaJogador | null>(
      (melhor, atual) =>
        atual.gols > 0 && (!melhor || atual.gols > melhor.gols)
          ? atual
          : melhor,
      null,
    );

  const recordeAssistencias =
    partidasDoJogador.reduce<EstatisticaPartidaJogador | null>(
      (melhor, atual) =>
        atual.assistencias > 0 &&
        (!melhor || atual.assistencias > melhor.assistencias)
          ? atual
          : melhor,
      null,
    );

  const melhorPartidaOfensiva =
    partidasDoJogador.reduce<EstatisticaPartidaJogador | null>(
      (melhor, atual) => {
        if (!melhor) return atual;

        const totalAtual = atual.gols + atual.assistencias;
        const totalMelhor = melhor.gols + melhor.assistencias;

        if (totalAtual > totalMelhor) return atual;
        if (totalAtual === totalMelhor && atual.gols > melhor.gols) {
          return atual;
        }

        return melhor;
      },
      null,
    );

  const destaquesDuplas = calcularDestaquesDuplas(
    jogadorId,
    temporada,
    jogadores,
    partidas,
  );

  return {
    temporada,
    totalPartidas: partidasDoJogador.length,
    totalGols,
    totalAssistencias,
    totalGolsContra: partidasDoJogador.reduce(
      (total, partida) => total + partida.golsContra,
      0,
    ),
    totalDefesasDificeis: partidasDoJogador.reduce(
      (total, partida) => total + partida.defesasDificeis,
      0,
    ),
    participacoesOfensivas: totalGols + totalAssistencias,
    ...mvps,
    mesMaisAtivo: obterMesMaisRelevante(estatisticasMensais, "partidas"),
    mesMaisOfensivo: obterMesMaisRelevante(
      estatisticasMensais,
      "participacoesOfensivas",
    ),
    recordeGols,
    recordeAssistencias,
    melhorPartidaOfensiva:
      totalGols + totalAssistencias > 0 ? melhorPartidaOfensiva : null,
    estatisticasMensais,
    premiacoes,
    partidas: partidasDoJogador,
    ...destaquesDuplas,
  };
}

export function gerarStoriesRetrospectiva(
  estatisticas: EstatisticasRetrospectiva,
): RetrospectivaStory[] {
  const stories: RetrospectivaStory[] = [
    {
      tipo: "ABERTURA",
      id: "abertura",
      temporada: estatisticas.temporada,
    },
  ];

  if (estatisticas.totalPartidas > 0) {
    stories.push({
      tipo: "PARTICIPACAO",
      id: "participacao",
      totalPartidas: estatisticas.totalPartidas,
    });
  }

  if (estatisticas.mesMaisAtivo) {
    stories.push({
      tipo: "MES_MAIS_ATIVO",
      id: "mes-mais-ativo",
      mes: estatisticas.mesMaisAtivo.nome,
      totalPartidas: estatisticas.mesMaisAtivo.partidas,
    });
  }

  if (estatisticas.recordeGols) {
    stories.push({
      tipo: "RECORDE_GOLS",
      id: "recorde-gols",
      gols: estatisticas.recordeGols.gols,
      partidaId: estatisticas.recordeGols.partidaId,
    });
  }

  if (estatisticas.recordeAssistencias) {
    stories.push({
      tipo: "RECORDE_ASSISTENCIAS",
      id: "recorde-assistencias",
      assistencias: estatisticas.recordeAssistencias.assistencias,
      partidaId: estatisticas.recordeAssistencias.partidaId,
    });
  }

  if (estatisticas.melhorPartidaOfensiva) {
    stories.push({
      tipo: "MELHOR_PARTIDA",
      id: "melhor-partida",
      gols: estatisticas.melhorPartidaOfensiva.gols,
      assistencias: estatisticas.melhorPartidaOfensiva.assistencias,
      partidaId: estatisticas.melhorPartidaOfensiva.partidaId,
      data: estatisticas.melhorPartidaOfensiva.data,
    });
  }

  if (estatisticas.mesMaisOfensivo) {
    stories.push({
      tipo: "MES_MAIS_OFENSIVO",
      id: "mes-mais-ofensivo",
      mes: estatisticas.mesMaisOfensivo.nome,
      participacoesOfensivas:
        estatisticas.mesMaisOfensivo.participacoesOfensivas,
    });
  }

  if (estatisticas.duplaMaisFrequente || estatisticas.duplaMaisOfensiva) {
    stories.push({
      tipo: "DUPLAS",
      id: "duplas",
      duplaMaisFrequente: estatisticas.duplaMaisFrequente,
      duplaMaisOfensiva: estatisticas.duplaMaisOfensiva,
    });
  }

  if (estatisticas.selecao.length > 0) {
    stories.push({
      tipo: "SELECAO",
      id: "selecao",
      jogadores: estatisticas.selecao,
      totalPartidas: estatisticas.totalPartidas,
    });
  }
  if (estatisticas.totalMvps > 0) {
    stories.push({
      tipo: "MVP",
      id: "mvp",
      total: estatisticas.totalMvps,
      mvpGeral: estatisticas.mvpGeral,
      mvpPorTime: estatisticas.mvpPorTime,
      partidasComMvp: estatisticas.partidasComMvp,
    });
  }

  for (const premiacao of estatisticas.premiacoes) {
    stories.push({
      tipo: "PREMIACAO",
      id: `premiacao-${premiacao.idPremiacao}`,
      premiacao,
    });
  }

  stories.push({
    tipo: "ENCERRAMENTO",
    id: "encerramento",
    temporada: estatisticas.temporada,
  });

  stories.push({
    tipo: "COMPARTILHAMENTO",
    id: "compartilhamento",
    estatisticas,
  });

  return stories;
}
