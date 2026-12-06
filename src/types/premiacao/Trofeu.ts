import type { JogadorPremiado } from "./Resultado";

export type PosicaoSelecaoTemporada =
  | "goleiro"
  | "fixo"
  | "alaEsquerdo"
  | "alaDireito"
  | "pivo";

interface TrofeuBase {
  id: string;
  idPremiacao: string;
  nomeEdicao: string;
  jogador: JogadorPremiado;
  dataFinalizacao: string;
}

export interface TrofeuCategoria extends TrofeuBase {
  tipo: "CATEGORIA";
  idCategoria: string;
  nomeCategoria: string;
  detalhes: string;
}

export interface TrofeuSelecaoTemporada extends TrofeuBase {
  tipo: "SELECAO_TEMPORADA";
  nomeCategoria: "Seleção da Temporada";
  posicao: PosicaoSelecaoTemporada;
}

export type TrofeuJogador =
  | TrofeuCategoria
  | TrofeuSelecaoTemporada;
