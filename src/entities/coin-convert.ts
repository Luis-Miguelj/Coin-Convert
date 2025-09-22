import { sql } from "@/db"

export interface CoinConvertProps {
  conversorId: string
  userId: string
  moedaOrigem: string
  moedaDestino: string
  valorOrigem: number
  valorDestino: number
}

export class CoinConvert {
  async criarHistorico(data: CoinConvertProps) {
    console.log("Dados recebidos para criar histórico:")
    console.log(data)
    try {
      await sql`
        INSERT INTO historico (conversor_id, user_id, moeda_origem, moeda_destino, valor_origem, valor_destino)
        VALUES (${data.conversorId}, ${data.userId},${data.moedaOrigem}, ${data.moedaDestino}, ${data.valorOrigem}, ${data.valorDestino})
      `
    } catch (error) {
      console.error(error)
      throw new Error("Erro ao cadastrar item no histórico")
    }

    return { message: "Item salvo no histórico" }
  }

  async getHistorico(userId: string) {
    const historico = await sql`select * from historico where user_id = ${userId} order by data desc`
    console.log(historico)
    return historico
  }
}
