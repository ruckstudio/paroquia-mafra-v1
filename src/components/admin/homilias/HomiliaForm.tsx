import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format, nextSunday, getDay } from "date-fns";
import { pt, enUS } from "date-fns/locale";
import { useTranslation } from "react-i18next";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Homilia } from "@/hooks/useHomilias";
import { useLiturgicalColor } from "@/hooks/useLiturgicalColor";
import { calculateLiturgicalColorPure } from "@/lib/liturgical/calculator";

const TEMPOS_LITURGICOS_KEYS = ["advento", "natal", "quaresma", "pascoa", "tempo_comum"] as const;

const formSchema = z.object({
  data: z.date({ required_error: "validation:required" }),
  evangelho_referencia: z.string().min(1, "validation:required"),
  titulo: z.string().min(1, "validation:required"),
  tempo_liturgico: z.string().min(1, "validation:required"),
  evangelho_texto: z.string().optional(),
  tags: z.string().optional(),
  transcricao: z.string().optional(),
});

export type HomiliaFormData = z.infer<typeof formSchema>;

interface HomiliaFormProps {
  onSubmit: (data: HomiliaFormData, publicar: boolean) => void;
  isSubmitting: boolean;
  defaultValues?: Partial<Homilia>;
  audioUrl?: string;
}

function getDefaultDate(): Date {
  const today = new Date();
  const dayOfWeek = getDay(today);
  return dayOfWeek === 0 ? today : nextSunday(today);
}

/**
 * Mapeia o season do useLiturgicalColor para as chaves usadas no formulário
 */
function mapSeasonToKey(season: string): string {
  const seasonLower = season.toLowerCase();
  
  if (seasonLower.includes('advento')) return 'advento';
  if (seasonLower.includes('natal') || seasonLower.includes('epifania') || seasonLower.includes('sagrada família')) return 'natal';
  if (seasonLower.includes('quaresma') || seasonLower.includes('laetare')) return 'quaresma';
  if (seasonLower.includes('pascal') || seasonLower.includes('páscoa') || seasonLower.includes('pentecostes') || seasonLower.includes('ascensão') || seasonLower.includes('trindade')) return 'pascoa';
  
  return 'tempo_comum';
}

export function HomiliaForm({
  onSubmit,
  isSubmitting,
  defaultValues,
  audioUrl,
}: HomiliaFormProps) {
  const { t, i18n } = useTranslation("admin");
  const dateLocale = i18n.language === "pt-PT" ? pt : enUS;

  // Detect initial liturgical season
  const defaultDate = defaultValues?.data
    ? new Date(defaultValues.data)
    : getDefaultDate();
  
  // Use hook para o valor inicial
  const { season: initialSeason } = useLiturgicalColor(defaultDate);
  const initialTempo = mapSeasonToKey(initialSeason);

  const generateTitle = (date: Date, tempoLiturgico: string): string => {
    const tempoLabel = t(`homilias.seasons.${tempoLiturgico}`, tempoLiturgico);
    const formattedDate = format(date, "d 'de' MMMM", { locale: dateLocale });
    return `Homilia - ${tempoLabel} - ${formattedDate}`;
  };

  const form = useForm<HomiliaFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      data: defaultDate,
      evangelho_referencia: defaultValues?.evangelho_referencia || "",
      titulo: defaultValues?.titulo || generateTitle(defaultDate, initialTempo),
      tempo_liturgico: defaultValues?.tempo_liturgico || initialTempo,
      evangelho_texto: defaultValues?.evangelho_texto || "",
      tags: defaultValues?.tags?.join(", ") || "",
      transcricao: defaultValues?.transcricao || "",
    },
  });

  const handleDateChange = (date: Date | undefined) => {
    if (!date) return;
    // Use função pura (não hook) para callbacks
    const { season } = calculateLiturgicalColorPure(date);
    const tempo = mapSeasonToKey(season);
    form.setValue("tempo_liturgico", tempo);
    const currentTitle = form.getValues("titulo");
    if (currentTitle.startsWith("Homilia -")) {
      form.setValue("titulo", generateTitle(date, tempo));
    }
  };

  const handleSubmitDraft = () => {
    form.handleSubmit((data) => onSubmit(data, false))();
  };

  const handleSubmitPublish = () => {
    form.handleSubmit((data) => onSubmit(data, true))();
  };

  return (
    <Form {...form}>
      <form className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Data da Celebração */}
          <FormField
            control={form.control}
            name="data"
            render={({ field }) => (
              <FormItem className="flex flex-col">
                <FormLabel>{t("homilias.form.date")} *</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full pl-3 text-left font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value ? (
                          format(field.value, "PPP", { locale: dateLocale })
                        ) : (
                          <span>{t("homilias.form.selectDate")}</span>
                        )}
                        <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={field.value}
                      onSelect={(date) => {
                        field.onChange(date);
                        handleDateChange(date);
                      }}
                      locale={dateLocale}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Tempo Litúrgico */}
          <FormField
            control={form.control}
            name="tempo_liturgico"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("homilias.form.liturgicalSeason")} *</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder={t("homilias.form.selectSeason")} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {TEMPOS_LITURGICOS_KEYS.map((tempo) => (
                      <SelectItem key={tempo} value={tempo}>
                        {t(`homilias.seasons.${tempo}`)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Referência do Evangelho */}
        <FormField
          control={form.control}
          name="evangelho_referencia"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("homilias.form.gospelRef")} *</FormLabel>
              <FormControl>
                <Input placeholder={t("homilias.form.gospelRefPlaceholder")} {...field} />
              </FormControl>
              <FormDescription>
                {t("homilias.form.gospelRefDescription")}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Título */}
        <FormField
          control={form.control}
          name="titulo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("homilias.form.title")} *</FormLabel>
              <FormControl>
                <Input placeholder={t("homilias.form.titlePlaceholder")} {...field} />
              </FormControl>
              <FormDescription>
                {t("homilias.form.titleDescription")}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Texto do Evangelho */}
        <FormField
          control={form.control}
          name="evangelho_texto"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("homilias.form.gospelText")}</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={t("homilias.form.gospelTextPlaceholder")}
                  className="min-h-[100px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Tags */}
        <FormField
          control={form.control}
          name="tags"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("homilias.form.tags")}</FormLabel>
              <FormControl>
                <Input
                  placeholder={t("homilias.form.tagsPlaceholder")}
                  {...field}
                />
              </FormControl>
              <FormDescription>
                {t("homilias.form.tagsDescription")}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Transcrição */}
        <FormField
          control={form.control}
          name="transcricao"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("homilias.form.transcription")}</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={t("homilias.form.transcriptionPlaceholder")}
                  className="min-h-[200px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Action Buttons */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={handleSubmitDraft}
            disabled={isSubmitting || !audioUrl}
          >
            {t("homilias.actions.saveDraft")}
          </Button>
          <Button
            type="button"
            onClick={handleSubmitPublish}
            disabled={isSubmitting || !audioUrl}
          >
            {isSubmitting ? t("common.saving") : t("homilias.actions.publish")}
          </Button>
        </div>
      </form>
    </Form>
  );
}
