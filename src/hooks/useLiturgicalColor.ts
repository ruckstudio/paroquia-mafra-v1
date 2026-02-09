/**
 * Hook useLiturgicalColor
 * Paróquia de Santo André - Mafra, Portugal
 * 
 * Calcula dinamicamente a cor litúrgica com base na data,
 * seguindo rigorosamente o calendário litúrgico católico
 * com a tradição portuguesa de usar AZUL MARIANO.
 */

import { useMemo } from 'react';
import type { LiturgicalColorConfig } from '@/lib/liturgical/types';
import { calculateEasterDate } from '@/lib/liturgical/easter';
import {
  
  isSameDay,
  calculateFirstSundayOfAdvent,
  calculateThirdSundayOfAdvent,
  calculateAshWednesday,
  calculateFourthSundayOfLent,
  calculateBaptismOfTheLord,
  calculatePentecost,
  calculateCorpusChristi,
  calculateSacredHeart,
  calculateChristTheKing,
  calculateAscension,
  calculateTrinity,
  calculatePalmSunday,
  calculateHolyThursday,
  calculateGoodFriday,
  calculateHolySaturday,
} from '@/lib/liturgical/calculations';
import {
  checkAllMarianFeasts,
  checkParishPatron,
  checkMartyrFeast,
  checkWhiteSolemnity,
} from '@/lib/liturgical/feasts';

// Re-export para facilitar o uso
export { liturgicalColors } from '@/lib/liturgical/constants';
export type { LiturgicalColor, LiturgicalColorConfig } from '@/lib/liturgical/types';

/**
 * Hook que calcula a cor litúrgica para uma data específica
 * 
 * @param date - Data para calcular (padrão: data atual)
 * @returns LiturgicalColorConfig com color, season, canUseGold, isParishPatron, isFatimaDay
 * 
 * @example
 * // Uso básico - data atual
 * const { color, season } = useLiturgicalColor();
 * 
 * @example
 * // Data específica
 * const { color, isFatimaDay } = useLiturgicalColor(new Date('2025-05-13'));
 */
export function useLiturgicalColor(date: Date = new Date()): LiturgicalColorConfig {
  return useMemo(() => {
    return calculateLiturgicalColor(date);
  }, [date.getTime()]);
}

/**
 * Função pura que calcula a cor litúrgica
 * Implementa a ordem de precedência exata do calendário litúrgico
 */
