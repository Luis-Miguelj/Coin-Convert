export interface CoinConvert {
  USDBRL: {
    code: string
    codein: string
    name: string
    high: string
  }
  EURBRL: {
    code: string
    codein: string
    name: string
    high: string
  }
}

export interface HistoricoProps {
  conversor_id: string;
  user_id: string;
  moeda_origem: string;
  moeda_destino: string;
  valor_origem: number;
  valor_destino: number;
}