import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { pt } from "date-fns/locale";
import { CalendarIcon, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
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
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { CategoriaEvento, CATEGORIA_LABELS, Evento } from "@/hooks/useEventos";

const CATEGORIAS: CategoriaEvento[] = ["liturgica", "cultural", "social", "formacao", "jovens", "outro"];

const formSchema = z.object({
  titulo: z.string().min(1, "O título é obrigatório").max(200),
  descricao: z.string().max(2000).optional().nullable(),
  categoria: z.string().min(1, "Selecione uma categoria"),
  local: z.string().min(1, "O local é obrigatório").max(200),
  data_inicio: z.date({ required_error: "A data de início é obrigatória" }),
  data_fim: z.date().optional().nullable(),
  inscricao_necessaria: z.boolean(),
  limite_vagas: z.coerce.number().int().positive().optional().nullable(),
  imagem_url: z.string().url("URL inválido").optional().or(z.literal("")),
  publicado: z.boolean(),
});

export type EventoFormData = z.infer<typeof formSchema>;

interface EventoFormProps {
  evento?: Evento | null;
  onSubmit: (data: EventoFormData) => Promise<void>;
  isSubmitting: boolean;
}

export function EventoForm({ evento, onSubmit, isSubmitting }: EventoFormProps) {
  const form = useForm<EventoFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      titulo: evento?.titulo ?? "",
      descricao: evento?.descricao ?? "",
      categoria: evento?.categoria ?? "",
      local: evento?.local ?? "",
      data_inicio: evento?.data_inicio ? new Date(evento.data_inicio) : undefined,
      data_fim: evento?.data_fim ? new Date(evento.data_fim) : null,
      inscricao_necessaria: evento?.inscricao_necessaria ?? false,
      limite_vagas: evento?.limite_vagas ?? null,
      imagem_url: evento?.imagem_url ?? "",
      publicado: evento?.publicado ?? false,
    },
  });

  const inscricaoNecessaria = form.watch("inscricao_necessaria");

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {/* Main Content */}
        <Card>
          <CardContent className="pt-6 space-y-6">
            <FormField
              control={form.control}
              name="titulo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Título *</FormLabel>
                  <FormControl>
                    <Input placeholder="Nome do evento" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="descricao"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descrição</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Descreva o evento..."
                      className="min-h-[120px] resize-y"
                      {...field}
                      value={field.value ?? ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid gap-6 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="categoria"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Categoria *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione a categoria" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {CATEGORIAS.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {CATEGORIA_LABELS[cat]}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="local"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Local *</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input placeholder="Local do evento" className="pl-9" {...field} />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        {/* Dates */}
        <Card>
          <CardContent className="pt-6 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="data_inicio"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Data de início *</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value
                              ? format(field.value, "PPP", { locale: pt })
                              : "Selecione a data"}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          initialFocus
                          locale={pt}
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="data_fim"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Data de fim</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value
                              ? format(field.value, "PPP", { locale: pt })
                              : "Sem data de fim"}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value ?? undefined}
                          onSelect={field.onChange}
                          initialFocus
                          locale={pt}
                        />
                        {field.value && (
                          <div className="border-t p-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="w-full"
                              onClick={() => field.onChange(null)}
                            >
                              Remover data
                            </Button>
                          </div>
                        )}
                      </PopoverContent>
                    </Popover>
                    <FormDescription>Opcional. Para eventos de vários dias.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        {/* Settings */}
        <Card>
          <CardContent className="pt-6 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="inscricao_necessaria"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Inscrição necessária</FormLabel>
                    <div className="flex items-center gap-3 rounded-md border p-3">
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <span className="text-sm">
                        {field.value ? "Sim, requer inscrição" : "Não, entrada livre"}
                      </span>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {inscricaoNecessaria && (
                <FormField
                  control={form.control}
                  name="limite_vagas"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Limite de vagas</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          min={1}
                          placeholder="Sem limite"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(e.target.value ? Number(e.target.value) : null)
                          }
                        />
                      </FormControl>
                      <FormDescription>Deixe vazio para vagas ilimitadas.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}

              <FormField
                control={form.control}
                name="publicado"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Publicar</FormLabel>
                    <div className="flex items-center gap-3 rounded-md border p-3">
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <div className="flex-1">
                        <span className="text-sm font-medium">
                          {field.value ? "Publicado" : "Rascunho"}
                        </span>
                        <p className="text-xs text-muted-foreground">
                          {field.value
                            ? "O evento está visível no site."
                            : "O evento não está visível no site."}
                        </p>
                      </div>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="imagem_url"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>URL da imagem</FormLabel>
                  <FormControl>
                    <Input placeholder="https://..." {...field} />
                  </FormControl>
                  <FormDescription>URL de uma imagem para o evento (opcional).</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" asChild>
            <a href="/admin/eventos">Cancelar</a>
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "A guardar..." : evento ? "Guardar alterações" : "Criar evento"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
