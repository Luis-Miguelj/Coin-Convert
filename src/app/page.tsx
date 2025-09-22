"use server"
import { Conversor } from "@/components/conversor/page"
import { Historico } from "@/components/historico/page"
import { cookies } from "next/headers"

export default async function Home() {
  const userId = (await cookies()).get("userId")?.value

  console.log("UserId no Home:", userId)
  const moedas = await fetch(
    "https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,BTC-BRL",
    {
      cache: "no-store",
      method: "GET",
      headers: { "Content-Type": "application/json" },
    }
  )
  const dataMoedas = await moedas.json()

  const historico = await fetch(`http://localhost:3000/api/historico?userId=${userId}`, {
    cache: "reload",
    method: "GET",
    headers: { "Content-Type": "application/json" },
    next: { tags: ["historico"], revalidate: 10 }
  })

  const dataHistorico = await historico.json()

  return (
    <>
      <Conversor {...dataMoedas}/>
      <Historico data={dataHistorico}/>
    </>
  )
}
