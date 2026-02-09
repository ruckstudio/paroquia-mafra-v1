

# Plano: Hook `useLiturgicalColor` para a Paróquia de Santo André

## Resumo

Implementar um hook React personalizado que calcula dinamicamente a cor litúrgica com base na data, seguindo rigorosamente o calendário litúrgico católico com a tradição portuguesa/brasileira de usar **azul mariano** em festas de Nossa Senhora.

---

## Arquitetura da Solução

```text
src/
├── hooks/
│   └── useLiturgicalColor.ts      # Hook principal (novo)
├── lib/
│   └── liturgical/
│       ├── index.ts               # Exports públicos
│       ├── types.ts               # Tipos TypeScript
│       ├── constants.ts           # Cores hex e datas fixas
│       ├── easter.ts              # Algoritmo de Meeus/Jones/Butcher
│       ├── calculations.ts        # Funções de cálculo de datas móveis
│       └── feasts.ts              # Lógica de festas marianas e fixas
```

---

## Ficheiros a Criar

### 1. `src/lib/liturgical/types.ts`
Tipos TypeScript para cores litúrgicas e configuração:
- `LiturgicalColor` - união de cores: verde, roxo, vermelho, branco, rosa, azul
- `LiturgicalColorConfig` - interface de retorno com color, season, canUseGold, isParishPatron, isFatimaDay

### 2. `src/lib/liturgical/constants.ts`
Constantes com:
- Mapeamento de cores para valores hex (para uso em UI)
- Listas de festas marianas fixas (12 datas)
- Festas de mártires e solenidades
- Dados do padroeiro (Santo André - 30/11)

### 3. `src/lib/liturgical/easter.ts`
Implementação do algoritmo de Meeus/Jones/Butcher para calcular a data da Páscoa para qualquer ano.

### 4. `src/lib/liturgical/calculations.ts`
Funções auxiliares para calcular datas móveis:
- `calculateFirstSundayOfAdvent` - início do Advento
- `calculateThirdSundayOfAdvent` - domingo Gaudete (rosa)
- `calculateFourthSundayOfLent` - domingo Laetare (rosa)
- `calculateBaptismOfTheLord` - fim do tempo do Natal
- `calculateCorpusChristi` - 60 dias após Páscoa
- `calculateSacredHeart` - 68 dias após Páscoa
- `calculateImmaculateHeart` - 69 dias após Páscoa
- `calculateChristTheKing` - último domingo antes do Advento
- `isSameDay` - comparação de datas

### 5. `src/lib/liturgical/feasts.ts`
Lógica para identificar festas especiais:
- Festas marianas (retorna azul)
- Festas de mártires (retorna vermelho)
- Solenidades (retorna branco)
- Verificação de precedência

### 6. `src/lib/liturgical/index.ts`
Ficheiro de exportação para acesso simplificado.

### 7. `src/hooks/useLiturgicalColor.ts`
Hook principal que:
- Aceita data opcional (padrão: data atual)
- Usa `useMemo` para otimização
- Implementa a ordem de precedência exata
- Retorna `LiturgicalColorConfig`

---

## Ordem de Precedência (Implementação)

1. **Tríduo Pascal e Semana Santa**
   - Domingo de Ramos → vermelho
   - Quinta-feira Santa → branco
   - Sexta-feira Santa → vermelho
   - Sábado Santo → branco
   - Domingo de Páscoa → branco + canUseGold

2. **Festas Marianas** (AZUL - alta prioridade)
   - 12 festas fixas incluindo Fátima (13/maio e 13/outubro)
   - Coração Imaculado de Maria (data móvel)
   - Imaculada Conceição (8/dezembro - Padroeira de Portugal)

3. **Padroeiro da Paróquia**
   - Santo André (30/novembro) → vermelho + isParishPatron

4. **Maiores Solenidades com Dourado**
   - Natal, Páscoa, Corpus Christi, Cristo Rei → branco + canUseGold

5. **Tempo Pascal** (Páscoa a Pentecostes) → branco
   - Pentecostes → vermelho
   - Ascensão → branco
   - Santíssima Trindade → branco

6. **Quaresma** → roxo
   - 4º Domingo (Laetare) → rosa

7. **Advento** → roxo
   - 3º Domingo (Gaudete) → rosa

8. **Tempo do Natal** (25/12 até Batismo do Senhor) → branco

9. **Outras Festas Fixas**
   - Mártires e apóstolos → vermelho
   - Outras solenidades → branco

10. **Tempo Comum** (padrão) → verde

---

## Festas Marianas com Azul (12 fixas + 1 móvel)

| Data | Festa |
|------|-------|
| 01/01 | Maria Mãe de Deus |
| 02/02 | Nossa Senhora da Apresentação |
| 25/03 | Anunciação do Senhor |
| 13/05 | Nossa Senhora de Fátima ⭐ |
| 31/05 | Visitação de Maria |
| 16/07 | Nossa Senhora do Carmo |
| 15/08 | Assunção de Nossa Senhora |
| 08/09 | Natividade de Nossa Senhora |
| 13/10 | Nossa Senhora de Fátima ⭐ |
| 21/11 | Apresentação de Nossa Senhora |
| 08/12 | Imaculada Conceição (Padroeira de Portugal) |
| Móvel | Coração Imaculado de Maria (69 dias após Páscoa) |

---

## Cores Hex para UI

```text
verde:    #2D5016  (Tempo Comum)
roxo:     #5C1A70  (Advento/Quaresma)
vermelho: #B91C1C  (Mártires/Espírito Santo)
branco:   #F8F8F8  (Páscoa/Natal/Solenidades)
rosa:     #E91E8C  (Gaudete/Laetare)
azul:     #4A90E2  (Festas Marianas)
dourado:  #D4AF37  (Substitui branco quando canUseGold)
```

---

## Exemplo de Uso

```typescript
import { useLiturgicalColor, liturgicalColors } from '@/hooks/useLiturgicalColor';

function LiturgicalBadge() {
  const { color, season, canUseGold, isFatimaDay } = useLiturgicalColor();
  
  const displayColor = canUseGold 
    ? liturgicalColors.dourado 
    : liturgicalColors[color];
  
  return (
    <Badge style={{ backgroundColor: displayColor }}>
      {season}
      {isFatimaDay && ' 🙏'}
    </Badge>
  );
}
```

---

## Integração com Código Existente

### Substituição do `detectTempoLiturgico` atual
O ficheiro `HomiliaForm.tsx` tem uma função simplificada `detectTempoLiturgico`. Após implementar o hook, podemos:
1. Importar `useLiturgicalColor` 
2. Usar o campo `season` retornado para pré-selecionar o tempo litúrgico
3. Manter compatibilidade com as traduções existentes em `admin.json`

### Atualização do CSS (opcional)
O projeto já tem variáveis CSS para cores litúrgicas em `index.css`. Podemos adicionar a cor azul mariano:
```css
--liturgy-blue: 214 70% 55%;  /* Azul mariano */
```

---

## Detalhes Técnicos

### Algoritmo de Meeus/Jones/Butcher (Páscoa)
```typescript
function calculateEasterDate(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}
```

### Otimização com useMemo
O hook usa `useMemo` para recalcular apenas quando a data muda, evitando cálculos desnecessários.

---

## Testes Sugeridos

Após implementação, verificar:
- 13/maio/2025 → azul, "Nossa Senhora de Fátima", isFatimaDay: true
- 30/novembro/2025 → vermelho, "Santo André...", isParishPatron: true
- 25/dezembro/2025 → branco, canUseGold: true
- 4º domingo da Quaresma → rosa
- Qualquer dia do Tempo Comum → verde

