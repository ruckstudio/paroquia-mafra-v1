
# Auditoria Completa de Internacionalização (i18n) e Plano de Implementação

## 1. Executive Summary

### Estado Atual: 0% Cobertura i18n

O projeto **Paróquia de Santo André de Mafra** não possui nenhuma infraestrutura de internacionalização implementada. Atualmente:

- **Nenhuma biblioteca i18n instalada** (react-i18next, next-intl, react-intl, etc.)
- **Nenhuma pasta de traduções** (/locales, /translations, /i18n)
- **100% das strings hardcoded** em Português (PT-PT) diretamente nos componentes
- **Routing sem suporte a idiomas** (sem prefixos /en/, /pt/, etc.)
- **Base de dados monolíngue** (campos simples, não JSON multilíngue)

### Gaps Críticos Identificados

1. Ausência total de biblioteca i18n
2. ~2.500+ strings hardcoded em ~50 componentes
3. Formatação regional parcialmente implementada (date-fns com locale pt)
4. Mensagens de erro do Supabase não traduzidas
5. Sem seletor de idioma ou detecção automática

### Esforço Total Estimado

| Cenário | Horas | Idiomas | Custo Tradução |
|---------|-------|---------|----------------|
| Lançamento PT-PT + EN | 45-55h | 2 | ~$200-300 |
| Expansão Regional | 70-85h | 4 | ~$600-800 |
| Produto Global | 120-150h | 8+ | ~$2.000+ |

### Recomendação

**Cenário 1: Lançamento Rápido** - Implementar i18n com PT-PT (idioma primário) + EN (idioma secundário para turistas/visitantes). Fases 0-3 em 4-6 sprints.

---

## 2. Diagnóstico Técnico Atual

### 2.1 Framework e Bibliotecas

| Item | Estado |
|------|--------|
| Biblioteca i18n | Nenhuma instalada |
| Dependências relacionadas | `date-fns` com locale `pt` (já usa `pt` from `date-fns/locale`) |
| Sistema de routing | React Router DOM 6.30.1 - sem suporte a idiomas |
| Formatadores | `toLocaleDateString("pt-PT")`, `format(date, "PPP", { locale: pt })` |

### 2.2 Estrutura de Arquivos

**Inexistente:**
- Sem pasta `/locales`
- Sem pasta `/translations`
- Sem pasta `/i18n`
- Sem arquivos JSON/PO/YAML de tradução
- Sem namespaces definidos

### 2.3 Análise de Hardcoded Strings

#### Exemplos Encontrados no Código:

```tsx
// src/pages/Index.tsx - Linha 132
<h1 className="font-serif text-4xl">
  Paróquia de Santo André
</h1>

// src/components/layout/Header.tsx - Linha 86
<span className="font-serif font-bold text-lg">
  Paróquia de Mafra
</span>

// src/pages/admin/Login.tsx - Linha 106
<CardTitle className="font-serif text-xl">Entrar</CardTitle>
<CardDescription>
  Introduza as suas credenciais para aceder
</CardDescription>

// src/pages/NotFound.tsx - Linha 15 (EM INGLÊS!)
<p className="mb-4 text-xl text-muted-foreground">
  Oops! Page not found
</p>
```

#### Contagem de Strings por Área:

| Área | Strings Estimadas | Prioridade |
|------|-------------------|------------|
| Navegação (Header/Footer) | ~80 | P0 |
| Página Inicial (Index.tsx) | ~120 | P0 |
| Autenticação (Login) | ~35 | P0 |
| Dashboard Admin | ~60 | P1 |
| Formulários Sacramentos | ~180 | P1 |
| Gestão Avisos/Homilias | ~150 | P1 |
| Páginas Paróquia (Historia, etc.) | ~400+ | P2 |
| Componentes UI (placeholders, labels) | ~200 | P1 |
| Mensagens Toast/Erro | ~80 | P0 |

**TOTAL ESTIMADO: ~1.300-1.500 chaves únicas**

### 2.4 Formatação Regional (l10n) - Estado Atual

| Elemento | Implementação | Observações |
|----------|---------------|-------------|
| Datas | Parcial | `date-fns` com `locale: pt` em formulários |
| Horários | Parcial | `formatTime()` genérico em `usePublicData.ts` |
| Números | Não | Sem formatação específica |
| Moedas | N/A | Não aplicável |
| Telefones | Não | Sem máscara por país |
| Endereços | Não | Formato PT fixo |

### 2.5 Backend/API

