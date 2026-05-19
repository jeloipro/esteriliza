import { BarChart3 } from 'lucide-react'

export default function Slide01() {
  return (
    <div className="h-full flex flex-col justify-center items-center text-center space-y-8">
      <div className="flex items-center justify-center gap-4">
        <BarChart3 size={64} className="text-bioxxi-primary" />
        <div>
          <h1 className="text-5xl font-bold text-bioxxi-primary">BIOXXI VB6</h1>
          <p className="text-2xl text-gray-600">Plano de Remediação e Modernização</p>
        </div>
      </div>

      <div className="space-y-4 pt-8">
        <h2 className="text-3xl font-semibold text-gray-800">
          Análise de Riscos, Oportunidades e Investimento
        </h2>
        <p className="text-xl text-gray-600">Apresentado para: Conselho de Administração</p>
        <p className="text-lg text-gray-500">Maio 2026 | 45 minutos</p>
      </div>

      <div className="pt-12 border-t border-gray-200 w-full">
        <p className="text-sm text-gray-500">Confidencial - Distribuição limitada</p>
      </div>
    </div>
  )
}
