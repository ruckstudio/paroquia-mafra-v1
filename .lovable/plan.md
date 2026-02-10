
# Pagina de Gestao de Mensagens de Contacto

## Resumo
Criar uma nova secao no painel de administracao para listar, visualizar e gerir as mensagens de contacto recebidas atraves do formulario publico. Inclui uma pagina de listagem com pesquisa e filtros, uma pagina de detalhe para ver a mensagem completa, e a possibilidade de marcar como lida ou eliminar.

## Funcionalidades
- Listagem de todas as mensagens com pesquisa por nome/email/assunto
- Filtro por estado (lida/nao lida)
- Ver detalhe completo de cada mensagem
- Marcar mensagem como lida/nao lida
- Eliminar mensagem
- Badge com contagem de mensagens nao lidas na sidebar
- Ordenacao por data (mais recentes primeiro)

## Detalhes Tecnicos

### 1. Hook `useMensagens.ts`
Novo hook seguindo o padrao de `usePedidos.ts`:
- Query para listar mensagens com filtros (pesquisa, estado lida/nao lida)
- Query individual para detalhe de uma mensagem
- Mutation para atualizar estado (marcar como lida)
- Mutation para eliminar mensagem
- Query para contagem de nao lidas (para badge na sidebar)

### 2. Pagina `MensagensLista.tsx`
Seguindo o padrao de `PedidosLista.tsx`:
- Tabela com colunas: Nome, Email, Assunto, Data, Estado (lida/nao lida), Acoes
- Barra de pesquisa
- Filtro por estado (todas, lidas, nao lidas)
- Menu de acoes: ver detalhe, marcar como lida/nao lida, eliminar
- Skeleton loading e estado vazio
- Dialogo de confirmacao para eliminar

### 3. Pagina `MensagemDetalhe.tsx`
Seguindo o padrao de `PedidoDetalhe.tsx`:
- Cabecalho com assunto e data
- Card com dados de contacto (nome, email, telefone)
- Card com o texto da mensagem
- Botao para marcar como lida/nao lida
- Botao para eliminar
- Marcar automaticamente como lida ao abrir

### 4. Sidebar e Rotas
- Adicionar item "Mensagens" na sidebar (icone `MessageSquare`) entre "Pedidos" e "Avisos"
- Badge com contagem de nao lidas
- Adicionar rotas `/admin/mensagens` e `/admin/mensagens/:id` no `App.tsx`

### Ficheiros a criar
- `src/hooks/useMensagens.ts`
- `src/pages/admin/mensagens/MensagensLista.tsx`
- `src/pages/admin/mensagens/MensagemDetalhe.tsx`
- `src/pages/admin/mensagens/index.ts`

### Ficheiros a modificar
- `src/components/admin/AdminSidebar.tsx` - adicionar item de navegacao com badge
- `src/App.tsx` - adicionar rotas lazy-loaded