| Item | Estado |
|------|--------|
| APIs multilíngues | Não |
| Accept-Language | Não implementado |
| Banco de dados | Monolíngue (campos simples: `titulo`, `conteudo`) |
| Emails/notificações | Não existem ainda |

### 2.6 Assets e UX

| Elemento | Estado |
|----------|--------|
| Imagens com texto | Não (apenas Unsplash genéricas) |
| Ícones | Culturalmente neutros (Lucide React) |
| Suporte RTL | Não preparado |
| Fontes | Inter, Cormorant, Playfair (suportam acentuação latina) |
| Expansão de texto | Layouts flexíveis (Tailwind) - provável OK |

---

## 3. Gap Analysis

### 3.1 Categorização de Lacunas

#### CRÍTICO (Bloqueadores)

1. **Ausência total de biblioteca i18n** - Impede qualquer tradução
2. **100% strings hardcoded** - Requer refatoração completa
3. **NotFound.tsx em inglês** - Inconsistência de idioma

#### ESSENCIAL (Funcionalidade Incompleta)

1. **Sem detecção automática de idioma** - UX degradada para visitantes
2. **Mensagens de erro não traduzidas** - Supabase retorna em inglês
3. **Formatação regional inconsistente** - Algumas datas formatadas, outras não

#### IMPORTANTE (Qualidade e Usabilidade)

1. **Sem seletor de idioma** - Usuário não pode escolher
2. **SEO não otimizado** - Sem hreflang, meta tags dinâmicas
3. **Placeholder em inglês** - Alguns componentes UI (pagination)

#### DESEJÁVEL (Polimento)

1. **Tradução de conteúdo dinâmico** - Avisos, eventos do BD
2. **Interface de gestão de traduções** - Admin UI para tradutores
3. **Preload de idiomas prováveis** - Performance

### 3.2 Matriz de Cobertura por Área

```text
Área                    | Cobertura i18n | Prioridade | Esforço
------------------------|----------------|------------|--------
Autenticação (Login)    | 0%             | P0         | 3h
Navegação (Header/Footer)| 0%            | P0         | 4h
Página Inicial          | 0%             | P0         | 6h
Mensagens Sistema/Toast | 0%             | P0         | 4h
Dashboard Admin         | 0%             | P1         | 5h
Formulários Públicos    | 0%             | P1         | 8h
Gestão Admin (CRUD)     | 0%             | P1         | 10h
Páginas Informativas    | 0%             | P2         | 12h
Componentes UI Base     | 0%             | P1         | 6h
```

---

## 4. Estratégia de Idiomas

### 4.1 Recomendação de Idiomas Prioritários

#### Tier 1 - Lançamento MVP

| Idioma | Justificação |
|--------|--------------|
| **PT-PT** | Idioma primário - comunidade local portuguesa |
| **EN** | Turistas (Mafra é Património UNESCO), comunidade expatriada |

#### Tier 2 - Expansão (6-12 meses)

| Idioma | Justificação |
|--------|--------------|
| ES | Proximidade geográfica (Espanha), comunidade hispanófona |
| FR | Turismo francês significativo em Portugal |

#### Tier 3 - Cobertura Global (>12 meses)

| Idiomas | Notas |
|---------|-------|
| IT, DE, PL | Comunidades católicas europeias |
| ZH-CN | Turismo chinês crescente |

### 4.2 Variantes Regionais

Para este projeto, granularidade básica é suficiente:
- **PT-PT** (não PT-BR) - Diferenças significativas no vocabulário religioso
- **EN** (neutro) - Sem necessidade de EN-US vs EN-GB

---

## 5. Arquitetura Técnica Recomendada

### 5.1 Stack de i18n

**Recomendação: `react-i18next`**

| Critério | react-i18next | Justificação |
|----------|---------------|--------------|
| Popularidade | 10M+ downloads/semana | Comunidade ativa |
| React 18 | Suporte completo | Hooks nativos |
| TypeScript | Tipos fortes | Autocompletion de chaves |
| Lazy loading | Nativo | Bundles por idioma |
| Pluralização | ICU MessageFormat | Suporte avançado |

**Sistema de Routing:**
- **Recomendado:** Prefixo de idioma na URL (`/en/`, `/pt/`)
- **Motivo:** Melhor SEO, URLs compartilháveis, cache por idioma

**Gerenciamento de Traduções:**
- **Fase inicial:** Arquivos JSON locais
- **Fase madura:** Considerar Crowdin/Lokalise para colaboração

### 5.2 Estrutura de Arquivos Recomendada

