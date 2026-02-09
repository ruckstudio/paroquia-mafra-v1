/**
 * LiturgicalBadge - Componente que mostra a cor litúrgica do dia
 * Paróquia de Santo André - Mafra, Portugal
 */

import { useLiturgicalColor, liturgicalColors } from '@/hooks/useLiturgicalColor';
import type { LiturgicalColor } from '@/lib/liturgical/types';
import { cn } from '@/lib/utils';

interface LiturgicalBadgeProps {
  /** Data para calcular (padrão: data atual) */
  date?: Date;
  /** Mostrar apenas a cor (sem texto) */
  colorOnly?: boolean;
  /** Tamanho do badge */
  size?: 'sm' | 'md' | 'lg';
  /** Classes adicionais */
  className?: string;
  /** Mostrar ícone de Fátima quando aplicável */
  showFatimaIcon?: boolean;
}

/**
 * Mapeamento de cores litúrgicas para classes Tailwind
 */
const colorClasses: Record<LiturgicalColor, string> = {
  verde: 'bg-liturgy-green/15 text-liturgy-green border-liturgy-green/30',
  roxo: 'bg-liturgy-purple/15 text-liturgy-purple border-liturgy-purple/30',
  vermelho: 'bg-liturgy-red/15 text-liturgy-red border-liturgy-red/30',
  branco: 'bg-gray-100 text-gray-700 border-gray-300',
  rosa: 'bg-liturgy-rose/15 text-liturgy-rose border-liturgy-rose/30',
  azul: 'bg-liturgy-blue/15 text-liturgy-blue border-liturgy-blue/30',
};

/**
 * Mapeamento de cores para dourado (quando canUseGold)
 */
const goldClasses = 'bg-brand/15 text-brand-dark border-brand/30';

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
  lg: 'px-4 py-1.5 text-base',
};

export function LiturgicalBadge({
  date,
  colorOnly = false,
  size = 'md',
  className,
  showFatimaIcon = true,
}: LiturgicalBadgeProps) {
  const { color, season, canUseGold, isFatimaDay, isParishPatron } = useLiturgicalColor(date);

  // Usar dourado se permitido, senão usar a cor litúrgica
  const badgeClasses = canUseGold ? goldClasses : colorClasses[color];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium uppercase tracking-wider border',
        badgeClasses,
        sizeClasses[size],
        className
      )}
      title={season}
    >
      {/* Indicador de cor (círculo) */}
      <span
        className="w-2 h-2 rounded-full"
        style={{
          backgroundColor: canUseGold
            ? liturgicalColors.dourado
            : liturgicalColors[color],
        }}
      />

      {/* Texto da celebração */}
      {!colorOnly && (
        <span className="truncate max-w-[200px]">
          {season}
          {showFatimaIcon && isFatimaDay && ' 🙏'}
          {isParishPatron && ' ⭐'}
        </span>
      )}
    </span>
  );
}

/**
 * Componente simples que mostra apenas o círculo colorido
 */
export function LiturgicalColorDot({
  date,
  size = 'md',
  className,
}: {
  date?: Date;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const { color, canUseGold, season } = useLiturgicalColor(date);

  const dotSizes = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  };

  return (
    <span
      className={cn('inline-block rounded-full', dotSizes[size], className)}
      style={{
        backgroundColor: canUseGold
          ? liturgicalColors.dourado
          : liturgicalColors[color],
      }}
      title={season}
    />
  );
}

export default LiturgicalBadge;
