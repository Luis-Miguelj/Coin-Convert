import { CoinConvert } from "@/entities/coin-convert"
import { CoinConvertProps } from "@/entities/coin-convert"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("userId")

  if (!userId) {
    return Response.json({ error: "userId é obrigatório" }, { status: 400 })
  }

  console.log("Parâmetro ID recebido na rota:", userId)
  const coinConvert = new CoinConvert()

  const historico = await coinConvert.getHistorico(userId)

  return Response.json(historico)
}

export async function POST(req: Request) {
  const data = await req.json()

  const coinConvert = new CoinConvert()
  const historico = await coinConvert.criarHistorico(data as unknown as CoinConvertProps) 

  return Response.json(historico)
}
