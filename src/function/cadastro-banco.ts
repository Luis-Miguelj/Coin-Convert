'use server'

import { revalidateTag } from "next/cache"
import { cookies } from 'next/headers'
interface CadastroBancoProps {
  moedaOrig: string
  moedaNew: string
  valor: number
  valorConvertido: number
}

export async function cadastroBanco({moedaOrig, moedaNew, valor, valorConvertido}: CadastroBancoProps) {

  if(!(await cookies()).get('userId')) {
    (await cookies()).set({
      name: 'userId',
      value: crypto.randomUUID(),
    })
  }

  const userId = (await cookies()).get('userId')?.value

  console.log('UserId no cadastroBanco:', userId)

  await fetch('http://localhost:3000/api/historico', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      conversorId: crypto.randomUUID(),
      userId: userId,
      moedaOrigem: moedaOrig,
      moedaDestino: moedaNew,
      valorOrigem: valor,
      valorDestino: valorConvertido
    }),
    next: {
      revalidate: 10
    }
  })
  revalidateTag('historico')
  
}
