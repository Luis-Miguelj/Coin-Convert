'use client'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import  type { CoinConvert } from '@/types'
import { useState } from 'react'
import { AlertError } from '../alert-error'
import { cadastroBanco } from '@/function/cadastro-banco'



export function Conversor({EURBRL, USDBRL}: CoinConvert) {

  const [amount, setAmount] = useState('0.00')
  const [moedaNew, setMoedaNew] = useState<string>()
  const [moedaOrig, setMoedaOrig] = useState<string>()
  const [valor, setValor] = useState<string>('0.00')
  const [error, setError] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  function calculoConversao(moedaOrig: string, moedaNew: string, valor: number) {
    if(!moedaNew || !moedaOrig || !valor){
      setError(true)
      setErrorMessage('Por favor, preencha todos os campos corretamente antes de realizar a conversão.')
      return
    }
    if(moedaNew === moedaOrig){
      setError(true)
      setErrorMessage('As moedas de origem e destino não podem ser iguais.')
      return
    }
    let fator = '0.00'
    let soma = 0
    if (moedaOrig === 'BRL') {
      if (moedaNew === 'EUR') {
        fator = EURBRL.high
      } else if (moedaNew === 'USD') {
        fator = USDBRL.high
      }
      soma = valor / parseFloat(fator)
    } else {
      if (moedaOrig === 'EUR') {
        fator = EURBRL.high
      } else if (moedaOrig === 'USD') {
        fator = USDBRL.high
      }
      soma = valor * parseFloat(fator)
    }
    setAmount(soma.toFixed(2))
    cadastroBanco({moedaNew, moedaOrig, valor, valorConvertido: Number(soma.toFixed(2))})
  }


  return (
    <div className="flex flex-col gap-10 items-center justify-center min-h-[80vh]">
      <h1 className="text-5xl font-black">Coin Convert</h1>
      <div className="flex flex-col gap-5">
        <div className="flex gap-x-4">
          <div>
            <h1>Moeda de origem:</h1>
            <Select onValueChange={(e)=>setMoedaOrig(e)} required>
              <SelectTrigger className="w-46">
                <SelectValue placeholder="Selecione a moeda" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="BRL">BRL</SelectItem>
                <SelectItem value="USD">USD</SelectItem>
                <SelectItem value="EUR">EUR</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <h1>Moeda de destino:</h1>
            <Select onValueChange={e => setMoedaNew(e)} required>
              <SelectTrigger className="w-46">
                <SelectValue placeholder="Selecione a moeda"/>
              </SelectTrigger>
              <SelectContent >
                <SelectItem value="BRL">BRL</SelectItem>
                <SelectItem value="USD">USD</SelectItem>
                <SelectItem value="EUR">EUR</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex flex-col gap-5 items-center justify-center">
          <div className="flex flex-col gap-2">
            <h1>Valor que deseja converter:</h1>
            <input
              type="text"
              placeholder="Digite a quantidade"
              className="p-2 border rounded-md w-96"
              onChange={(e) => setValor(e.target.value)}
              required
            />
          </div>
          <button
            className="bg-blue-500 w-96 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
            onClick={() => calculoConversao(moedaOrig!, moedaNew!, Number(valor))}
          >
            Converter
          </button>
        </div>
        <div className="flex justify-center text-[40px]">
          <h1>{amount}</h1>
        </div>
      </div>
      <AlertError isError={error} setCloseError={setError} errorMessage={errorMessage}/>
    </div>
  )
}
