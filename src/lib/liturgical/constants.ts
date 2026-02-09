/**
 * Constantes para o calendário litúrgico
 * Paróquia de Santo André - Mafra, Portugal
 */

import type { MarianFeast, FixedFeast } from './types';

/**
 * Cores litúrgicas em formato hex para uso em UI
 * Baseadas nas cores tradicionais católicas
 */
export const liturgicalColors = {
  verde: '#2D5016',    // Verde litúrgico (Tempo Comum)
  roxo: '#5C1A70',     // Roxo litúrgico (Advento/Quaresma)
  vermelho: '#B91C1C', // Vermelho litúrgico (Mártires/Espírito Santo)
  branco: '#F8F8F8',   // Branco/prata (Páscoa/Natal/Solenidades)
  rosa: '#E91E8C',     // Rosa litúrgico (Gaudete/Laetare)
  azul: '#4A90E2',     // Azul mariano (Festas de Nossa Senhora)
  dourado: '#D4AF37',  // Dourado (substitui branco quando canUseGold = true)
} as const;

/**
 * 12 Festas Marianas fixas que usam AZUL na tradição portuguesa
 * Inclui as duas datas de Fátima (muito importantes em Portugal)
 */
export const MARIAN_FEASTS: MarianFeast[] = [
  { month: 0, day: 1, name: 'Maria Mãe de Deus' },
  { month: 1, day: 2, name: 'Nossa Senhora da Apresentação' },
  { month: 2, day: 25, name: 'Anunciação do Senhor' },
  { month: 4, day: 13, name: 'Nossa Senhora de Fátima', isFatima: true },
  { month: 4, day: 31, name: 'Visitação de Maria' },
  { month: 6, day: 16, name: 'Nossa Senhora do Carmo' },
  { month: 7, day: 15, name: 'Assunção de Nossa Senhora' },
  { month: 8, day: 8, name: 'Natividade de Nossa Senhora' },
  { month: 9, day: 13, name: 'Nossa Senhora de Fátima', isFatima: true },
  { month: 10, day: 21, name: 'Apresentação de Nossa Senhora' },
  { month: 11, day: 8, name: 'Imaculada Conceição' },
];

/**
 * Festas de mártires e apóstolos (VERMELHO)
 */
export const MARTYR_FEASTS: FixedFeast[] = [
  { month: 0, day: 25, name: 'Conversão de São Paulo', color: 'vermelho' },
  { month: 5, day: 29, name: 'São Pedro e São Paulo', color: 'vermelho' },
  { month: 6, day: 25, name: 'São Tiago Apóstolo', color: 'vermelho' },
  { month: 7, day: 10, name: 'São Lourenço', color: 'vermelho' },
  { month: 8, day: 14, name: 'Exaltação da Santa Cruz', color: 'vermelho' },
  { month: 9, day: 18, name: 'São Lucas Evangelista', color: 'vermelho' },
  { month: 9, day: 28, name: 'São Simão e São Judas Tadeu', color: 'vermelho' },
  // PADROEIRO DA PARÓQUIA
  { month: 10, day: 30, name: 'Santo André Apóstolo - Padroeiro da Paróquia', color: 'vermelho', isParishPatron: true },
];

/**
 * Solenidades com BRANCO (não marianas)
 */
export const WHITE_SOLEMNITIES: FixedFeast[] = [
  { month: 0, day: 6, name: 'Epifania do Senhor', color: 'branco' },
  { month: 2, day: 19, name: 'São José', color: 'branco' },
  { month: 5, day: 24, name: 'Nascimento de São João Batista', color: 'branco' },
  { month: 7, day: 6, name: 'Transfiguração do Senhor', color: 'branco' },
  { month: 7, day: 29, name: 'Martírio de São João Batista', color: 'branco' },
  { month: 10, day: 1, name: 'Todos os Santos', color: 'branco' },
  { month: 10, day: 2, name: 'Fiéis Defuntos', color: 'branco' },
];

/**
 * Dados do padroeiro da paróquia
 */
export const PARISH_PATRON = {
  month: 10, // Novembro (0-indexed)
  day: 30,
  name: 'Santo André Apóstolo - Padroeiro da Paróquia',
};
