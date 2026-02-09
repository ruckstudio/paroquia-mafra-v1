

# Auditoria Tecnica e Estrategica Completa
## Paroquia de Santo Andre - Mafra

---

## Sumario Executivo

Este projeto e um portal web para a Paroquia de Santo Andre de Mafra, Portugal -- uma paroquia historica associada a Basilica de Mafra (Patrimonio Mundial da UNESCO). A aplicacao serve como plataforma digital para a comunidade paroquial, combinando informacao institucional, gestao de sacramentos, liturgia e comunicacao.

**Stack**: React 18 + TypeScript + Vite + Tailwind CSS + Supabase (backend-as-a-service). A arquitetura e SPA com painel administrativo protegido por autenticacao e RBAC (Role-Based Access Control).

**Estado atual**: MVP funcional com ~60% das features planeadas implementadas. O site publico tem homepage, paginas informativas e formularios de pedidos de sacramentos. O painel admin gere homilias, avisos, pedidos e tem dashboard com metricas. Varias paginas listadas na navegacao ainda nao existem (devolvem 404).

**Pontos fortes**: Design system coerente ("Heritage Modern"), internacionalizacao (PT/EN), sistema liturgico sofisticado, RBAC bem implementado, RLS ativo em todas as tabelas.

**Riscos principais**: Varias rotas no menu levam a paginas inexistentes (UX quebrada), formularios publicos inserem sem autenticacao (pedidos_sacramentos sem policy de INSERT para anonimos -- possivelmente bloqueado), ausencia de testes automatizados significativos, e sem edge functions ou notificacoes.

---

## 1. Analise Arquitetural

### Backend (Supabase)

**Base de dados**: PostgreSQL via Supabase com 7 tabelas:

| Tabela | Descricao | RLS |
|---|---|---|
| profiles | Perfis de utilizadores (nome, avatar, idioma) | SELECT/UPDATE proprio |
| user_roles | Papeis RBAC (enum: super_admin, admin, editor, viewer) | ALL para admins |
| homilias | Homilias com audio, transcrição, tags | ALL admins + SELECT publicadas |
| avisos | Avisos paroquiais com tipo e expiracao | ALL admins + SELECT ativos |
| pedidos_sacramentos | Pedidos de batismo/casamento (dados JSON) | ALL apenas admins |
| horarios_missas | Horarios de missas por dia/local | ALL admins + SELECT ativos |
| eventos | Eventos com categorias e inscricoes | ALL admins + SELECT publicados |

**Funcoes DB**:
- `has_role(uuid, app_role)` -- SECURITY DEFINER para verificacao de roles sem recursao RLS
- `handle_new_user()` -- Trigger para criar perfil automaticamente no signup

**Storage**: Bucket `homilias` (publico) para ficheiros de audio.

**Autenticacao**: Supabase Auth com email/password. Sem OAuth configurado.

**Problema identificado**: A tabela `pedidos_sacramentos` so tem policy para admins (ALL). Nao ha policy de INSERT para anonimos/publico, o que significa que os formularios publicos de batismo/casamento provavelmente falham silenciosamente ou com erro de permissao.

**Edge Functions**: Nenhuma implementada.

**Linter**: 1 warning -- funcao `handle_new_user()` sem `search_path` definido (risco de seguranca menor).

### Frontend

**Estrutura de componentes**:

```text
src/
  components/
    layout/       -- Header, Footer, Layout (wrapper publico)
    admin/        -- AdminLayout, AdminSidebar, AdminHeader, ProtectedRoute
    home/         -- HomeSkeletons (loading states)
    ui/           -- ~40 componentes Radix/shadcn-ui
    LiturgicalBadge, LiturgicalColorDemo, PageHero, SimplePageHero, Breadcrumbs, NavLink
  pages/
    Index.tsx     -- Homepage com 5 secoes dinamicas
    NotFound.tsx
    paroquia/     -- Historia, Templos, Paroco, Galeria
    liturgia/     -- Horarios
    sacramentos/  -- PedidoBatismo, PedidoCasamento
    admin/        -- Login, Dashboard, homilias/*, avisos/*, pedidos/*
  hooks/          -- useHomilias, useAvisos, usePedidos, usePublicData, useLiturgicalColor, useUserRole, useRequireAuth
  contexts/       -- AuthContext (user, session, profile, roles, language)
  lib/liturgical/ -- Sistema de cores liturgicas (calculo puro, Pascoa, festas, etc.)
  i18n/           -- i18next com PT-PT e EN
  locales/        -- 8 namespaces x 2 idiomas = 16 ficheiros JSON
```

