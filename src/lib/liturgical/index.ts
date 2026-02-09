/**
 * Sistema de Cores Litúrgicas
 * Paróquia de Santo André - Mafra, Portugal
 * 
 * Exportações públicas do módulo liturgical
 */

// Tipos
export type { LiturgicalColor, LiturgicalColorConfig, FixedFeast, MarianFeast } from './types';

// Constantes
export { liturgicalColors, MARIAN_FEASTS, MARTYR_FEASTS, WHITE_SOLEMNITIES, PARISH_PATRON } from './constants';

// Função pura de cálculo (para uso fora de componentes React)
export { calculateLiturgicalColorPure } from './calculator';

// Algoritmo da Páscoa
export { calculateEasterDate } from './easter';

// Cálculos de datas móveis
export {
  isSameDay,
  calculateFirstSundayOfAdvent,
  calculateThirdSundayOfAdvent,
  calculateAshWednesday,
  calculateFourthSundayOfLent,
  calculateBaptismOfTheLord,
  calculatePentecost,
  calculateCorpusChristi,
  calculateSacredHeart,
  calculateImmaculateHeart,
  calculateChristTheKing,
  calculateAscension,
  calculateTrinity,
  calculatePalmSunday,
  calculateHolyThursday,
  calculateGoodFriday,
  calculateHolySaturday,
} from './calculations';

// Verificação de festas
export {
  checkMarianFeast,
  checkImmaculateHeart,
  checkParishPatron,
  checkMartyrFeast,
  checkWhiteSolemnity,
  checkAllMarianFeasts,
} from './feasts';
