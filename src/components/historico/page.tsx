import type { HistoricoProps } from '@/types'

interface HistoricoComponentProps {
  data: HistoricoProps[];
}

export function Historico({ data }: HistoricoComponentProps) {
  return (
    <div className='px-10 py-5'>
      <table className="table-auto border-collapse border border-gray-400 w-full text-left">
        <thead>
          <tr>
            <th className="border border-gray-400 p-2">Moeda de Origem</th>
            <th className="border border-gray-400 p-2">Moeda de Destino</th>
            <th className="border border-gray-400 p-2">Valor de Origem</th>
            <th className="border border-gray-400 p-2">Valor de Destino</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.conversor_id} className="hover:bg-gray-100">
              <td className="border border-gray-400 p-2">{item.moeda_origem}</td>
              <td className="border border-gray-400 p-2">{item.moeda_destino}</td>
              <td className="border border-gray-400 p-2">{item.valor_origem}</td>
              <td className="border border-gray-400 p-2">{item.valor_destino}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
  
}