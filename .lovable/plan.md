

# Uniformizar i18n -- Plano de Implementacao

## Objetivo
Eliminar todas as strings hardcoded em portugues nos 4 ficheiros identificados, adicionando chaves de traducao aos ficheiros JSON existentes (PT-PT e EN) e substituindo o texto no codigo por chamadas `t()`.

---

## Ambito -- Strings a Traduzir

### 1. Dashboard (`src/pages/admin/Dashboard.tsx`)
- Linha 223: `"Mensagens não lidas"` -- unica string hardcoded (o resto ja usa `t()`)
- Linha 310: `"Sem nome"` -- fallback para pedidos sem nome

### 2. MensagemDetalhe (`src/pages/admin/mensagens/MensagemDetalhe.tsx`)
- ~30 strings hardcoded: "Mensagem nao encontrada", "Voltar a lista", "Lida", "Nova", "Recebida em", "Marcar nao lida", "Marcar lida", "Eliminar", "Mensagem", "Responder", "Escrever resposta para", "Para:", "Assunto:", "Escreva a sua resposta...", "O envio de email sera ativado...", "Cancelar", "Enviar resposta", "Dados de Contacto", "Nome", "Email", "Telefone", "Eliminar mensagem?", "Esta acao e irreversivel...", "A eliminar..."

### 3. MensagensLista (`src/pages/admin/mensagens/MensagensLista.tsx`)
- ~20 strings hardcoded: "Mensagens de Contacto", "Gerir mensagens recebidas...", "Pesquisar por nome, email ou assunto...", "Todas", "Nao lidas", "Lidas", "Nome", "Email", "Assunto", "Data", "Estado", "Lida", "Nova", "Ver Detalhe", "Marcar como nao lida", "Marcar como lida", "Eliminar", "Nenhuma mensagem encontrada", "Eliminar mensagem?", "Esta acao e irreversivel...", "A eliminar..."

### 4. Contacto (`src/pages/Contacto.tsx`)
- ~25 strings hardcoded: "Contacto", "Entre em contacto...", "Secretaria Paroquial", "Morada", "Telefone", "Email", "Horario de atendimento", "Enviar Mensagem", "Preencha o formulario...", "Nome *", "O seu nome", "Email *", "email@exemplo.com", "Telefone", "+351 ...", "Assunto *", "Selecione o assunto", lista de assuntos (6 items), "Mensagem *", "Escreva a sua mensagem...", "A enviar...", "Enviar mensagem", "Mensagem enviada", "Obrigado pelo seu contacto...", "Enviar outra mensagem", "Erro ao enviar mensagem...", mensagens de validacao do schema Zod

---

## Plano de Implementacao

### Passo 1 -- Adicionar chaves aos ficheiros JSON

**`src/locales/pt-PT/admin.json`** -- Adicionar secoes:
```text
dashboard.stats.unreadMessages
dashboard.noName

mensagens.title              (Mensagens de Contacto)
mensagens.subtitle           (Gerir mensagens recebidas...)
mensagens.searchPlaceholder
mensagens.filters.all / read / unread
mensagens.table.name / email / subject / date / status
mensagens.status.read / new
mensagens.actions.viewDetail / markRead / markUnread / delete
mensagens.empty
mensagens.deleteDialog.title / description / deleting

mensagens.detail.notFound / backToList / receivedAt
mensagens.detail.message / reply / replyTo / to / subject
mensagens.detail.replyPlaceholder / resendNotice
mensagens.detail.sendReply / cancel
mensagens.detail.contactInfo / name / email / phone
```

**`src/locales/pt-PT/common.json`** -- Adicionar secao `contactPage`:
```text
contactPage.title / subtitle / breadcrumb
contactPage.office.title / address / phone / email / hours
contactPage.form.title / description
contactPage.form.name / namePlaceholder
contactPage.form.email / emailPlaceholder
contactPage.form.phone / phonePlaceholder
contactPage.form.subject / subjectPlaceholder
contactPage.form.message / messagePlaceholder
contactPage.form.submit / sending
contactPage.subjects.informacao / sacramento / catequese / certidao / evento / outro
contactPage.success.title / description / sendAnother
contactPage.errors.sendFailed
contactPage.validation.nameMin / emailInvalid / subjectRequired / messageMin
```

**Ficheiros EN**: Mesma estrutura com traducoes em ingles.

### Passo 2 -- Atualizar os 4 componentes

Para cada componente:
1. Adicionar `import { useTranslation } from "react-i18next"`
2. Adicionar `const { t } = useTranslation("admin")` ou `"common"`
3. Substituir cada string hardcoded pela chamada `t()` correspondente
4. Para datas no `MensagemDetalhe`, usar locale dinamico com base no idioma atual

### Passo 3 -- Tratar mensagens de validacao Zod no Contacto

Substituir as mensagens inline do schema Zod por chaves i18n. Como o Zod e definido fora do componente React, criar o schema como funcao que recebe `t`:
```text
const createContactSchema = (t) => z.object({
  nome: z.string().min(2, t("contactPage.validation.nameMin")),
  ...
});
```

---

## Resumo de Ficheiros Alterados

| Ficheiro | Acao |
|----------|------|
| `src/locales/pt-PT/admin.json` | Adicionar ~35 chaves (secao `mensagens`) |
| `src/locales/en/admin.json` | Adicionar ~35 chaves (secao `mensagens`) |
| `src/locales/pt-PT/common.json` | Adicionar ~25 chaves (secao `contactPage`) |
| `src/locales/en/common.json` | Adicionar ~25 chaves (secao `contactPage`) |
| `src/pages/admin/Dashboard.tsx` | Substituir 2 strings |
| `src/pages/admin/mensagens/MensagemDetalhe.tsx` | Substituir ~30 strings + adicionar `useTranslation` |
| `src/pages/admin/mensagens/MensagensLista.tsx` | Substituir ~20 strings + adicionar `useTranslation` |
| `src/pages/Contacto.tsx` | Substituir ~25 strings + refactoring do schema Zod |

**Total**: 8 ficheiros, ~120 chaves de traducao novas.