function calculateLiturgicalColor(date: Date): LiturgicalColorConfig {
  const year = date.getFullYear();

  // Calcular datas móveis do ano
  const pascoa = calculateEasterDate(year);
  const quartaCinzas = calculateAshWednesday(year);
  const pentecostes = calculatePentecost(year);
  const corpusChristi = calculateCorpusChristi(year);
  const sagradoCoracao = calculateSacredHeart(year);
  const cristoRei = calculateChristTheKing(year);
  const inicioAdvento = calculateFirstSundayOfAdvent(year);
  const natal = new Date(year, 11, 25);

  // ========================================================================
  // PRIORIDADE 1: SEMANA SANTA E TRÍDUO PASCAL (máxima prioridade)
  // ========================================================================

  const domingoPaixao = calculatePalmSunday(year);
  const quintaSanta = calculateHolyThursday(year);
  const sextaSanta = calculateGoodFriday(year);
  const sabadoSanto = calculateHolySaturday(year);

  if (isSameDay(date, domingoPaixao)) {
    return { color: 'vermelho', season: 'Domingo de Ramos' };
  }

  if (isSameDay(date, quintaSanta)) {
    return { color: 'branco', season: 'Quinta-feira Santa' };
  }

  if (isSameDay(date, sextaSanta)) {
    return { color: 'vermelho', season: 'Sexta-feira Santa' };
  }

  if (isSameDay(date, sabadoSanto)) {
    return { color: 'branco', season: 'Sábado Santo' };
  }

  if (isSameDay(date, pascoa)) {
    return {
      color: 'branco',
      season: 'Domingo de Páscoa',
      canUseGold: true,
    };
  }

  // ========================================================================
  // PRIORIDADE 2: FESTAS MARIANAS (AZUL - alta prioridade)
  // Prevalecem sobre Tempo Comum, mas não sobre Semana Santa
  // ========================================================================

  const marianFeast = checkAllMarianFeasts(date);
  if (marianFeast) return marianFeast;

  // ========================================================================
  // PRIORIDADE 3: PADROEIRO DA PARÓQUIA - SANTO ANDRÉ (30/novembro)
  // ========================================================================

  const patronFeast = checkParishPatron(date);
  if (patronFeast) return patronFeast;

  // ========================================================================
  // PRIORIDADE 4: MAIORES SOLENIDADES COM DOURADO
  // ========================================================================

  if (isSameDay(date, natal)) {
    return {
      color: 'branco',
      season: 'Natal do Senhor',
      canUseGold: true,
    };
  }

  if (isSameDay(date, corpusChristi)) {
    return {
      color: 'branco',
      season: 'Corpus Christi',
      canUseGold: true,
    };
  }

  if (isSameDay(date, cristoRei)) {
    return {
      color: 'branco',
      season: 'Nosso Senhor Jesus Cristo Rei do Universo',
      canUseGold: true,
    };
  }

  // ========================================================================
  // PRIORIDADE 5: TEMPO PASCAL (Páscoa a Pentecostes)
  // ========================================================================

  if (date > pascoa && date <= pentecostes) {
    // Pentecostes
    if (isSameDay(date, pentecostes)) {
      return { color: 'vermelho', season: 'Pentecostes' };
    }

    // Ascensão (39 dias após Páscoa)
    const ascensao = calculateAscension(year);
    if (isSameDay(date, ascensao)) {
      return { color: 'branco', season: 'Ascensão do Senhor' };
    }

    return { color: 'branco', season: 'Tempo Pascal' };
  }

  // Santíssima Trindade (domingo após Pentecostes)
  const trindade = calculateTrinity(year);
  if (isSameDay(date, trindade)) {
    return { color: 'branco', season: 'Santíssima Trindade' };
  }

  // Sagrado Coração de Jesus
  if (isSameDay(date, sagradoCoracao)) {
    return { color: 'branco', season: 'Sagrado Coração de Jesus' };
  }

  // ========================================================================
  // PRIORIDADE 6: QUARESMA (Quarta de Cinzas até Sábado Santo)
  // ========================================================================

  if (date >= quartaCinzas && date < pascoa) {
    // 4º Domingo da Quaresma (Rosa - Laetare)
    const domingo4Quaresma = calculateFourthSundayOfLent(year);
    if (isSameDay(date, domingo4Quaresma)) {
      return { color: 'rosa', season: '4º Domingo da Quaresma (Laetare)' };
    }

    return { color: 'roxo', season: 'Quaresma' };
  }

  // ========================================================================
  // PRIORIDADE 7: ADVENTO
  // ========================================================================

  if (date >= inicioAdvento && date < natal) {
    // 3º Domingo do Advento (Rosa - Gaudete)
    const domingo3Advento = calculateThirdSundayOfAdvent(year);
    if (isSameDay(date, domingo3Advento)) {
      return { color: 'rosa', season: '3º Domingo do Advento (Gaudete)' };
    }

    return { color: 'roxo', season: 'Advento' };
  }

  // ========================================================================
  // PRIORIDADE 8: TEMPO DO NATAL (25/12 até Batismo do Senhor)
  // ========================================================================

  const batismoSenhor = calculateBaptismOfTheLord(year);
  const batismoProximoAno = calculateBaptismOfTheLord(year + 1);

  // Tempo do Natal do ano atual (após 25/12)
  const isNatalAnoAtual = date.getMonth() === 11 && date.getDate() >= 25;
  // Tempo do Natal do ano anterior (até Batismo do Senhor)
  const isNatalAnoAnterior = date.getMonth() === 0 && date <= batismoSenhor;

  if (isNatalAnoAtual || isNatalAnoAnterior) {
    // Epifania (6 de janeiro)
    if (date.getMonth() === 0 && date.getDate() === 6) {
      return { color: 'branco', season: 'Epifania do Senhor' };
    }

    // Sagrada Família (domingo entre Natal e Ano Novo)
    if (date.getMonth() === 11 && date.getDate() >= 26 && date.getDate() <= 31) {
      if (date.getDay() === 0) {
        return { color: 'branco', season: 'Sagrada Família' };
      }
    }

    return { color: 'branco', season: 'Tempo do Natal' };
  }

  // ========================================================================
  // PRIORIDADE 9: OUTRAS DATAS FIXAS ESPECIAIS
  // ========================================================================

  // Festas de mártires (VERMELHO)
  const martyrFeast = checkMartyrFeast(date);
  if (martyrFeast) return martyrFeast;

  // Solenidades (BRANCO)
  const whiteSolemnity = checkWhiteSolemnity(date);
  if (whiteSolemnity) return whiteSolemnity;

  // ========================================================================
  // PRIORIDADE 10: TEMPO COMUM (padrão)
  // ========================================================================

  return { color: 'verde', season: 'Tempo Comum' };
}

export default useLiturgicalColor;
