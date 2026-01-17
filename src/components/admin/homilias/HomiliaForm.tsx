import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format, addDays, nextSunday, getDay } from "date-fns";
import { pt } from "date-fns/locale";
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

const TEMPOS_LITURGICOS = [
  { value: "advento", label: "Advento" },
  { value: "natal", label: "Natal" },
  { value: "quaresma", label: "Quaresma" },
  { value: "pascoa", label: "Páscoa" },
  { value: "tempo_comum", label: "Tempo Comum" },
];

const formSchema = z.object({
  data: z.date({ required_error: "Selecione a data da celebração" }),
  evangelho_referencia: z.string().min(1, "Insira a referência do Evangelho"),
  titulo: z.string().min(1, "Insira o título da homilia"),
  tempo_liturgico: z.string().min(1, "Selecione o tempo litúrgico"),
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
  // If it's Sunday, return today; otherwise, return next Sunday
  return dayOfWeek === 0 ? today : nextSunday(today);
}

function detectTempoLiturgico(date: Date): string {
  const month = date.getMonth() + 1; // 1-12
  const day = date.getDate();

  // Simplified detection - in production, would use a liturgical calendar API
  // Advent: approximately 4 Sundays before Christmas (late Nov - Dec 24)
  if ((month === 11 && day >= 27) || (month === 12 && day <= 24)) {
    return "advento";
  }
  // Christmas: Dec 25 - first Sunday after Jan 6
  if ((month === 12 && day >= 25) || (month === 1 && day <= 12)) {
    return "natal";
  }
  // Lent: roughly Feb-Mar (40 days before Easter, varies)
  if (month === 2 && day >= 14) return "quaresma";
  if (month === 3 && day <= 31) return "quaresma";
  // Easter: roughly Apr-May
  if (month === 4 || (month === 5 && day <= 31)) {
    return "pascoa";
  }

  return "tempo_comum";
}

function generateTitle(date: Date, tempoLiturgico: string): string {
  const tempoLabel = TEMPOS_LITURGICOS.find(t => t.value === tempoLiturgico)?.label || "";
  const formattedDate = format(date, "d 'de' MMMM", { locale: pt });
  return `Homilia - ${tempoLabel} - ${formattedDate}`;
}

export function HomiliaForm({
  onSubmit,
  isSubmitting,
  defaultValues,
  audioUrl,
}: HomiliaFormProps) {
  const defaultDate = defaultValues?.data
    ? new Date(defaultValues.data)
    : getDefaultDate();

  const form = useForm<HomiliaFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      data: defaultDate,
      evangelho_referencia: defaultValues?.evangelho_referencia || "",
      titulo: defaultValues?.titulo || generateTitle(defaultDate, detectTempoLiturgico(defaultDate)),
      tempo_liturgico: defaultValues?.tempo_liturgico || detectTempoLiturgico(defaultDate),
      evangelho_texto: defaultValues?.evangelho_texto || "",
      tags: defaultValues?.tags?.join(", ") || "",
      transcricao: defaultValues?.transcricao || "",
    },
  });

  const watchDate = form.watch("data");

  // Auto-update tempo liturgico and title when date changes
  const handleDateChange = (date: Date | undefined) => {
    if (!date) return;
    const tempo = detectTempoLiturgico(date);
    form.setValue("tempo_liturgico", tempo);
    // Only auto-update title if it hasn't been manually edited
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
                <FormLabel>Data da Celebração *</FormLabel>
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
                          format(field.value, "PPP", { locale: pt })
                        ) : (
                          <span>Selecione a data</span>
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
                      locale={pt}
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
                <FormLabel>Tempo Litúrgico *</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tempo litúrgico" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {TEMPOS_LITURGICOS.map((tempo) => (
                      <SelectItem key={tempo.value} value={tempo.value}>
                        {tempo.label}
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
              <FormLabel>Referência do Evangelho *</FormLabel>
              <FormControl>
                <Input placeholder="Ex: Mt 11,2-11" {...field} />
              </FormControl>
              <FormDescription>
                Formato: Abreviatura do livro, capítulo e versículos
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
              <FormLabel>Título *</FormLabel>
              <FormControl>
                <Input placeholder="Título da homilia" {...field} />
              </FormControl>
              <FormDescription>
                O título é gerado automaticamente, mas pode ser editado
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
              <FormLabel>Texto do Evangelho</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Cole aqui o texto do Evangelho (opcional)"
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
              <FormLabel>Tags</FormLabel>
              <FormControl>
                <Input
                  placeholder="Ex: esperança, conversão, advento"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Separe as tags por vírgulas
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
              <FormLabel>Transcrição</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Transcrição da homilia (opcional)"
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
            Guardar Rascunho
          </Button>
          <Button
            type="button"
            onClick={handleSubmitPublish}
            disabled={isSubmitting || !audioUrl}
          >
            {isSubmitting ? "A guardar..." : "Publicar"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
