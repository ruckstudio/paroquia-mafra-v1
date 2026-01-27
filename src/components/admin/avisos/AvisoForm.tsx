import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { pt } from "date-fns/locale";
import { CalendarIcon, Link as LinkIcon, Bell, AlertTriangle, Info } from "lucide-react";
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
import { TipoAviso, TIPO_LABELS, TIPO_COLORS, Aviso } from "@/hooks/useAvisos";

const formSchema = z.object({
  titulo: z.string().min(1, "Insira o título do aviso").max(150, "Máximo 150 caracteres"),
  conteudo: z.string().max(1000, "Máximo 1000 caracteres").optional().nullable(),
  tipo: z.enum(["urgente", "importante", "informativo"]),
  link_url: z.string().url("URL inválido").optional().or(z.literal("")),
  data_expiracao: z.date().optional().nullable(),
  ativo: z.boolean(),
});

export type AvisoFormData = z.infer<typeof formSchema>;

interface AvisoFormProps {
  aviso?: Aviso | null;
  onSubmit: (data: AvisoFormData) => Promise<void>;
  isSubmitting: boolean;
}

const tipoIcons = {
  urgente: AlertTriangle,
  importante: Bell,
  informativo: Info,
};

export function AvisoForm({ aviso, onSubmit, isSubmitting }: AvisoFormProps) {
  const form = useForm<AvisoFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      titulo: aviso?.titulo ?? "",
      conteudo: aviso?.conteudo ?? "",
      tipo: (aviso?.tipo as TipoAviso) ?? "informativo",
      link_url: aviso?.link_url ?? "",
      data_expiracao: aviso?.data_expiracao ? new Date(aviso.data_expiracao) : null,
      ativo: aviso?.ativo ?? true,
    },
  });

  const tipoValue = form.watch("tipo");
  const tipoColor = TIPO_COLORS[tipoValue as TipoAviso];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {/* Main Content Card */}
        <Card>
          <CardContent className="pt-6 space-y-6">
            {/* Título */}
            <FormField
              control={form.control}
              name="titulo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Título *</FormLabel>
                  <FormControl>
                    <Input placeholder="Ex: Inscrições abertas para Catequese" {...field} />
                  </FormControl>
                  <FormDescription>
                    Um título claro e conciso para o aviso.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Conteúdo */}
            <FormField
              control={form.control}
              name="conteudo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Conteúdo</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Descrição detalhada do aviso..."
                      className="min-h-[120px] resize-y"
                      {...field}
                      value={field.value ?? ""}
                    />
                  </FormControl>
                  <FormDescription>
                    Informações adicionais sobre o aviso. (opcional)
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Tipo e Link */}
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="tipo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className={cn(tipoColor.border)}>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {(["urgente", "importante", "informativo"] as TipoAviso[]).map(
                          (tipo) => {
                            const Icon = tipoIcons[tipo];
                            const color = TIPO_COLORS[tipo];
                            return (
                              <SelectItem key={tipo} value={tipo}>
                                <span className={`flex items-center gap-2 ${color.text}`}>
                                  <Icon className="h-4 w-4" />
                                  {TIPO_LABELS[tipo]}
                                </span>
                              </SelectItem>
                            );
                          }
                        )}
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Define a prioridade visual do aviso.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="link_url"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Link (opcional)</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <LinkIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          placeholder="https://..."
                          className="pl-9"
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormDescription>
                      Link para mais informações.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        {/* Settings Card */}
        <Card>
          <CardContent className="pt-6 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Data de Expiração */}
              <FormField
                control={form.control}
                name="data_expiracao"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Data de Expiração</FormLabel>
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
                              : "Sem data de expiração"}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value ?? undefined}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date()}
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
                    <FormDescription>
                      O aviso será ocultado automaticamente após esta data.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Ativo */}
              <FormField
                control={form.control}
                name="ativo"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Estado</FormLabel>
                    <div className="flex items-center gap-3 rounded-md border p-3">
                      <FormControl>
                        <Switch checked={field.value} onCheckedChange={field.onChange} />
                      </FormControl>
                      <div className="flex-1">
                        <span className="text-sm font-medium">
                          {field.value ? "Ativo" : "Inativo"}
                        </span>
                        <p className="text-xs text-muted-foreground">
                          {field.value
                            ? "O aviso está visível no site"
                            : "O aviso está oculto"}
                        </p>
                      </div>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" asChild>
            <a href="/admin/avisos">Cancelar</a>
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "A guardar..." : aviso ? "Guardar Alterações" : "Criar Aviso"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
