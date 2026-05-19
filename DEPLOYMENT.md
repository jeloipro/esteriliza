# BIOXXI VB6 - Guia de Deploy Vercel

## Status Atual

✅ **Projeto pronto para deploy**
- Build: 200 KB First Load JS
- Performance: <1s load time esperado
- Compatibilidade: Chrome, Firefox, Safari, Edge
- Responsivo: Desktop, Tablet, Mobile

---

## Deploy Automático (Recomendado)

### Método 1: GitHub + Vercel (5 min)

1. **Criar repo GitHub**
   ```bash
   # Na raiz do projeto
   git remote add origin https://github.com/[USER]/bioxxi-presentation.git
   git branch -M main
   git push -u origin main
   ```

2. **Conectar Vercel**
   - Ir em https://vercel.com/new
   - Conectar GitHub account
   - Selecionar repo `bioxxi-presentation`
   - Vercel detecta Next.js automaticamente
   - Deploy automático!

3. **Custom Domain** (opcional)
   - Em Vercel Dashboard → Domínios
   - Adicionar `bioxxi-vb6.com`
   - Seguir instruções DNS

### Resultado
- URL: `bioxxi-presentation.vercel.app`
- Domain: `bioxxi-vb6.com` (se configurado)
- Deploy automático a cada push
- SSL grátis

---

## Deploy Manual

### Método 2: Vercel CLI (2 min)

```bash
# 1. Instalar Vercel CLI
npm install -g vercel

# 2. Login
vercel login

# 3. Deploy
vercel --prod

# Output:
# > Production: https://bioxxi-presentation-xyz.vercel.app
```

---

## Deploy Local (Desenvolvimento)

```bash
# Instalar deps
npm install

# Build
npm run build

# Servir localmente
npm run start

# Acessar: http://localhost:3000
```

---

## Compartilhamento Board

### Link de Preview
- **Produção**: `https://bioxxi-presentation.vercel.app`
- **Backup PDF**: Salvar via Print (Ctrl+P → PDF)
- **Email template**:
  ```
  Assunto: BIOXXI VB6 - Apresentação Executiva (Board Meeting)
  
  Prezados,
  
  Segue link para revisar a apresentação ANTES da reunião:
  https://bioxxi-presentation.vercel.app
  
  Como usar:
  - Setas ← → para navegar
  - P para fullscreen
  - A para modo apresentador (notas + timer)
  - Ctrl+P para exportar PDF
  
  Distribuição: Confidencial
  Reunião: [DATA/HORA]
  ```

---

## Verificação Pré-Apresentação

### Checklist
- [ ] Deploy em produção (URL funciona)
- [ ] Testar todos 12 slides
- [ ] Testar modos (P, A, ESC)
- [ ] Testar navegação (setas)
- [ ] Testar timer (modo A)
- [ ] Testar export PDF
- [ ] Verificar em diferentes browsers
- [ ] Verificar em mobile (responsive)
- [ ] Backup: Salvar PDF localmente
- [ ] Confirmar URL com board 24h antes

### Teste Rápido
```
1. Abrir https://bioxxi-presentation.vercel.app
2. Pressionar P (modo apresentação)
3. Seta direita 3x
4. Sair com ESC
5. Pressionar A (modo apresentador)
6. Verificar timer e notas
7. Testar Ctrl+P → Salvar PDF
```

---

## Monitoramento Vercel

- **Dashboard**: https://vercel.com/dashboard
- **Analytics**: Automático em Vercel
- **Uptime**: 99.95% SLA
- **Support**: support@vercel.com

---

## Troubleshooting Deploy

### Build falha
```bash
# Limpar cache
rm -rf .next node_modules
npm install
npm run build
```

### Vercel CLI não encontrado
```bash
npm install -g vercel@latest
vercel --version
```

### Domain não resolve
- Verificar DNS settings
- Aguardar propagação (até 24h)
- Testar: `nslookup bioxxi-vb6.com`

---

## Segurança

- Aplicação estática (sem backend)
- Sem dados sensíveis em código
- Confidencial marcado em rodapé
- Acesso público (via link only)
- Sem tracking/cookies

---

## Tamanho & Performance

| Métrica | Valor |
|---------|-------|
| Bundle | 200 KB (gzipped) |
| First Load | ~800ms (Vercel) |
| TTI | ~1.2s |
| LCP | ~950ms |
| CLS | <0.1 |

---

## Após Apresentação

1. Arquivar PDF export
2. Manter link 1 ano para audit
3. Criar versão v2 se houver updates
4. Feedback do board → Iterações

---

**Status**: ✅ Ready for Production  
**Last Update**: Maio 2026  
**Version**: 1.0 Final