**Rotas definidas vs implementadas**:

| Rota | Estado |
|---|---|
| `/` | Implementada |
| `/paroquia/historia` | Implementada |
| `/paroquia/templos` | Implementada |
| `/paroquia/paroco` | Implementada |
| `/paroquia/galeria` | Implementada |
| `/liturgia/horarios` | Implementada |
| `/sacramentos/batismo` | Implementada |
| `/sacramentos/casamento` | Implementada |
| `/admin/login` | Implementada |
| `/admin` (dashboard) | Implementada |
| `/admin/homilias/*` | Implementada (CRUD) |
| `/admin/avisos/*` | Implementada (CRUD) |
| `/admin/pedidos/*` | Implementada (lista + detalhe) |
| `/admin/eventos` | Placeholder |
| `/admin/horarios` | Placeholder |
| `/admin/configuracoes` | Placeholder |
| `/admin/perfil` | Placeholder |
| `/paroquia/irmandade` | No menu mas sem rota -- 404 |
| `/liturgia/diaria` | No menu mas sem rota -- 404 |
| `/liturgia/procissoes` | No menu mas sem rota -- 404 |
| `/homilias` | No menu mas sem rota -- 404 |
| `/sacramentos/outros` | No menu mas sem rota -- 404 |
| `/catequese` | No menu mas sem rota -- 404 |
| `/comunidade/eventos` | No menu mas sem rota -- 404 |
| `/comunidade/grupos` | No menu mas sem rota -- 404 |
| `/comunidade/centro-social` | No menu mas sem rota -- 404 |
| `/comunidade/galeria` | No menu mas sem rota -- 404 |
| `/contacto` | No hero CTA mas sem rota -- 404 |
| `/avisos` | Link na homepage mas sem rota -- 404 |
| `/privacidade` | No footer mas sem rota -- 404 |

**Estado**: React Context (AuthContext) + TanStack Query para server state. Sem Redux/Zustand.

**Estilizacao**: Tailwind CSS com design system customizado ("Heritage Modern") usando CSS custom properties. Tipografia Playfair Display (serif) + Source Sans 3 (sans). Cores liturgicas dinamicas via CSS variables.

**Formularios**: react-hook-form + zod para validacao. Bem implementados nos pedidos de sacramentos.

**Performance**: Code-splitting via React.lazy() para todas as paginas excepto Index e NotFound. Framer Motion para animacoes.

---

## 2. Descricao do Produto

### Proposito e Identidade

**O que e**: Portal digital da Paroquia de Santo Andre de Mafra, servindo como ponto central de comunicacao entre a paroquia e a sua comunidade de fieis.

**Problema que resolve**: Paroquias portuguesas tipicamente dependem de folhetos impressos, redes sociais dispersas e comunicacao oral. Este portal centraliza informacao (horarios, avisos, eventos), digitaliza processos burocraticos (pedidos de sacramentos) e preserva conteudo (homilias com audio).

**Publico-alvo**: Paroquianos de Mafra (estimativa 5.000-15.000 pessoas na area), turistas que visitam a Basilica, e a equipa administrativa da paroquia.

**Proposta de valor unica**: Combina identidade cultural/patrimonial (Basilica UNESCO) com funcionalidade pratica. O sistema de cores liturgicas integrado no design e unico e educativo.

### Casos de Uso Principais

1. **Paroquiano consulta horarios de missas** -- Homepage ou pagina dedicada
2. **Familia pede batismo** -- Formulario completo com validacao
3. **Noivos pedem casamento** -- Formulario com dados dos noivos
4. **Padre publica homilia** -- Admin: upload audio + metadados
5. **Secretaria gere avisos** -- Admin: CRUD com tipos e expiracao
6. **Secretaria acompanha pedidos** -- Admin: lista, filtros, estados

---

## 3. Inventario de Features

### Features Core Implementadas

| Feature | Completude | Qualidade |
|---|---|---|
| Homepage com secoes dinamicas (horarios, avisos, eventos, homilia) | 90% | Producao |
| Sistema de cores liturgicas (calculo completo do ano liturgico) | 100% | Producao |
| Pedido de batismo online | 95% | Producao (RLS issue) |
| Pedido de casamento online | 95% | Producao (RLS issue) |
| Admin: gestao de homilias (CRUD + audio upload) | 100% | Producao |
| Admin: gestao de avisos (CRUD + toggle ativo) | 100% | Producao |
| Admin: gestao de pedidos (lista + detalhe + estados) | 90% | Producao |
| Admin: dashboard com metricas | 85% | Beta |
| Autenticacao com RBAC (4 roles) | 100% | Producao |
| Internacionalizacao PT/EN | 90% | Producao |
| Paginas informativas (Historia, Templos, Paroco, Galeria) | 80% | Beta |

