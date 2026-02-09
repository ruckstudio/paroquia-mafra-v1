import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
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
import { Card, CardContent } from "@/components/ui/card";
import { Horario, TIPO_LABELS, TipoHorario, DIAS_SEMANA } from "@/hooks/useHorarios";

const TIPOS: TipoHorario[] = ["dominical", "ferial", "especial"];

const formSchema = z.object({
  tipo: z.enum(["dominical", "ferial", "especial"], {
    required_error: "Selecione o tipo de horário",
  }),
  dia_semana: z.coerce.number().int().min(0).max(6, "Dia da semana inválido"),
  hora: z.string().min(1, "A hora é obrigatória").regex(/^\d{2}:\d{2}$/, "Formato HH:MM"),
  local: z.string().min(1, "O local é obrigatório").max(200),
  observacao: z.string().max(500).optional().or(z.literal("")),
  ativo: z.boolean(),
});

export type HorarioFormData = z.infer<typeof formSchema>;

interface HorarioFormProps {
  horario?: Horario | null;
  onSubmit: (data: HorarioFormData) => Promise<void>;
  isSubmitting: boolean;
}

export function HorarioForm({ horario, onSubmit, isSubmitting }: HorarioFormProps) {
  const form = useForm<HorarioFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      tipo: (horario?.tipo as TipoHorario) ?? "dominical",
      dia_semana: horario?.dia_semana ?? 0,
      hora: horario?.hora?.slice(0, 5) ?? "",
      local: horario?.local ?? "",
      observacao: horario?.observacao ?? "",
      ativo: horario?.ativo ?? true,
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardContent className="pt-6 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="tipo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tipo *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o tipo" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {TIPOS.map((tipo) => (
                          <SelectItem key={tipo} value={tipo}>
                            {TIPO_LABELS[tipo]}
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
                name="dia_semana"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dia da semana *</FormLabel>
                    <Select
                      onValueChange={(v) => field.onChange(Number(v))}
                      defaultValue={String(field.value)}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o dia" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.entries(DIAS_SEMANA).map(([value, label]) => (
                          <SelectItem key={value} value={value}>
                            {label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="hora"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hora *</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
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
                      <Input placeholder="Ex: Igreja Matriz" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="observacao"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Observação</FormLabel>
                  <FormControl>
                    <Input placeholder="Notas adicionais (opcional)" {...field} />
                  </FormControl>
                  <FormDescription>Máximo 500 caracteres.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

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
                          ? "O horário está visível no site."
                          : "O horário não está visível no site."}
                      </p>
                    </div>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" asChild>
            <a href="/admin/horarios">Cancelar</a>
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "A guardar..." : horario ? "Guardar alterações" : "Criar horário"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