```text
src/
├── i18n/
│   ├── index.ts              # Configuração i18next
│   ├── LanguageContext.tsx   # Contexto de idioma
│   └── LanguageSwitcher.tsx  # Componente seletor
├── locales/
│   ├── pt-PT/
│   │   ├── common.json       # Navegação, botões, labels
│   │   ├── auth.json         # Login, registro
│   │   ├── home.json         # Página inicial
│   │   ├── sacraments.json   # Formulários sacramentos
│   │   ├── admin.json        # Dashboard admin
│   │   └── validation.json   # Mensagens de erro Zod
│   └── en/
│       ├── common.json
│       ├── auth.json
│       └── ...
```

### 5.3 Padrões de Código

#### Antes (Atual):
```tsx
<Button>Horários de Missas</Button>
<CardTitle>Avisos Paroquiais</CardTitle>
```

#### Depois (Com i18n):
```tsx
const { t } = useTranslation();
<Button>{t('common.massSchedules')}</Button>
<CardTitle>{t('home.parishNotices')}</CardTitle>
```

#### Convenções de Chaves:
```json
{
  "common": {
    "buttons": {
      "submit": "Enviar",
      "cancel": "Cancelar",
      "save": "Guardar"
    },
    "navigation": {
      "home": "Início",
      "parish": "A Paróquia"
    }
  },
  "home": {
    "hero": {
      "title": "Paróquia de Santo André",
      "subtitle": "Mafra"
    }
  }
}
```

### 5.4 Detecção e Persistência de Idioma

```typescript
// Pseudocódigo da estratégia recomendada
const detectLanguage = () => {
  return (
    localStorage.getItem('preferred-language') ||
    navigator.language.split('-')[0] ||
    'pt'
  );
};

// Persistência: localStorage para visitantes, 
// DB (profiles.preferred_language) para usuários autenticados
```

---

## 6. Plano de Implementação por Fases

### FASE 0: Setup e Fundação (4-6 horas)

**Objetivo:** Estabelecer infraestrutura técnica de i18n

**Tarefas:**
1. Instalar dependências:
   ```bash
   npm install i18next react-i18next i18next-browser-languagedetector i18next-http-backend
   ```
2. Criar `src/i18n/index.ts` com configuração base
3. Criar estrutura de pastas `/locales/pt-PT/` e `/locales/en/`
4. Criar `common.json` vazio para cada idioma
5. Envolver App.tsx com `I18nextProvider`
6. Criar `LanguageSwitcher.tsx` básico
7. Configurar tipos TypeScript para autocompletion

**Entregáveis:**
- Configuração funcional de i18n
- 1 componente de exemplo traduzido
- Seletor de idioma funcional (pode estar escondido)

### FASE 1: Core Crítico (8-10 horas)

**Objetivo:** Tornar fluxos essenciais traduzíveis

**Escopo:**
- Login (`/admin/login`)
- Header e Footer
- Página 404 (NotFound.tsx)
- Mensagens Toast/erro globais

**Tarefas:**
1. Extrair strings de `Header.tsx` → `common.json`
2. Extrair strings de `Footer.tsx` → `common.json`
3. Extrair strings de `Login.tsx` → `auth.json`
4. Traduzir erros Supabase em `AuthContext.tsx`
5. Criar `validation.json` para mensagens Zod
6. Traduzir `NotFound.tsx` (atualmente em inglês!)

**Arquivos afetados:**
- `src/components/layout/Header.tsx`
- `src/components/layout/Footer.tsx`
- `src/pages/admin/Login.tsx`
- `src/pages/NotFound.tsx`
- `src/contexts/AuthContext.tsx`

### FASE 2: Expansão Frontend (12-15 horas)

**Objetivo:** Cobrir 80% da interface pública

**Escopo:**
- Página Inicial (`Index.tsx`)
- Horários (`/liturgia/horarios`)
- Páginas Paróquia (Historia, Templos, Paroco, Galeria)
- Formulários Sacramentos (Batismo, Casamento)

**Tarefas:**
1. Extrair ~120 strings de `Index.tsx` → `home.json`
2. Extrair strings de páginas `/paroquia/*` → `parish.json`
3. Extrair strings de `/liturgia/horarios` → `liturgy.json`
4. Extrair ~180 strings de formulários → `sacraments.json`
5. Traduzir labels de formulários e validações Zod
6. Implementar formatação de datas com i18n

**Namespaces criados:**
- `home.json`
- `parish.json`
- `liturgy.json`
- `sacraments.json`

### FASE 3: Admin e Polimento (8-10 horas)

**Objetivo:** Completar interface admin e refinamentos

