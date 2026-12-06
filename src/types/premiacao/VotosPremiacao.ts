import type { Timestamp } from "firebase/firestore";

export interface VotoPremiacaoInput {
  premiacaoId: string;
  votosCategorias: Record<string, string>;
  selecaoTemporada?: {
    goleiro: string;
    fixo: string;
    alaEsquerdo: string;
    alaDireito: string;
    pivo: string;
  };
}

export interface SelecaoTemporadaVoto {
  goleiro: string;
  fixo: string;
  alaEsquerdo: string;
  alaDireito: string;
  pivo: string;
}

export interface CriarVotoPremiacaoInput {
  premiacaoId: string;
  votosCategorias: Record<string, string>;
  selecaoTemporada?: SelecaoTemporadaVoto;
}

export interface VotoPremiacao {
  id: string;
  votosCategorias: Record<string, string>;
  selecaoTemporada?: SelecaoTemporadaVoto;
  dataVoto: Timestamp | null;
}