### Features de Suporte

| Feature | Estado |
|---|---|
| Design system Heritage Modern | Implementado |
| Loading skeletons | Implementado |
| Breadcrumbs | Implementado |
| Language switcher (icon + full) | Implementado |
| Admin sidebar colapsavel | Implementado |
| Responsive (mobile + desktop) | Implementado |
| Code splitting / lazy loading | Implementado |

### Limitacoes Conhecidas

- Imagens sao todas de Unsplash (placeholders), nao da paroquia real
- Liturgia do dia usa dados mock estaticos (nao ha API de liturgia integrada)
- Formularios publicos podem falhar por falta de RLS INSERT policy para anonimos
- "Quick date buttons" no LiturgicalColorDemo tem datas hardcoded de 2025
- Nao ha dark mode toggle exposto ao utilizador (CSS preparado mas sem switch)
- Sem notificacoes (email ou push) para novos pedidos

---

## 4. Gap Analysis

### P0 - Critico (o app falha sem isto)

1. **RLS para pedidos_sacramentos**: A tabela nao tem policy de INSERT para anonimos. Os formularios publicos de batismo/casamento provavelmente nao funcionam.
2. **Rotas 404**: ~13 links na navegacao levam a paginas inexistentes. Destroi a credibilidade do site.
3. **Pagina de contacto**: O botao "Contactar Secretaria" no hero leva a `/contacto` que nao existe.

### P1 - Essencial (necessario para uso real)

4. **Gestao de eventos no admin**: Tabela existe, placeholder no admin, mas sem CRUD implementado.
5. **Gestao de horarios no admin**: Tabela existe com dados, mas sem interface de gestao.
6. **Pagina publica de eventos/calendario**: Links existem mas sem pagina.
7. **Pagina publica de homilias**: Link no menu mas sem pagina publica de listagem.
8. **Notificacao de novos pedidos**: Email ao padre/secretaria quando chega um pedido.
9. **Imagens reais**: Substituir placeholders Unsplash por fotos da paroquia.

### P2 - Importante (agrega valor significativo)

10. **Liturgia diaria** (integrar API externa como liturgia.pt)
11. **Pagina de catequese** com informacoes e inscricoes
12. **Pagina de grupos/movimentos** da comunidade
13. **Galeria da comunidade** com upload de fotos
14. **Dark mode toggle** (CSS ja preparado)
15. **Admin: gestao de perfil** do utilizador
16. **Admin: gestao de utilizadores** e roles (super_admin)
17. **SEO**: Meta tags, Open Graph, sitemap

### P3 - Desejavel (melhorias incrementais)

18. **PWA** (Progressive Web App) para acesso offline
19. **Integrar Google Maps** para localizacao dos templos
20. **Analytics** de visitas no dashboard admin
21. **Exportar pedidos** para CSV/Excel
22. **Sistema de donativos** online
23. **Pagina de privacidade** (RGPD)
24. **RSS feed** de avisos/homilias

---

## 5. Roadmap Estrategico

### Fase 1 -- Correcoes Criticas (1-2 semanas)

- Corrigir RLS de pedidos_sacramentos (INSERT anonimo)
- Remover links para paginas inexistentes OU criar paginas minimas
- Criar pagina de contacto basica
- Corrigir datas hardcoded no LiturgicalColorDemo
- Corrigir warning do linter (search_path na funcao handle_new_user)

### Fase 2 -- Admin Completo (2-4 semanas)

- CRUD de eventos no admin
- Gestao de horarios de missas no admin
- Pagina de perfil do administrador
- Gestao de utilizadores (super_admin)
- Notificacoes por email (edge function + Resend/SendGrid)

### Fase 3 -- Site Publico Completo (3-5 semanas)

- Pagina publica de eventos/calendario
- Pagina publica de homilias com player de audio
- Pagina de contacto com formulario
- Paginas de comunidade (grupos, centro social)
- Pagina de catequese
- Pagina de privacidade (RGPD)

### Fase 4 -- Polish e Lancamento (2-3 semanas)

- Imagens reais da paroquia
- SEO completo (meta tags, sitemap, Open Graph)
- Testes automatizados (pelo menos para o sistema liturgico e formularios)
- Dark mode toggle
- Performance audit (Lighthouse)
- Lancamento publico

