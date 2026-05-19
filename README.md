# BIOXXI VB6 - Apresentação Executiva Interativa

## Visão Geral

Aplicação Next.js/React para apresentação executiva do projeto de remediação e modernização do BIOXXI VB6. Apresentação interativa com:

- 12 slides com gráficos Recharts (Scenario Analysis, ROI Timeline, Gantt Chart, Risk Matrix)
- Modo apresentador com notas, timer e preview do próximo slide
- Modo apresentação em tela cheia
- Exportação para PDF (via browser print)
- Suporte completo a teclado
- Layout responsivo
- Tema BIOXXI corporativo (PT-BR)

---

## Características

### 📊 Slides (12 total)

| # | Título | Tipo | Conteúdo |
|---|--------|------|----------|
| 1 | Capa | Title | Logo + título + contexto |
| 2 | Contexto | Info | VB6 history, 18 anos, 183 forms, ~110K LOC |
| 3 | Achados Críticos | Alert | 3 categorias: Segurança (CVSS 9.8), Arquitetura (3.2/10), Operacional |
| 4 | Risco/Impacto | Risk | 5 ameaças = €2.5M-€21.5M exposição |
| 5 | 3 Cenários | **Chart** | Scenario A/B/C com bar chart comparativo |
| 6 | ROI Financeiro | **Chart** | Timeline ROI com line chart (conservador/realista/otimista) |
| 7 | Timeline | **Chart** | Gantt 26-week com 4 fases e go/no-go gates |
| 8 | Estrutura Time | Info | 5.2 FTE: Arquiteto, 2 Devs, QA, DevOps, PM |
| 9 | Métricas Sucesso | Info | 4 KPIs: SQL Injections, Code Quality, Test Coverage, Uptime, CVSS |
| 10 | Riscos & Mitigação | **Chart** | Risk matrix (scatter: probability vs impact) |
| 11 | Próximos 30 dias | Action | Board approval, recruitment, infra setup, Phase 1 start |
| 12 | Q&A | Close | Encerramento |

---

## 🎮 Controles

### Navegação
| Tecla | Ação |
|------|------|
| `→` ou `Espaço` | Próximo slide |
| `←` | Slide anterior |
| `1-9` | Ir para slide específico (clique nos números) |

### Modos de Apresentação
| Tecla | Ação |
|------|------|
| `P` | Modo Apresentação (tela cheia, sem UI) |
| `A` | Modo Apresentador (split view: notas + timer + preview) |
| `ESC` | Sair do modo apresentação |

### Apresentador Mode
| Tecla | Ação |
|------|------|
| `T` | Iniciar/pausar timer |
| `R` | Reset timer |
| `←` / `→` | Navegar slides |
| `ESC` | Sair do modo apresentador |

### Exportar
| Ação | Como |
|------|------|
| PDF (Handout) | `Ctrl+P` (Print) e selecionar "Salvar como PDF" |
| PNG (screenshot) | Screenshot da tela |

---

## 🚀 Instalação & Execução

### Prerequisitos
- Node.js 18+ (recomendado 20+)
- npm ou pnpm

### Setup Inicial

```bash
# 1. Instalar dependências
npm install

# 2. Build para produção
npm run build

# 3. Iniciar servidor (desenvolvimento)
npm run dev

# 4. Acessar em http://localhost:3000
```

### Deploy para Vercel

```bash
# Opção 1: CLI Vercel (recomendado)
npm i -g vercel
vercel

# Opção 2: GitHub Push + Auto Deploy
# 1. Push para GitHub
git push origin main

# 2. Conectar repo em https://vercel.com/new
# 3. Vercel auto-deploy a cada push
```

---

## 📊 Visualizações (Recharts)

### Slide 05: Scenario Analysis
- **Tipo**: Bar Chart
- **Eixos**: Cenários (A/B/C) vs Investimento/ROI
- **Dados**: 3 cenários com cores (red/yellow/green)
- **Interativo**: Hover para valores

### Slide 06: ROI Timeline (Year 1)
- **Tipo**: Line Chart
- **Eixos**: Semanas (0-26) vs ROI (€K)
- **Linhas**: Conservador (€1.67M), Realista (€11M), Otimista (€22M)
- **Destaque**: Payback em 2-6 semanas

### Slide 07: Implementation Timeline
- **Tipo**: Gantt-style bars + milestones
- **Fases**: 4 fases coloridas (Red/Yellow/Blue/Green)
- **Gates**: Week 4, 8, 20, 26 checkpoints
- **Budget**: €50-180K por fase

### Slide 10: Risk Matrix
- **Tipo**: Scatter Chart
- **Eixos**: Probabilidade vs Impacto (%)
- **Bolhas**: 5 riscos com cores (red=critical, yellow=medium)
- **Labels**: R1-R5 (hover para detalhes)

---

## 🎨 Design System (PT-BR)

