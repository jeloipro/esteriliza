import React from 'react'
import { AlertCircle, TrendingUp, DollarSign, Calendar, Users, CheckCircle2, BarChart3 } from 'lucide-react'
import { Slide05Chart, Slide06Chart, Slide07Timeline, Slide10RiskMatrix } from '@/components/charts/SlideCharts'

// Slide 01: Title/Cover
export function Slide01() {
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

// Slide 02: Contexto
export function Slide02() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-bioxxi-primary">Contexto - O Sistema BIOXXI VB6</h1>
      
      <div className="grid grid-cols-2 gap-6 pt-4">
        <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
          <h3 className="font-bold text-lg mb-3 text-bioxxi-primary">Tecnologia</h3>
          <ul className="space-y-2 text-sm">
            <li><strong>Linguagem:</strong> Visual Basic 6 (1998)</li>
            <li><strong>Suporte:</strong> Descontinuado (2008)</li>
            <li><strong>Status:</strong> 18 anos sem updates</li>
            <li><strong>Manutenção:</strong> Expertise rara no mercado</li>
          </ul>
        </div>

        <div className="bg-green-50 p-6 rounded-lg border-2 border-green-200">
          <h3 className="font-bold text-lg mb-3 text-bioxxi-primary">Tamanho & Escala</h3>
          <ul className="space-y-2 text-sm">
            <li><strong>Formulários:</strong> 183</li>
            <li><strong>Código:</strong> ~110.000 linhas</li>
            <li><strong>Módulos:</strong> 7 principais</li>
            <li><strong>Criticidade:</strong> Sistema de negócio crítico</li>
          </ul>
        </div>
      </div>

      <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-bioxxi-warning mt-4">
        <p className="text-sm text-gray-700">
          <strong>Situação:</strong> Sistema funciona bem do ponto de vista de negócio, mas a fundação técnica está envelhecendo. Precisamos definir estratégia responsável para o futuro.
        </p>
      </div>
    </div>
  )
}

// Slide 03: Achados Críticos
export function Slide03() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-bioxxi-primary">Achados Críticos - Síntese Executiva</h1>
      
      <div className="grid grid-cols-3 gap-4 pt-4">
        {/* Card Segurança */}
        <div className="bg-red-50 p-5 rounded-lg border-2 border-red-300">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle size={24} className="text-bioxxi-danger" />
            <h3 className="font-bold text-red-700">SEGURANÇA</h3>
          </div>
          <div className="text-xs space-y-2">
            <p className="font-semibold text-red-900">CVSS: 9.8 (CRÍTICO)</p>
            <ul className="list-disc list-inside text-red-800 space-y-1">
              <li>1.400+ SQL Injections</li>
              <li>48 senhas hardcoded</li>
              <li>12 contas SA expostas</li>
              <li>100% dados plaintext</li>
              <li>Zero logs de auditoria</li>
            </ul>
          </div>
        </div>

        {/* Card Arquitetura */}
        <div className="bg-orange-50 p-5 rounded-lg border-2 border-orange-300">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={24} className="text-orange-700" />
            <h3 className="font-bold text-orange-700">ARQUITETURA</h3>
          </div>
          <div className="text-xs space-y-2">
            <p className="font-semibold text-orange-900">Score: 3.2 / 10</p>
            <ul className="list-disc list-inside text-orange-800 space-y-1">
              <li>50-60% duplicação</li>
              <li>280+ GOTO statements</li>
              <li>SOLID: todas violadas</li>
              <li>6 God Objects gigantes</li>
              <li>Lógica negócio na UI (253x)</li>
            </ul>
          </div>
        </div>

        {/* Card Operacional */}
        <div className="bg-yellow-50 p-5 rounded-lg border-2 border-yellow-300">
          <div className="flex items-center gap-2 mb-3">
            <Users size={24} className="text-yellow-700" />
            <h3 className="font-bold text-yellow-700">OPERACIONAL</h3>
          </div>
          <div className="text-xs space-y-2">
            <p className="font-semibold text-yellow-900">Capacidade: FIXA</p>
            <ul className="list-disc list-inside text-yellow-800 space-y-1">
              <li>Zero escalabilidade</li>
              <li>N+1 queries (lento)</li>
              <li>85% locks pessimistas</li>
              <li>Zero monitoramento</li>
              <li>Suporte: €50K+/ano</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-4 p-3 bg-red-100 rounded border border-red-300 text-sm text-red-900">
        <strong>⚠️ Conclusão:</strong> Vulnerabilidades são exploração trivial. Compliance GDPR é impossível. Sistema está em caminho para falha.
      </div>
    </div>
  )
}

