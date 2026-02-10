

# Fase 3 -- Site Publico Completo

Substituir todas as paginas placeholder (ComingSoonPage) por paginas funcionais com dados reais da base de dados Supabase.

---

## 1. Pagina publica de Eventos / Calendario

**Ficheiro:** `src/pages/comunidade/Eventos.tsx` (reescrever)

- Hero com `SimplePageHero` (titulo "Eventos", breadcrumbs Comunidade > Eventos)
- Lista de eventos futuros (publicados) usando `usePublicEventos` do hook existente, aumentando o limit para 20
- Cada evento apresentado como Card com: data (dia + mes em destaque), titulo, descricao truncada, local com icone MapPin, categoria como Badge
- Filtro simples por categoria (todas, liturgica, cultural, solidariedade, formacao) usando Tabs ou botoes
- Estado vazio quando nao ha eventos futuros
- Skeleton loading reutilizando o padrao de `HomeSkeletons`

**Sem alteracoes na base de dados** -- usa tabela `eventos` existente com RLS de leitura publica (publicado=true).

---

## 2. Pagina publica de Homilias com player de audio

**Ficheiro:** `src/pages/Homilias.tsx` (reescrever)

- Hero com `SimplePageHero` (titulo "Homilias", breadcrumbs Liturgia > Homilias)
- Ultima homilia em destaque: Card grande com titulo, data, evangelho_referencia, tempo liturgico como Badge, e AudioPlayer completo (reutilizar `src/components/admin/homilias/AudioPlayer.tsx`)
- Lista paginada das restantes homilias usando `usePublicHomilias` (ja existe no hook)
- Cada homilia como Card compacto: titulo, data formatada, duracao, tags como Badges, AudioPlayer em modo compact
- Botoes de paginacao (anterior/proximo)
- Filtro por tempo liturgico (select dropdown, opcional)
- Estado vazio e skeleton loading

**Mover AudioPlayer** de `src/components/admin/homilias/` para `src/components/audio/AudioPlayer.tsx` para reutilizacao publica e admin. Atualizar imports no admin.

**Sem alteracoes na base de dados** -- usa tabela `homilias` existente com RLS de leitura publica (publicado=true).

---

## 3. Pagina de Contacto com formulario funcional

**Ficheiro:** `src/pages/Contacto.tsx` (editar)

A pagina ja existe com formulario e validacao zod. Ajustes necessarios:

- Usar dados da tabela `configuracoes` para morada, telefone e email (em vez de hardcoded) -- criar um hook `useConfiguracoes` ou query inline
- Adicionar Google Maps embed (iframe) no lugar do placeholder de mapa
- Guardar submissoes do formulario na base de dados para consulta posterior no admin

**Migracao de base de dados necessaria:**
- Criar tabela `mensagens_contacto` com colunas: id (uuid PK), nome (text), email (text), telefone (text nullable), assunto (text), mensagem (text), lida (boolean default false), created_at (timestamp)
- RLS: INSERT publico (qualquer pessoa pode enviar), SELECT/UPDATE/DELETE apenas admin/super_admin

---

## 4. Paginas de Comunidade

### 4a. Grupos e Movimentos
**Ficheiro:** `src/pages/comunidade/Grupos.tsx` (reescrever)

- Pagina estatica (sem tabela de BD dedicada nesta fase)
- Hero + breadcrumbs
- Grid de Cards para cada grupo/movimento com: nome, descricao breve, icone, horario de reuniao, responsavel
- Conteudo placeholder editavel directamente no codigo (grupos tipicos de paroquia: Grupo Coral, Escuteiros, Vicentinos, Legiao de Maria, etc.)

### 4b. Centro Social Paroquial
**Ficheiro:** `src/pages/comunidade/CentroSocial.tsx` (reescrever)

- Pagina estatica informativa
- Hero + breadcrumbs
- Seccoes: Sobre o Centro Social, Servicos oferecidos (lista com Cards), Horario de funcionamento, Contactos
- Conteudo placeholder editavel no codigo

---

## 5. Pagina de Catequese
**Ficheiro:** `src/pages/Catequese.tsx` (reescrever)

- Pagina estatica informativa
- Hero + breadcrumbs
- Seccoes: Inscricoes (datas e documentos necessarios), Horarios por ano, Equipa de catequistas (nomes genericos), Calendario catequese
- Cards organizados por ano/nivel (1 a 10 ano, Crisma)
- CTA para contactar secretaria

---

## 6. Pagina de Privacidade (RGPD)
**Ficheiro:** `src/pages/Privacidade.tsx` (reescrever)

- Hero + breadcrumbs
- Texto legal completo em Portugues sobre protecao de dados, baseado no RGPD
- Seccoes: Responsavel pelo tratamento, Dados recolhidos, Finalidades, Base legal, Direitos do titular, Cookies, Contacto do DPO
- Texto formatado com headings, paragrafos e listas
- Data da ultima atualizacao

---

## Detalhes tecnicos

### Ficheiros a criar
```text
src/components/audio/AudioPlayer.tsx    (mover de admin/homilias)
src/hooks/useConfiguracoes.ts           (novo - leitura da tabela configuracoes)
```

### Ficheiros a editar
```text
src/pages/comunidade/Eventos.tsx        (reescrever)
src/pages/Homilias.tsx                  (reescrever)
src/pages/Contacto.tsx                  (editar - dados dinamicos + guardar mensagens)
src/pages/comunidade/Grupos.tsx         (reescrever)
src/pages/comunidade/CentroSocial.tsx   (reescrever)
src/pages/Catequese.tsx                 (reescrever)
src/pages/Privacidade.tsx               (reescrever)
src/components/admin/homilias/HomiliaForm.tsx  (atualizar import AudioPlayer)
src/components/admin/homilias/AudioUploader.tsx (se importa AudioPlayer, atualizar)
```

### Migracao de base de dados
Uma unica migracao para criar a tabela `mensagens_contacto`:

```sql
CREATE TABLE public.mensagens_contacto (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nome TEXT NOT NULL,
  email TEXT NOT NULL,
  telefone TEXT,
  assunto TEXT NOT NULL,
  mensagem TEXT NOT NULL,
  lida BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.mensagens_contacto ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact messages"
  ON public.mensagens_contacto FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can manage contact messages"
  ON public.mensagens_contacto FOR ALL
  USING (
    has_role(auth.uid(), 'admin'::app_role)
    OR has_role(auth.uid(), 'super_admin'::app_role)
  );
```

### Hook useConfiguracoes
- Query simples a tabela `configuracoes` (SELECT * WHERE chave IN [...])
- Retorna Record<string, string> para acesso facil: `config.paroquia_nome`
- staleTime de 10 minutos (dados raramente mudam)

### Ordem de implementacao sugerida
1. Migracao BD (mensagens_contacto) + hook useConfiguracoes
2. Mover AudioPlayer para componente partilhado
3. Pagina de Homilias (mais complexa, usa AudioPlayer + paginacao)
4. Pagina de Eventos
5. Pagina de Contacto (ajustes)
6. Paginas estaticas: Catequese, Grupos, Centro Social
7. Pagina de Privacidade (RGPD)

### Estimativa
- 6-8 prompts para implementar tudo, seguindo a ordem acima
- Cada prompt aborda 1-2 paginas para manter as alteracoes gerenciveis