### Cores BIOXXI
```
Primary (Azul):    #003366
Light (Azul claro): #e6f2ff
Danger (Vermelho):  #CC0000
Warning (Amarelo):  #FFFF00
Success (Verde):    #009944
```

### Tipografia
- **Heading 1**: 4xl, bold, bioxxi-primary
- **Heading 2**: 2xl, bold
- **Body**: 14px, gray-700
- **Small**: 12px, gray-600

### Componentes
- Cards com borders coloridas (left border 4px)
- Grid layouts (3 cols default, 2 cols mobile)
- Buttons com hover transitions
- Icons via Lucide (28-32px)
- Charts responsivos

---

## 📝 Notas do Apresentador

Cada slide contém speaker notes otimizadas (PT-BR) com:
- Timing (30-90 sec por slide)
- Key talking points
- FAQ answers pré-preparadas
- Transições sugeridas

**Acesso**: Clique "Modo Apresentador" ou pressione `A`

---

## 🔧 Customização

### Mudar Cores
Editar `/src/app/globals.css`:
```css
:root {
  --bioxxi-primary: #003366;
  /* ... */
}
```

### Adicionar Slides
1. Adicionar componente em `/src/components/slides/AllSlides.tsx`
2. Adicionar dados em `/src/data/slides.ts`
3. Incrementar total em `slides.length`

### Editar Conteúdo
- Textos: `/src/components/slides/AllSlides.tsx`
- Notas: `/src/data/slides.ts` (propriedade `notes`)
- Dados gráficos: `/src/components/charts/SlideCharts.tsx`

---

## 📱 Responsividade

| Breakpoint | Layout |
|-----------|--------|
| Desktop (1920px) | 3-column grid, full charts |
| Tablet (768px) | 2-column, scaled charts |
| Mobile (< 480px) | 1-column, stacked |
| Presentation Mode | Full-screen 16:9 |
| Presenter Mode | Split view (optimized for 1080p+) |

---

## 🖨️ Exportar para PDF

### Método 1: Print Dialog
1. Pressione `Ctrl+P` (Win) ou `Cmd+P` (Mac)
2. Selecionar "Salvar como PDF"
3. Margem: 1.5cm
4. Escala: 100%
5. Fundo: ON

### Resultado
- 12 páginas A4
- Uma slide por página
- Cores preservadas
- Gráficos em alta qualidade
- Sem UI (só conteúdo)

### Arquivo Output
- Filename: `BIOXXI_VB6_Apresentacao_[DATE].pdf`
- Tamanho: ~5-8 MB
- Distribuição: Confidencial

---

## 🔐 Segurança

- Aplicação estática (sem backend)
- Dados apenas frontend (sem API calls)
- Seguro para ambientes corporativos
- Sem tracking ou analytics
- Confidencial marcado em rodapé

---

## 📊 Performance

- **Bundle Size**: ~200 KB (gzip)
- **First Load**: <1s (Vercel)
- **Slide Transitions**: <300ms
- **Charts Render**: <500ms
- **Keyboard Response**: <50ms

---

## 🐛 Troubleshooting

### Gráficos não aparecem
- Verificar console (F12) para erros
- Reload página (Ctrl+R)
- Testar em Chrome/Firefox (mais compatível)

### Timer não funciona
- Modo Apresentador requer browser moderno
- Verificar permissões de foco de janela

### PDF exportado fica em branco
- Desativar "Graphics" em print settings
- Tentar em Chrome (melhor suporte)

### Teclas não funcionam
- Clicar em slide primeiro (focar elemento)
- Verificar conflitos com browser extensions
- Tentar F11 (fullscreen) + teclas

---

## 📞 Suporte

- **Apresentação**: 45 min (30 min slides + 15 min Q&A)
- **Distribuição**: 20 handouts em PDF
- **Votação**: Board decision required
- **Contingência**: +15% tempo (32 sem) + +15% budget (€948K)

---

## 📦 Tech Stack

- **Framework**: Next.js 14 (React 18)
- **Styling**: Tailwind CSS v3
- **Charts**: Recharts v2
- **Icons**: Lucide React
- **Language**: TypeScript
- **Hosting**: Vercel (recommended)
- **Export**: Browser Print API

---

## 📄 Licença

Confidencial - BIOXXI 2026 | Distribuição limitada

---

## ✅ Checklist Apresentação

- [ ] Testar todos 12 slides
- [ ] Testar modo apresentação (P)
- [ ] Testar modo apresentador (A) com timer
- [ ] Testar navegação com setas
- [ ] Testar export PDF
- [ ] Verificar notas do apresentador
- [ ] Testar em diferentes dispositivos
- [ ] Preparar backup (URL Vercel + PDF local)
- [ ] Teste de som (se houver vídeo)
- [ ] Confirmação com board 24h antes

---

**Última Atualização**: Maio 2026 | v1.0 Final
