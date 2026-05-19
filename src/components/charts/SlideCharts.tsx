import React from 'react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  ComposedChart,
} from 'recharts'

// Slide 05: 3 Cenários Chart
export function Slide05Chart() {
  const data = [
    { scenario: 'A: Nada', investment: 0, roi: -21500, fill: '#CC0000' },
    { scenario: 'B: Remediar', investment: 550, roi: 440, fill: '#FFFF00' },
    { scenario: 'C: Remediar+Modernizar', investment: 862, roi: 11000, fill: '#009944' },
  ]

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="scenario" />
        <YAxis yAxisId="left" label={{ value: 'Investimento (€K)', angle: -90, position: 'insideLeft' }} />
        <YAxis yAxisId="right" orientation="right" label={{ value: 'Retorno (€K)', angle: 90, position: 'insideRight' }} />
        <Tooltip />
        <Legend />
        <Bar yAxisId="left" dataKey="investment" name="Investimento (€K)" fill="#8884d8" />
        <Bar yAxisId="right" dataKey="roi" name="ROI (€K)" fill="#82ca9d" />
      </BarChart>
    </ResponsiveContainer>
  )
}

// Slide 06: ROI Timeline (Year 1)
export function Slide06Chart() {
  const data = [
    { week: 0, conservative: 0, realistic: 0, optimistic: 0 },
    { week: 2, conservative: 167, realistic: 1100, optimistic: 2200 },
    { week: 4, conservative: 334, realistic: 2200, optimistic: 4400 },
    { week: 8, conservative: 835, realistic: 5500, optimistic: 11000 },
    { week: 12, conservative: 1250, realistic: 8250, optimistic: 16500 },
    { week: 26, conservative: 1670, realistic: 11000, optimistic: 22000 },
  ]

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="week" label={{ value: 'Semanas', position: 'insideBottomRight', offset: -5 }} />
        <YAxis label={{ value: 'ROI (€K)', angle: -90, position: 'insideLeft' }} />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="conservative" stroke="#FF6B6B" name="Conservador (1.9:1)" strokeWidth={2} />
        <Line type="monotone" dataKey="realistic" stroke="#FFD700" name="Realista (10:1)" strokeWidth={2} />
        <Line type="monotone" dataKey="optimistic" stroke="#4ECB71" name="Otimista (26.7:1)" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  )
}

// Slide 07: Gantt-style Timeline (using ComposedChart as alternative)
export function Slide07Timeline() {
  const phaseData = [
    { name: 'Fase 1: Segurança', start: 0, duration: 4, color: '#CC0000', budget: 50 },
    { name: 'Fase 2: Protótipo', start: 4, duration: 4, color: '#FFFF00', budget: 100 },
    { name: 'Fase 3: Migração (3 mods)', start: 8, duration: 12, color: '#003366', budget: 510 },
    { name: 'Fase 4: Consolidação', start: 20, duration: 6, color: '#009944', budget: 162 },
  ]

  const timelineData = Array.from({ length: 27 }, (_, i) => ({
    week: i,
    fase1: i < 4 ? 1 : 0,
    fase2: i >= 4 && i < 8 ? 1 : 0,
    fase3: i >= 8 && i < 20 ? 1 : 0,
    fase4: i >= 20 && i < 26 ? 1 : 0,
  }))

  return (
    <div className="space-y-4">
      {/* Phase bars */}
      <div className="space-y-2">
        {phaseData.map((phase, idx) => (
          <div key={idx} className="flex items-center gap-3">
            <div className="w-32 text-xs font-semibold">{phase.name}</div>
            <div className="flex-grow relative h-8 bg-gray-100 rounded border border-gray-300">
              <div
                className="h-full rounded flex items-center justify-center text-xs font-bold text-white"
                style={{
                  backgroundColor: phase.color,
                  marginLeft: `${(phase.start / 26) * 100}%`,
                  width: `${(phase.duration / 26) * 100}%`,
                }}
              >
                {phase.duration}w | €{phase.budget}K
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Milestones */}
      <div className="grid grid-cols-4 gap-2 mt-4 text-xs">
        <div className="p-2 bg-red-100 rounded text-center border-2 border-red-300">
          <p className="font-bold">Week 4</p>
          <p>Go/No-Go</p>
        </div>
        <div className="p-2 bg-yellow-100 rounded text-center border-2 border-yellow-300">
          <p className="font-bold">Week 8</p>
          <p>MVP OK?</p>
        </div>
        <div className="p-2 bg-blue-100 rounded text-center border-2 border-blue-300">
          <p className="font-bold">Week 20</p>
          <p>3 Mods?</p>
        </div>
        <div className="p-2 bg-green-100 rounded text-center border-2 border-green-300">
          <p className="font-bold">Week 26</p>
          <p>✓ Complete</p>
        </div>
      </div>
    </div>
  )
}

// Slide 10: Risk Matrix (Scatter plot)
export function Slide10RiskMatrix() {
  const riskData = [
    { name: 'R1: .NET Expertise', probability: 80, impact: 85, color: '#CC0000' },
    { name: 'R2: Legacy Coupling', probability: 70, impact: 80, color: '#CC0000' },
    { name: 'R3: Production Fail', probability: 40, impact: 75, color: '#FFFF00' },
    { name: 'R4: Timeline Slip', probability: 50, impact: 60, color: '#FFFF00' },
    { name: 'R5: Scope Creep', probability: 65, impact: 50, color: '#FFFF00' },
  ]

  return (
    <ResponsiveContainer width="100%" height={300}>
      <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          type="number"
          dataKey="probability"
          name="Probabilidade (%)"
          domain={[0, 100]}
          label={{ value: 'Probabilidade (%)', position: 'insideBottomRight', offset: -5 }}
        />
        <YAxis
          type="number"
          dataKey="impact"
          name="Impacto (%)"
          domain={[0, 100]}
          label={{ value: 'Impacto (%)', angle: -90, position: 'insideLeft' }}
        />
        <Tooltip cursor={{ strokeDasharray: '3 3' }} content={<CustomTooltip />} />
        <Scatter name="Riscos" data={riskData} fill="#8884d8">
          {riskData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Scatter>
      </ScatterChart>
    </ResponsiveContainer>
  )
}

interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{ payload: { name: string } }>
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-2 border border-gray-300 rounded shadow-lg text-xs">
        <p className="font-bold">{payload[0].payload.name}</p>
      </div>
    )
  }
  return null
}