// Slide 04: Impacto de Risco
export function Slide04() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-bioxxi-primary">Impacto de Risco - Cenário de Não Ação</h1>
      
      <div className="space-y-3 pt-4">
        <div className="flex items-center gap-3 p-3 bg-red-50 rounded border-l-4 border-bioxxi-danger">
          <AlertCircle className="text-bioxxi-danger flex-shrink-0" />
          <div className="text-sm">
            <strong>Violação de Dados:</strong> €500K-€2M | Probabilidade: Alta (6-12 meses)
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-red-50 rounded border-l-4 border-bioxxi-danger">
          <AlertCircle className="text-bioxxi-danger flex-shrink-0" />
          <div className="text-sm">
            <strong>Multa GDPR:</strong> €1M-€20M | Probabilidade: Muito Alta (4% do faturamento)
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-orange-50 rounded border-l-4 border-orange-500">
          <AlertCircle className="text-orange-600 flex-shrink-0" />
          <div className="text-sm">
            <strong>Downtime/Indisponibilidade:</strong> €50K-€500K/dia | Probabilidade: Média-Alta
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-orange-50 rounded border-l-4 border-orange-500">
          <AlertCircle className="text-orange-600 flex-shrink-0" />
          <div className="text-sm">
            <strong>Sabotagem Interna:</strong> €200K-€1M | Probabilidade: Média
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded border-l-4 border-yellow-600">
          <AlertCircle className="text-yellow-700 flex-shrink-0" />
          <div className="text-sm">
            <strong>Reputação/Confiança:</strong> Incalculável | Probabilidade: Alta
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-red-100 rounded">
        <p className="text-lg font-bold text-bioxxi-danger">
          Total Exposição (5 anos): €2.5M - €21.5M
        </p>
        <p className="text-sm text-gray-700 mt-2">
          Isto não é "se". É "quando". Uma única falha SQL Injection expõe tudo.
        </p>
      </div>
    </div>
  )
}

// Slide 05: 3 Cenários
export function Slide05() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-bioxxi-primary">Três Cenários de Decisão</h1>
      
      {/* Chart */}
      <Slide05Chart />

      {/* Text Summary */}
      <div className="grid grid-cols-3 gap-4 text-xs mt-4">
        <div className="bg-red-50 p-3 rounded-lg border-2 border-red-300">
          <h3 className="font-bold text-red-900 mb-2">❌ CENÁRIO A</h3>
          <ul className="space-y-1 text-red-800 text-xs">
            <li><strong>Investimento:</strong> €0</li>
            <li><strong>ROI:</strong> -€21.5M</li>
            <li><strong>Voto:</strong> REJEITAR</li>
          </ul>
        </div>

        <div className="bg-yellow-50 p-3 rounded-lg border-2 border-yellow-400">
          <h3 className="font-bold text-yellow-900 mb-2">🟡 CENÁRIO B</h3>
          <ul className="space-y-1 text-yellow-800 text-xs">
            <li><strong>Investimento:</strong> €550K</li>
            <li><strong>ROI:</strong> €440K (0.8:1)</li>
            <li><strong>Voto:</strong> QUESTIONAR</li>
          </ul>
        </div>

        <div className="bg-green-50 p-3 rounded-lg border-2 border-green-400">
          <h3 className="font-bold text-green-900 mb-2">✅ CENÁRIO C</h3>
          <ul className="space-y-1 text-green-800 text-xs">
            <li><strong>Investimento:</strong> €862K</li>
            <li><strong>ROI:</strong> €11M (10:1)</li>
            <li><strong>Voto:</strong> RECOMENDAR</li>
          </ul>
        </div>
      </div>

      <div className="mt-4 p-3 bg-green-100 rounded border-2 border-green-300 text-sm">
        <strong>Decisão:</strong> Cenário C é único financeiramente viável. Investimento 35% maior que B, retorno 1.250% maior.
      </div>
    </div>
  )
}

