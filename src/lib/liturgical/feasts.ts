/**
 * Lógica para identificação de festas litúrgicas
 * Paróquia de Santo André - Mafra, Portugal
 */

import type { LiturgicalColorConfig, MarianFeast, FixedFeast } from './types';
import { MARIAN_FEASTS, MARTYR_FEASTS, WHITE_SOLEMNITIES, PARISH_PATRON } from './constants';
import { isSameDay, calculateImmaculateHeart } from './calculations';

/**
 * Verifica se uma data é festa mariana fixa
 * Retorna a configuração se for festa mariana, null caso contrário
 */
export function checkMarianFeast(date: Date): LiturgicalColorConfig | null {
  const month = date.getMonth();
  const day = date.getDate();

  for (const feast of MARIAN_FEASTS) {
    if (month === feast.month && day === feast.day) {
      return {
        color: 'azul',
        season: feast.name,
        isFatimaDay: feast.isFatima || false,
      };
    }
  }

  return null;
}

/**
 * Verifica se é Coração Imaculado de Maria (data móvel - AZUL)
 */
export function checkImmaculateHeart(date: Date): LiturgicalColorConfig | null {
  const year = date.getFullYear();
  const coracaoImaculado = calculateImmaculateHeart(year);

  if (isSameDay(date, coracaoImaculado)) {
    return {
      color: 'azul',
      season: 'Coração Imaculado de Maria',
    };
  }

  return null;
}

/**
 * Verifica se é festa do padroeiro (Santo André - 30/novembro)
 */
export function checkParishPatron(date: Date): LiturgicalColorConfig | null {
  const month = date.getMonth();
  const day = date.getDate();

  if (month === PARISH_PATRON.month && day === PARISH_PATRON.day) {
    return {
      color: 'vermelho',
      season: PARISH_PATRON.name,
      isParishPatron: true,
    };
  }

  return null;
}

/**
 * Verifica festas de mártires e apóstolos (VERMELHO)
 */
export function checkMartyrFeast(date: Date): LiturgicalColorConfig | null {
  const month = date.getMonth();
  const day = date.getDate();

  for (const feast of MARTYR_FEASTS) {
    if (month === feast.month && day === feast.day) {
      // O padroeiro já é tratado em checkParishPatron
      if (feast.isParishPatron) continue;
      
      return {
        color: feast.color,
        season: feast.name,
      };
    }
  }

  return null;
}

/**
 * Verifica solenidades com branco
 */
export function checkWhiteSolemnity(date: Date): LiturgicalColorConfig | null {
  const month = date.getMonth();
  const day = date.getDate();

  for (const solemnity of WHITE_SOLEMNITIES) {
    if (month === solemnity.month && day === solemnity.day) {
      return {
        color: solemnity.color,
        season: solemnity.name,
        canUseGold: solemnity.canUseGold,
      };
    }
  }

  return null;
}

/**
 * Verifica todas as festas marianas (fixas e móvel)
 * Alta prioridade - prevalecem sobre Tempo Comum
 */
export function checkAllMarianFeasts(date: Date): LiturgicalColorConfig | null {
  // Primeiro verifica festas fixas
  const fixedFeast = checkMarianFeast(date);
  if (fixedFeast) return fixedFeast;

  // Depois verifica Coração Imaculado (móvel)
  const immaculateHeart = checkImmaculateHeart(date);
  if (immaculateHeart) return immaculateHeart;

  return null;
}
