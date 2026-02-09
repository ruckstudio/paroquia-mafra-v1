/**
 * Funções auxiliares para cálculo de datas litúrgicas móveis
 * Paróquia de Santo André - Mafra, Portugal
 */

import { calculateEasterDate } from './easter';

/**
 * Compara se duas datas representam o mesmo dia
 */
export function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getDate() === date2.getDate() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getFullYear() === date2.getFullYear()
  );
}

/**
 * Calcula o primeiro domingo do Advento
 * O Advento começa 4 domingos antes do Natal (25/12)
 */
export function calculateFirstSundayOfAdvent(year: number): Date {
  const natal = new Date(year, 11, 25);
  const diaSemana = natal.getDay();

  // Dias até o último domingo antes do Natal
  const diasAteUltimoDomingo = diaSemana === 0 ? 7 : diaSemana;

  // Quarto domingo do Advento
  const quartoDomingo = new Date(natal);
  quartoDomingo.setDate(natal.getDate() - diasAteUltimoDomingo);

  // Primeiro domingo (3 semanas antes)
  const primeiroDomingo = new Date(quartoDomingo);
  primeiroDomingo.setDate(quartoDomingo.getDate() - 21);

  return primeiroDomingo;
}

/**
 * Calcula o 3º Domingo do Advento (Gaudete - rosa)
 */
export function calculateThirdSundayOfAdvent(year: number): Date {
  const primeiro = calculateFirstSundayOfAdvent(year);
  const terceiro = new Date(primeiro);
  terceiro.setDate(primeiro.getDate() + 14);
  return terceiro;
}

/**
 * Calcula a Quarta-feira de Cinzas (46 dias antes da Páscoa)
 */
export function calculateAshWednesday(year: number): Date {
  const pascoa = calculateEasterDate(year);
  const quartaCinzas = new Date(pascoa);
  quartaCinzas.setDate(pascoa.getDate() - 46);
  return quartaCinzas;
}

/**
 * Calcula o 4º Domingo da Quaresma (Laetare - rosa)
 */
export function calculateFourthSundayOfLent(year: number): Date {
  const quartaCinzas = calculateAshWednesday(year);
  const domingo = new Date(quartaCinzas);
  let contadorDomingos = 0;

  while (contadorDomingos < 4) {
    domingo.setDate(domingo.getDate() + 1);
    if (domingo.getDay() === 0) {
      contadorDomingos++;
    }
  }

  return domingo;
}

/**
 * Calcula o Batismo do Senhor (fim do tempo do Natal)
 * Domingo após 6 de janeiro (Epifania)
 */
export function calculateBaptismOfTheLord(year: number): Date {
  const epifania = new Date(year, 0, 6);
  const batismo = new Date(epifania);

  if (epifania.getDay() === 0) {
    // Se Epifania for domingo, Batismo é no próximo domingo
    batismo.setDate(epifania.getDate() + 7);
  } else {
    // Senão, é no próximo domingo
    const diasAteDomingo = 7 - epifania.getDay();
    batismo.setDate(epifania.getDate() + diasAteDomingo);
  }

  return batismo;
}

/**
 * Calcula Pentecostes (49 dias após Páscoa)
 */
export function calculatePentecost(year: number): Date {
  const pascoa = calculateEasterDate(year);
  const pentecostes = new Date(pascoa);
  pentecostes.setDate(pascoa.getDate() + 49);
  return pentecostes;
}

/**
 * Calcula Corpus Christi (60 dias após Páscoa, quinta-feira)
 */
export function calculateCorpusChristi(year: number): Date {
  const pascoa = calculateEasterDate(year);
  const corpusChristi = new Date(pascoa);
  corpusChristi.setDate(pascoa.getDate() + 60);
  return corpusChristi;
}

/**
 * Calcula Sagrado Coração de Jesus (68 dias após Páscoa, sexta-feira)
 */
export function calculateSacredHeart(year: number): Date {
  const pascoa = calculateEasterDate(year);
  const sagradoCoracao = new Date(pascoa);
  sagradoCoracao.setDate(pascoa.getDate() + 68);
  return sagradoCoracao;
}

/**
 * Calcula Coração Imaculado de Maria (69 dias após Páscoa, sábado)
 * Esta é uma data móvel que usa AZUL MARIANO
 */
export function calculateImmaculateHeart(year: number): Date {
  const pascoa = calculateEasterDate(year);
  const coracaoImaculado = new Date(pascoa);
  coracaoImaculado.setDate(pascoa.getDate() + 69);
  return coracaoImaculado;
}

/**
 * Calcula Cristo Rei (último domingo antes do Advento)
 */
export function calculateChristTheKing(year: number): Date {
  const inicioAdvento = calculateFirstSundayOfAdvent(year);
  const cristoRei = new Date(inicioAdvento);
  cristoRei.setDate(inicioAdvento.getDate() - 7);
  return cristoRei;
}

/**
 * Calcula a Ascensão do Senhor (39 dias após Páscoa, quinta-feira)
 * Em Portugal celebra-se ao domingo seguinte (43 dias após Páscoa)
 */
export function calculateAscension(year: number): Date {
  const pascoa = calculateEasterDate(year);
  const ascensao = new Date(pascoa);
  // Usando 39 dias (quinta-feira tradicional)
  ascensao.setDate(pascoa.getDate() + 39);
  return ascensao;
}

/**
 * Calcula a Santíssima Trindade (domingo após Pentecostes)
 */
export function calculateTrinity(year: number): Date {
  const pentecostes = calculatePentecost(year);
  const trindade = new Date(pentecostes);
  trindade.setDate(pentecostes.getDate() + 7);
  return trindade;
}

/**
 * Calcula o Domingo de Ramos (7 dias antes da Páscoa)
 */
export function calculatePalmSunday(year: number): Date {
  const pascoa = calculateEasterDate(year);
  const ramos = new Date(pascoa);
  ramos.setDate(pascoa.getDate() - 7);
  return ramos;
}

/**
 * Calcula a Quinta-feira Santa (3 dias antes da Páscoa)
 */
export function calculateHolyThursday(year: number): Date {
  const pascoa = calculateEasterDate(year);
  const quinta = new Date(pascoa);
  quinta.setDate(pascoa.getDate() - 3);
  return quinta;
}

/**
 * Calcula a Sexta-feira Santa (2 dias antes da Páscoa)
 */
export function calculateGoodFriday(year: number): Date {
  const pascoa = calculateEasterDate(year);
  const sexta = new Date(pascoa);
  sexta.setDate(pascoa.getDate() - 2);
  return sexta;
}

/**
 * Calcula o Sábado Santo (1 dia antes da Páscoa)
 */
export function calculateHolySaturday(year: number): Date {
  const pascoa = calculateEasterDate(year);
  const sabado = new Date(pascoa);
  sabado.setDate(pascoa.getDate() - 1);
  return sabado;
}
