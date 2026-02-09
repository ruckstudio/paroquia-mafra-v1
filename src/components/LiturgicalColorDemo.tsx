/**
 * LiturgicalColorDemo - Seletor de data para explorar cores litúrgicas
 * Paróquia de Santo André - Mafra, Portugal
 */

import { useState, useMemo } from 'react';
import { calculateEasterDate } from '@/lib/liturgical/easter';
import { format } from 'date-fns';
import { pt } from 'date-fns/locale';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LiturgicalBadge } from '@/components/LiturgicalBadge';
import { useLiturgicalColor, liturgicalColors } from '@/hooks/useLiturgicalColor';
import type { LiturgicalColor } from '@/lib/liturgical/types';

const colorLabels: Record<LiturgicalColor, string> = {
  verde: 'Verde',
  roxo: 'Roxo',
  vermelho: 'Vermelho',
  branco: 'Branco',
  rosa: 'Rosa',
  azul: 'Azul Mariano',
};

const colorDescriptions: Record<LiturgicalColor, string> = {
  verde: 'Tempo Comum — esperança e crescimento na fé',
  roxo: 'Advento ou Quaresma — preparação e penitência',
  vermelho: 'Espírito Santo, mártires e Paixão do Senhor',
  branco: 'Páscoa, Natal e solenidades — alegria e pureza',
  rosa: 'Gaudete (Advento) ou Laetare (Quaresma) — alegria antecipada',
  azul: 'Festas de Nossa Senhora — tradição portuguesa',
};

export function LiturgicalColorDemo() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const { color, season, canUseGold, isFatimaDay, isParishPatron } = useLiturgicalColor(selectedDate);

  const displayColor = canUseGold ? liturgicalColors.dourado : liturgicalColors[color];

  const quickDates = useMemo(() => {
    const year = selectedDate.getFullYear();
    const easter = calculateEasterDate(year);
    const ashWednesday = new Date(easter);
    ashWednesday.setDate(easter.getDate() - 46);
    const pentecost = new Date(easter);
    pentecost.setDate(easter.getDate() + 49);
    return [
      { label: 'Natal', date: new Date(year, 11, 25) },
      { label: `Páscoa ${year}`, date: easter },
      { label: `4ª Cinzas ${year}`, date: ashWednesday },
      { label: 'Fátima (13 Mai)', date: new Date(year, 4, 13) },
      { label: 'Sto. André (30 Nov)', date: new Date(year, 10, 30) },
      { label: `Pentecostes ${year}`, date: pentecost },
    ];
  }, [selectedDate]);

  return (
    <Card className="border-accent/20 shadow-heritage overflow-hidden">
      <CardHeader className="bg-secondary/50 border-b border-border">
        <div className="flex items-center gap-3">
          <div
            className="w-5 h-5 rounded-full ring-2 ring-offset-2 ring-offset-background transition-colors duration-500"
            style={{ backgroundColor: displayColor }}
          />
          <CardTitle className="font-serif text-xl">Cores Litúrgicas</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {/* Date Picker */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <label className="text-sm font-medium text-muted-foreground whitespace-nowrap">
            Escolha uma data:
          </label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  'w-full sm:w-[280px] justify-start text-left font-normal',
                  !selectedDate && 'text-muted-foreground'
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {format(selectedDate, "d 'de' MMMM 'de' yyyy", { locale: pt })}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(d) => d && setSelectedDate(d)}
                initialFocus
                className={cn('p-3 pointer-events-auto')}
              />
            </PopoverContent>
          </Popover>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedDate(new Date())}
            className="text-accent hover:text-accent"
          >
            Hoje
          </Button>
        </div>

        {/* Result */}
        <div
          className="rounded-xl p-6 transition-colors duration-500 border"
          style={{
            backgroundColor: `${displayColor}10`,
            borderColor: `${displayColor}30`,
          }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
            <div
              className="w-12 h-12 rounded-full shadow-lg transition-colors duration-500 flex-shrink-0"
              style={{ backgroundColor: displayColor }}
            />
            <div className="flex-1">
              <h3 className="font-serif text-2xl font-semibold">{season}</h3>
              <p className="text-muted-foreground text-sm mt-1">
                {canUseGold ? 'Dourado (ou Branco)' : colorLabels[color]} — {colorDescriptions[color]}
              </p>
            </div>
            <LiturgicalBadge date={selectedDate} size="lg" />
          </div>

          {(isFatimaDay || isParishPatron) && (
            <div className="mt-3 pt-3 border-t text-sm" style={{ borderColor: `${displayColor}20` }}>
              {isFatimaDay && (
                <p className="text-muted-foreground">🙏 Dia de Nossa Senhora de Fátima — data especial para Portugal</p>
              )}
              {isParishPatron && (
                <p className="text-muted-foreground">⭐ Festa do Padroeiro — Santo André Apóstolo</p>
              )}
            </div>
          )}
        </div>

        {/* Quick date buttons */}
        <div>
          <p className="text-xs text-muted-foreground mb-3 uppercase tracking-wider font-medium">Datas importantes</p>
          <div className="flex flex-wrap gap-2">
            {quickDates.map(({ label, date }) => (
              <Button
                key={label}
                variant="outline"
                size="sm"
                onClick={() => setSelectedDate(date)}
                className="text-xs"
              >
                {label}
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default LiturgicalColorDemo;
