/**
 * Testes para o hook useLiturgicalColor
 * Paróquia de Santo André - Mafra, Portugal
 */

import { describe, it, expect } from 'vitest';
import { calculateEasterDate } from '@/lib/liturgical/easter';
import {
  calculateFirstSundayOfAdvent,
  calculateThirdSundayOfAdvent,
  calculateFourthSundayOfLent,
  calculateCorpusChristi,
  calculateChristTheKing,
  calculateImmaculateHeart,
  isSameDay,
} from '@/lib/liturgical/calculations';

// Testar algoritmo da Páscoa
describe('calculateEasterDate', () => {
  it('deve calcular a Páscoa de 2025 corretamente (20 de abril)', () => {
    const pascoa2025 = calculateEasterDate(2025);
    expect(pascoa2025.getMonth()).toBe(3); // Abril (0-indexed)
    expect(pascoa2025.getDate()).toBe(20);
  });

  it('deve calcular a Páscoa de 2024 corretamente (31 de março)', () => {
    const pascoa2024 = calculateEasterDate(2024);
    expect(pascoa2024.getMonth()).toBe(2); // Março
    expect(pascoa2024.getDate()).toBe(31);
  });

  it('deve calcular a Páscoa de 2026 corretamente (5 de abril)', () => {
    const pascoa2026 = calculateEasterDate(2026);
    expect(pascoa2026.getMonth()).toBe(3); // Abril
    expect(pascoa2026.getDate()).toBe(5);
  });
});

// Testar cálculos de datas móveis
describe('Cálculos de datas móveis', () => {
  it('deve calcular o primeiro domingo do Advento 2025', () => {
    const advento2025 = calculateFirstSundayOfAdvent(2025);
    // 30 de novembro de 2025 é domingo
    expect(advento2025.getMonth()).toBe(10); // Novembro
    expect(advento2025.getDate()).toBe(30);
  });

  it('deve calcular Corpus Christi 2025 (60 dias após Páscoa)', () => {
    const corpus2025 = calculateCorpusChristi(2025);
    // Páscoa 2025: 20 abril + 60 dias = 19 junho (quinta-feira)
    expect(corpus2025.getMonth()).toBe(5); // Junho
    expect(corpus2025.getDate()).toBe(19);
  });

  it('deve calcular Cristo Rei 2025 (último domingo antes do Advento)', () => {
    const cristoRei2025 = calculateChristTheKing(2025);
    // Uma semana antes do 1º domingo do Advento (30/nov)
    expect(cristoRei2025.getMonth()).toBe(10); // Novembro
    expect(cristoRei2025.getDate()).toBe(23);
  });

  it('deve calcular Coração Imaculado de Maria 2025 (69 dias após Páscoa)', () => {
    const coracao2025 = calculateImmaculateHeart(2025);
    // Páscoa 2025: 20 abril + 69 dias = 28 junho (sábado)
    expect(coracao2025.getMonth()).toBe(5); // Junho
    expect(coracao2025.getDate()).toBe(28);
  });
});

// Testar isSameDay
describe('isSameDay', () => {
  it('deve retornar true para o mesmo dia', () => {
    const date1 = new Date(2025, 4, 13); // 13 maio
    const date2 = new Date(2025, 4, 13);
    expect(isSameDay(date1, date2)).toBe(true);
  });

  it('deve retornar false para dias diferentes', () => {
    const date1 = new Date(2025, 4, 13);
    const date2 = new Date(2025, 4, 14);
    expect(isSameDay(date1, date2)).toBe(false);
  });
});
