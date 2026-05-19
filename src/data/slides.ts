import { ReactNode } from 'react'

// Componentes dos slides (todos consolidados em AllSlides.tsx)
import {
  Slide01,
  Slide02,
  Slide03,
  Slide04,
  Slide05,
  Slide06,
  Slide07,
  Slide08,
  Slide09,
  Slide10,
  Slide11,
  Slide12
} from '@/components/slides/AllSlides'

export interface SlideData {
  component: () => ReactNode
  notes: string
}

export const slides: SlideData[] = [
  {
    component: Slide01,
    notes: 'Bom dia/tarde. Meu nome é [NOME], e hoje vou apresentar uma análise crítica do sistema BIOXXI VB6. Nos últimos 4 semanas, nossa equipe técnica realizou uma auditoria abrangente. Os achados são significativos. O objetivo desta apresentação é comunicar os riscos, mostrar opções de decisão, apresentar uma recomendação clara com retorno financeiro, e definir próximos passos se o conselho aprovar.'
  },
  {
    component: Slide02,
    notes: 'O BIOXXI VB6 é um sistema que construímos em 1995 e que tem servido a empresa fielmente por mais de uma década. É crítico para nossas operações. Mas há um detalhe importante: Visual Basic 6 deixou de receber suporte oficial em 2008. Isto significa zero patches de segurança por 18 anos. O sistema ainda funciona, mas a fundação técnica está envelhecendo. O que precisamos discutir é como gerenciamos este sistema de forma responsável daqui para frente.'
  },
  {
    component: Slide03,
    notes: 'Durante nossa auditoria, identificamos três categorias principais de problemas. Primeiro, Segurança - isto é crítico. Temos mais de 1.400 pontos onde um atacante poderia injetar SQL. Senhas estão literalmente escritas no código. Contas administrativas do banco de dados estão expostas. Segundo, Arquitetura - o sistema é muito frágil em termos de design. Tem código duplicado em todo lado. Violações de princípios básicos. Terceiro, Operacional - o sistema não escala. Não temos visibilidade. E encontrar alguém que possa manter VB6 é cada vez mais difícil.'
  },
  {
    component: Slide04,
    notes: 'Se não fizermos nada, qual é o risco real? Uma violação de dados é não uma questão de "se", mas de "quando". Temos 1.400 pontos de ataque diferentes. Se 4 milhões de registros médicos são expostos, o custo é catastrófico. O custo maior é GDPR - na Europa, multa pode ser até 4% do seu faturamento anual. Para uma empresa de equipamentos médicos, isto pode ser €1-€20 milhões. Total de exposição: €2.5 a €21.5 bilhões... quero dizer, milhões. Isto é real. Isto é mensurável. Isto é por que não podemos ignorar isto.'
  },
  {
    component: Slide05,
    notes: 'Existem 3 opções claras. Cenário A é inaceitável. Cenário B é temporário - não resolve a raiz. Cenário C é investimento inteligente. O custo é apenas 35% maior que B, mas benefícios são 5-10x maiores. Isto é o que recomendo.'
  },
  {
    component: Slide06,
    notes: 'Vamos falar de dinheiro. Investimento total €825K. Retorno depende de nossas suposições sobre risco. No mínimo, estamos economizando dinheiro DURANTE o projeto. Qualquer que seja seu nível de conservadorismo, a matemática funciona. Este é o argumento financeiro mais forte.'
  },
  {
    component: Slide07,
    notes: 'Timeline total é 26 semanas - 6 meses. Isto é agressivo mas realista. A chave é a estrutura de fases. Fase 1 é urgência de segurança. Fase 2 é prototipagem. Fase 3 é onde escala. Fase 4 é limpeza. Cada fase tem um go/no-go checkpoint. Se algo der errado, sabemos cedo. Não continuamos com esperança.'
  },
  {
    component: Slide08,
    notes: 'Time é 5.2 FTE por 26 semanas. Requerimentos de expertise estão claros - precisamos de 1 arquiteto experiente. Documentação será transferência de conhecimento ao longo do projeto. Pós-projeto, team reduz para 2 desenvolvedores maintainers.'
  },
  {
    component: Slide09,
    notes: 'Sucesso não é "bem, parecia OK". Sucesso é mensurável. Temos 4 marcos maiores, cada um com Go/No-Go gate. Se não atingirmos critério, investigamos antes de prosseguir. E as métricas são trackadas em tempo real. Não esperamos pela conclusão para saber se estamos on-track.'
  },
  {
    component: Slide10,
    notes: 'Identificamos os top 5 riscos. Maior é expertise - mercado de .NET é apertado. Segundo maior é acoplamento. VB6 pode ser surpreendentemente entrelado. Mas Fase 2 valida isto em semana 8. Todos estes riscos tem mitigação. Não é "torcer". É proativa. E mesmo se múltiplos riscos ocorrem, temos buffer de 15%.'
  },
  {
    component: Slide11,
    notes: 'Se vocês aprovarem hoje, semana que vem começamos. Primeira ação: board decision formal. Preciso de autorização para €825K e timeline de 26 semanas. Segundo: recrutamento. Precisamos de expertise. Isto é URGENTE. Começamos segunda-feira. Quarta semana (26 de Abril) é quando Fase 1 inicia.'
  },
  {
    component: Slide12,
    notes: 'Fico aberto a qualquer pergunta. Este é momento para vocês fazerem challenging. Melhor fazer agora do que descobrir após aprovação. Tenho preparado respostas para as objeções mais comuns.'
  }
]