### Versao 1.0 Ideal

Portal completo onde paroquianos podem: consultar horarios e liturgia diaria, ouvir homilias, inscrever-se em sacramentos, ver calendario de eventos, conhecer grupos e movimentos, contactar a secretaria. Administradores podem: gerir todo o conteudo, receber notificacoes de pedidos, visualizar metricas de utilizacao, e gerir utilizadores. O site seria PWA com notificacoes push para avisos urgentes.

---

## 6. Estrategia de Monetizacao

### Analise de Viabilidade

Este e um **projeto institucional sem fins lucrativos**. Paroquias catolicas nao cobram pelos seus servicos digitais. O portal serve a comunidade e e tipicamente financiado pela propria paroquia ou diocese.

### Modelos Aplicaveis

**A) Freemium/Assinatura**: Nao aplicavel. Seria contraproducente cobrar paroquianos.

**B) Venda Unica**: Nao aplicavel para este uso especifico.

**C) Publicidade**: Nao recomendado. Anuncios num site paroquial seriam percebidos negativamente.

**D) Modelo Recomendado -- Whitelabel/SaaS para Dioceses**:

O verdadeiro potencial comercial esta em **produtizar esta solucao** para outras paroquias:

- Portugal tem ~4.300 paroquias catolicas
- A maioria nao tem presenca digital adequada
- Oferecer como plataforma SaaS para dioceses (cada diocese gere dezenas de paroquias)
- Pricing sugerido: 15-30 EUR/mes por paroquia, ou licenca diocesana
- Mercado europeu de paroquias catolicas: dezenas de milhares

**E) Donativos Online**: Integrar sistema de donativos (Stripe/MB Way) seria um servico valioso para a paroquia e poderia financiar o desenvolvimento.

### Recomendacao

1. Lancar como projeto open-source para a Paroquia de Mafra
2. Se houver interesse, generalizar para template multi-tenant para outras paroquias
3. Integrar donativos online como feature (valor direto para a paroquia)

---

## 7. Analise Tecnica de Qualidade

### Code Quality

- **Padroes**: Codigo TypeScript bem tipado, componentes funcionais, hooks customizados. Segue convencoes React modernas.
- **Organizacao**: Boa separacao de responsabilidades (hooks para logica, componentes para UI, contextos para estado global).
- **Testes**: Praticamente inexistentes. Apenas `example.test.ts` (placeholder) e `liturgical.test.ts`. Vitest configurado mas subutilizado.
- **Documentacao**: Comentarios em portugues nos modulos liturgicos. Sem README significativo. Sem documentacao de API.
- **i18n**: Bem implementado mas com strings hardcoded no AdminSidebar (labels nao traduzidos).

### Seguranca

- RLS ativo em todas as tabelas (bom)
- RBAC via funcao SECURITY DEFINER (bom)
- Roles em tabela separada, nao no perfil (bom)
- **Problema**: INSERT em pedidos_sacramentos sem policy para anonimos
- **Problema**: Funcao handle_new_user sem search_path (linter warning)
- Sem rate limiting nos formularios publicos
- Supabase anon key exposta no client (normal/esperado para anon key)

### Performance

- Code splitting implementado (React.lazy)
- Stale time configurado nas queries (5-10 min)
- Imagens lazy loaded
- Framer Motion usado extensivamente (pode impactar performance mobile)
- Sem SSR (SPA pura -- SEO limitado)

### DevOps

- Deploy via Lovable (automatico)
- Sem CI/CD customizado
- Sem monitoring alem do Supabase dashboard
- Migrations versionadas no Supabase

---

## 8. Riscos e Consideracoes

1. **Links quebrados**: 13+ paginas no menu que nao existem. Risco reputacional se publicado assim.
2. **RGPD**: Recolhe dados pessoais (pedidos de sacramentos) sem pagina de privacidade nem consentimento explicito. Obrigatorio em Portugal/UE.
3. **Dependencia Unsplash**: Imagens placeholder nao representam a paroquia real.
4. **Formularios publicos**: Provavelmente bloqueados por RLS. Necessita teste urgente.
5. **Sem backups de conteudo**: Dependente do Supabase para retencao de dados.
6. **Concorrencia**: Plataformas como igrejaonline.pt, paroquias.org existem mas sao genericas. Este projeto tem vantagem por ser customizado.
7. **Manutencao**: Sem equipa tecnica na paroquia. Necessita documentacao para futuro maintainer.
8. **Audio storage**: Bucket publico sem limites de upload visivel. Risco de abuso de storage.

