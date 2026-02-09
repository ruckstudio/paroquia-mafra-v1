
# Fase 2: Gestao de Horarios de Missas no Admin

## Resumo

Implementar o CRUD completo de horarios de missas no painel administrativo, substituindo o placeholder atual. Isto permitira ao padre/secretaria gerir os horarios diretamente, em vez de depender de dados mock na pagina publica.

## O que sera criado

### 1. Hook `useHorarios.ts`
- Funcoes de leitura (lista completa, por ID), criacao, atualizacao, eliminacao e toggle ativo/inativo
- Filtros por tipo (dominical, ferial, especial) e estado (ativo/inativo)
- Segue o padrao existente em `useEventos.ts`

### 2. Pagina de lista `HorariosLista.tsx`
- Tabela com colunas: Tipo, Dia da Semana, Hora, Local, Observacao, Ativo
- Filtro por tipo (dominical/ferial/especial) e estado (ativo/inativo)
- Toggle inline para ativar/desativar horarios
- Menu de acoes (editar, eliminar) com confirmacao de eliminacao
- Botao "Novo horario"
- Dias da semana apresentados com nome (Domingo=0, Segunda=1, etc.)

### 3. Formulario `HorarioForm.tsx`
- Campos: tipo (select), dia da semana (select 0-6), hora (input time), local (text), observacao (text, opcional), ativo (switch)
- Validacao com zod
- Reutilizado para criacao e edicao

### 4. Paginas `HorarioNovo.tsx` e `HorarioEditar.tsx`
- Seguem o padrao identico a `EventoNovo` e `EventoEditar`
- Breadcrumb e navegacao consistente

### 5. Rotas no `App.tsx`
- Substituir o `PlaceholderPage` por 3 rotas: lista, novo, editar
- `horarios` -> `HorariosLista`
- `horarios/novo` -> `HorarioNovo`
- `horarios/:id` -> `HorarioEditar`

## Detalhes tecnicos

### Estrutura de ficheiros

```text
src/
  hooks/useHorarios.ts                    (novo)
  components/admin/horarios/HorarioForm.tsx  (novo)
  pages/admin/horarios/HorariosLista.tsx     (novo)
  pages/admin/horarios/HorarioNovo.tsx       (novo)
  pages/admin/horarios/HorarioEditar.tsx     (novo)
  pages/admin/horarios/index.ts              (novo)
  App.tsx                                    (editado - rotas)
```

### Schema da tabela `horarios_missas` (ja existe)

| Coluna | Tipo | Descricao |
|--------|------|-----------|
| id | uuid | PK auto-gerado |
| tipo | text | dominical, ferial, especial |
| dia_semana | integer | 0=Domingo ... 6=Sabado |
| hora | time | Hora da missa |
| local | text | Nome do local |
| observacao | text (nullable) | Notas opcionais |
| ativo | boolean | Visivel no site publico |
| updated_at | timestamp | Auto-atualizado |

### RLS (ja configurado)
- Admins/super_admins: ALL
- Publico: SELECT onde ativo=true

### Mapeamento de dias da semana

```text
0 = Domingo
1 = Segunda-feira
2 = Terca-feira
3 = Quarta-feira
4 = Quinta-feira
5 = Sexta-feira
6 = Sabado
```

### Tipos de horario

```text
dominical = Missa Dominical
ferial = Missa Ferial (dias de semana)
especial = Celebracao Especial (adoracao, confissoes, etc.)
```

### Validacao zod do formulario

- tipo: obrigatorio, enum de 3 opcoes
- dia_semana: obrigatorio, numero 0-6
- hora: obrigatorio, formato HH:MM
- local: obrigatorio, max 200 chars
- observacao: opcional, max 500 chars
- ativo: boolean, default true

### Sem alteracoes na base de dados
A tabela e as policies ja existem e estao corretas. Nao e necessaria nenhuma migracao.