// Slide 06: Análise Financeira
export function Slide06() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-bioxxi-primary">Análise Financeira - ROI Cenário C</h1>
      
      {/* ROI Timeline Chart */}
      <Slide06Chart />

      <div className="grid grid-cols-3 gap-3 text-xs mt-4">
        <div className="bg-blue-100 p-3 rounded text-center">
          <p className="text-gray-700"><strong>Investimento:</strong></p>
          <p className="text-lg font-bold text-bioxxi-primary">€368K</p>
        </div>
        <div className="bg-yellow-100 p-3 rounded text-center">
          <p className="text-gray-700"><strong>Payback:</strong></p>
          <p className="text-lg font-bold text-bioxxi-primary">2-6 semanas</p>
        </div>
        <div className="bg-green-100 p-3 rounded text-center">
          <p className="text-gray-700"><strong>Retorno (Realista):</strong></p>
          <p className="text-lg font-bold text-bioxxi-primary">€11M (10:1)</p>
        </div>
      </div>

      <div className="mt-4 p-3 bg-green-100 rounded border border-green-300 text-sm">
        <strong>Conclusão:</strong> Investimento retorna DURANTE execução. Cenário conservador (€1.67M) já justifica. TCO 5 anos reduz 40%.
      </div>
    </div>
  )
}


// Slide 07: Timeline
export function Slide07() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-bioxxi-primary">Timeline de Implementação - 26 Semanas</h1>
      
      {/* Gantt-style Timeline */}
      <Slide07Timeline />

      <div className="mt-4 p-3 bg-blue-100 rounded border border-blue-300 text-sm">
        <strong>Estrutura:</strong> 4 fases sequenciais, cada com go/no-go checkpoint. Buffer 15% embutido. Não continuamos com esperança - dados determinam decisões.
      </div>
    </div>
  )
}

// Slides 08-12 (Abreviados por espaço)
export function Slide08() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-bioxxi-primary">Estrutura do Time</h1>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="bg-blue-50 p-3 rounded">
          <p className="font-bold text-bioxxi-primary">Arquiteto .NET 6+</p>
          <p className="text-xs text-gray-700">1.0 FTE | 15+ anos | €52K</p>
        </div>
        <div className="bg-blue-50 p-3 rounded">
          <p className="font-bold text-bioxxi-primary">2 Devs Senior</p>
          <p className="text-xs text-gray-700">2.0 FTE | .NET + TDD | €88K</p>
        </div>
        <div className="bg-blue-50 p-3 rounded">
          <p className="font-bold text-bioxxi-primary">QA/Tester</p>
          <p className="text-xs text-gray-700">1.0 FTE | Testes automatizados | €31K</p>
        </div>
        <div className="bg-blue-50 p-3 rounded">
          <p className="font-bold text-bioxxi-primary">DevOps/SRE</p>
          <p className="text-xs text-gray-700">0.5 FTE | Azure + CI/CD | €16K</p>
        </div>
      </div>
      <p className="text-sm text-gray-700 mt-4"><strong>Total:</strong> 5.2 FTE | 26 semanas | Pós-projeto: 2 devs maintainers</p>
    </div>
  )
}

