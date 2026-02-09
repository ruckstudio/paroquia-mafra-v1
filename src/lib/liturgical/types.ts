/**
 * Tipos TypeScript para o sistema de cores litúrgicas
 * Paróquia de Santo André - Mafra, Portugal
 */

/**
 * As 6 cores litúrgicas usadas na tradição católica portuguesa
 * Inclui AZUL MARIANO para festas de Nossa Senhora
 */
export type LiturgicalColor = 'verde' | 'roxo' | 'vermelho' | 'branco' | 'rosa' | 'azul';

/**
 * Configuração retornada pelo hook useLiturgicalColor
 */
export interface LiturgicalColorConfig {
  /** Cor litúrgica do dia */
  color: LiturgicalColor;
  /** Nome da celebração ou tempo litúrgico */
  season: string;
  /** True apenas nas maiores solenidades onde dourado pode substituir branco */
  canUseGold?: boolean;
  /** True apenas em 30/novembro - Santo André, Padroeiro da Paróquia */
  isParishPatron?: boolean;
  /** True apenas em 13/maio e 13/outubro - Nossa Senhora de Fátima */
  isFatimaDay?: boolean;
}

/**
 * Estrutura para definir festas fixas
 */
export interface FixedFeast {
  /** Mês (0-11, onde 0 = janeiro) */
  month: number;
  /** Dia do mês */
  day: number;
  /** Nome da celebração */
  name: string;
  /** Cor litúrgica */
  color: LiturgicalColor;
  /** Flags especiais */
  isFatima?: boolean;
  isParishPatron?: boolean;
  canUseGold?: boolean;
}

/**
 * Estrutura para festas marianas
 */
export interface MarianFeast {
  /** Mês (0-11) */
  month: number;
  /** Dia do mês */
  day: number;
  /** Nome da festa */
  name: string;
  /** É dia de Fátima? */
  isFatima?: boolean;
}