**Escopo:**
- Dashboard Admin
- Listagens (Avisos, Homilias, Pedidos)
- Formulários Admin
- Sidebar e navegação admin

**Tarefas:**
1. Extrair strings de Dashboard → `admin.json`
2. Traduzir labels de tabelas e filtros
3. Implementar seletor de idioma no Footer
4. Adicionar detecção automática de idioma
5. Persistir preferência em localStorage
6. Adicionar meta tags dinâmicas (title, description)

### FASE 4: Traduções EN (6-8 horas)

**Objetivo:** Traduzir todo conteúdo para inglês

**Processo:**
1. Duplicar todos os JSON de `/locales/pt-PT/` para `/locales/en/`
2. Traduzir chave por chave
3. Revisar contexto religioso (vocabulário específico)
4. Testar todos os fluxos em EN
5. Validar formatação de datas/números

**Recomendação:** Usar tradução profissional para revisão final (Missa, Sacramento, etc.)

### FASE 5: SEO e Performance (4-6 horas)

**Objetivo:** Otimização para motores de busca e velocidade

**Tarefas:**
1. Implementar hreflang tags no `<head>`
2. Criar sitemap por idioma
3. Configurar lazy loading de traduções
4. Adicionar prefetch para idioma alternativo
5. Atualizar `index.html` com meta tags dinâmicas
6. Configurar canonical URLs

---

## 7. Estimativas e Recursos

### 7.1 Breakdown de Esforço

```text
Fase                    | Horas | Complexidade | Prioridade
------------------------|-------|--------------|------------
Fase 0: Setup           | 5h    | Média        | P0
Fase 1: Core            | 9h    | Alta         | P0
Fase 2: Expansão        | 14h   | Média        | P0
Fase 3: Admin           | 9h    | Média        | P1
Fase 4: Traduções EN    | 7h    | Baixa        | P1
Fase 5: SEO/Perf        | 5h    | Média        | P1
------------------------|-------|--------------|------------
TOTAL                   | 49h   |              |
```

### 7.2 Recursos Necessários

**Desenvolvimento:**
- 45-55 horas de frontend
- 2-4 horas de QA/testing

**Tradução (para EN):**
- ~1.300 chaves × ~8 palavras/chave = ~10.000 palavras
- Custo estimado: $150-300 (tradução profissional)
- Alternativa: IA + revisão humana = $50-100

### 7.3 Timeline Recomendado

```text
Sprint 1 (Semana 1-2): Fases 0 + 1 (fundação + core)
Sprint 2 (Semana 3-4): Fase 2 (expansão frontend)
Sprint 3 (Semana 5):   Fase 3 (admin)
Sprint 4 (Semana 6):   Fases 4 + 5 (traduções + SEO)
```

---

## 8. Quick Wins (Top 5 Ações Imediatas)

1. **Traduzir NotFound.tsx** - Está em inglês, inconsistente (30 min)
2. **Instalar react-i18next** - Fundação para tudo (1h)
3. **Traduzir mensagens de erro Auth** - Alto impacto UX (1h)
4. **Extrair strings do Header** - Navegação é crítica (2h)
5. **Criar seletor de idioma básico** - Visibilidade da feature (2h)

---

## 9. Riscos e Mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|-------|---------------|---------|-----------|
| Refatoração introduz bugs | Média | Alto | Testes manuais, deploy gradual |
| Traduções religiosas incorretas | Média | Médio | Revisão por pároco/catequista |
| Performance degradada | Baixa | Médio | Lazy loading, code splitting |
| Custo de tradução alto | Baixa | Baixo | Usar IA + revisão humana |

---

## 10. Arquivos de Exemplo

### Configuração i18n (`src/i18n/index.ts`):
```typescript
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      'pt-PT': { /* ... */ },
      en: { /* ... */ }
    },
    fallbackLng: 'pt-PT',
    defaultNS: 'common',
    interpolation: { escapeValue: false }
  });

export default i18n;
```

### Exemplo de namespace (`locales/pt-PT/common.json`):
```json
{
  "navigation": {
    "parish": "A Paróquia",
    "liturgy": "Vida Litúrgica",
    "sacraments": "Sacramentos",
    "catechesis": "Catequese",
    "community": "Comunidade",
    "contact": "Contacto"
  },
  "buttons": {
    "submit": "Enviar",
    "cancel": "Cancelar",
    "save": "Guardar",
    "back": "Voltar",
    "viewMore": "Ver mais"
  },
  "footer": {
    "copyright": "© {{year}} Paróquia de Santo André de Mafra",
    "diocese": "Diocese de Lisboa"
  }
}
```