export function Slide09() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-bioxxi-primary">Marcos & Critérios de Sucesso</h1>
      <div className="space-y-2 text-sm">
        <p className="flex items-center gap-2"><CheckCircle2 className="text-green-600" size={18} /> <strong>SQL Injections:</strong> 1.400+ → 0</p>
        <p className="flex items-center gap-2"><CheckCircle2 className="text-green-600" size={18} /> <strong>Code Quality:</strong> 3.2/10 → 8.0/10</p>
        <p className="flex items-center gap-2"><CheckCircle2 className="text-green-600" size={18} /> <strong>Test Coverage:</strong> 5% → 85%+</p>
        <p className="flex items-center gap-2"><CheckCircle2 className="text-green-600" size={18} /> <strong>Uptime SLA:</strong> 97% → 99.9%</p>
        <p className="flex items-center gap-2"><CheckCircle2 className="text-green-600" size={18} /> <strong>Security CVSS:</strong> 9.8 → &lt;1.5</p>
      </div>
    </div>
  )
}

export function Slide10() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-bioxxi-primary">Riscos & Mitigação</h1>
      
      {/* Risk Matrix Chart */}
      <Slide10RiskMatrix />

      <div className="space-y-2 text-xs mt-4">
        <div className="p-2 bg-red-50 rounded border-l-2 border-bioxxi-danger">
          <strong>R1: Expertise .NET rara</strong> → Recrutamento HOJE com headhunters
        </div>
        <div className="p-2 bg-red-50 rounded border-l-2 border-bioxxi-danger">
          <strong>R2: Acoplamento legacy</strong> → Fase 2 prototipa em semana 8 (early warning)
        </div>
        <div className="p-2 bg-orange-50 rounded">
          <strong>R3: Falha produção</strong> → Testes automatizados + rollback plan
        </div>
        <div className="p-2 bg-orange-50 rounded">
          <strong>R4: Timeline slip</strong> → Agile sprints 2-sem + buffer 15% (+€123K)
        </div>
        <div className="p-2 bg-orange-50 rounded">
          <strong>R5: Scope creep</strong> → Change control board + congelamento escopo
        </div>
      </div>

      <p className="text-xs text-gray-700 mt-3 font-semibold"><strong>Contingência Total:</strong> +15% tempo (32 sem) + +15% orçamento (€948K). Não é esperança - é planejamento.</p>
    </div>
  )
}

export function Slide11() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-bioxxi-primary">Próximas Ações - 30 Dias</h1>
      <div className="space-y-3 text-sm">
        <div className="p-3 bg-red-100 rounded font-bold text-bioxxi-danger">
          ☐ Board aprova Fase 1 (€40-60K) + direção geral Fases 2-4
        </div>
        <div className="p-3 bg-yellow-100 rounded">
          ☐ <strong>Recrutamento inicia:</strong> Arquiteto .NET, 2 Devs Senior (headhunters)
        </div>
        <div className="p-3 bg-yellow-100 rounded">
          ☐ <strong>Infra setup:</strong> Azure, repos GitHub, licenças .NET
        </div>
        <div className="p-3 bg-green-100 rounded">
          ☐ <strong>Fase 1 inicia Semana 4 (26 Abril):</strong> Task force segurança
        </div>
      </div>
    </div>
  )
}

export function Slide12() {
  return (
    <div className="h-full flex flex-col justify-center items-center text-center space-y-8">
      <h1 className="text-5xl font-bold text-bioxxi-primary">Perguntas?</h1>
      <div className="space-y-4 max-w-2xl">
        <p className="text-lg text-gray-700">
          Estou pronto para discutir qualquer aspecto: financeiro, técnico, operacional ou estratégico.
        </p>
        <div className="border-t border-gray-300 pt-6">
          <p className="text-xl font-semibold text-bioxxi-primary">Próximo Passo:</p>
          <p className="text-gray-700 mt-2">Votação do board hoje ou próxima reunião</p>
        </div>
      </div>
    </div>
  )
}
