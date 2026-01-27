import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { pt } from "date-fns/locale";
import {
  CalendarIcon,
  User,
  Mail,
  Phone,
  MapPin,
  Heart,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import SimplePageHero from "@/components/SimplePageHero";

const formSchema = z.object({
  // Dados do Noivo
  nome_noivo: z.string().min(2, "Nome deve ter pelo menos 2 caracteres").max(100),
  data_nascimento_noivo: z.date({ required_error: "Selecione a data de nascimento" }),
  estado_civil_noivo: z.string().min(1, "Selecione o estado civil"),
  batizado_noivo: z.boolean(),
  // Dados da Noiva
  nome_noiva: z.string().min(2, "Nome deve ter pelo menos 2 caracteres").max(100),
  data_nascimento_noiva: z.date({ required_error: "Selecione a data de nascimento" }),
  estado_civil_noiva: z.string().min(1, "Selecione o estado civil"),
  batizada_noiva: z.boolean(),
  // Contacto
  email: z.string().email("Email inválido").max(255),
  telefone_noivo: z.string().min(9, "Telefone inválido").max(20),
  telefone_noiva: z.string().min(9, "Telefone inválido").max(20),
  morada: z.string().min(5, "Morada deve ter pelo menos 5 caracteres").max(200),
  // Data pretendida
  data_pretendida: z.date({ required_error: "Selecione a data pretendida" }),
  // Observações
  observacoes: z.string().max(500).optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function PedidoCasamento() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nome_noivo: "",
      estado_civil_noivo: "solteiro",
      batizado_noivo: false,
      nome_noiva: "",
      estado_civil_noiva: "solteira",
      batizada_noiva: false,
      email: "",
      telefone_noivo: "",
      telefone_noiva: "",
      morada: "",
      observacoes: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      // Generate order number
      const numeroPedido = `CAS-${Date.now().toString(36).toUpperCase()}`;

      const { error } = await supabase.from("pedidos_sacramentos").insert({
        tipo: "casamento",
        numero_pedido: numeroPedido,
        data_pretendida: data.data_pretendida.toISOString().split("T")[0],
        dados: {
          // Noivo
          nome_noivo: data.nome_noivo,
          data_nascimento_noivo: data.data_nascimento_noivo.toISOString().split("T")[0],
          estado_civil_noivo: data.estado_civil_noivo,
          batizado_noivo: data.batizado_noivo,
          telefone_noivo: data.telefone_noivo,
          // Noiva
          nome_noiva: data.nome_noiva,
          data_nascimento_noiva: data.data_nascimento_noiva.toISOString().split("T")[0],
          estado_civil_noiva: data.estado_civil_noiva,
          batizada_noiva: data.batizada_noiva,
          telefone_noiva: data.telefone_noiva,
          // Comum
          email: data.email,
          morada: data.morada,
          data_casamento_pretendida: data.data_pretendida.toISOString().split("T")[0],
          observacoes: data.observacoes || null,
        },
      });

      if (error) throw error;

      setIsSuccess(true);
      toast({
        title: "Pedido enviado com sucesso!",
        description: `O seu número de pedido é: ${numeroPedido}`,
      });
    } catch (error: any) {
      toast({
        title: "Erro ao enviar pedido",
        description: error.message || "Tente novamente mais tarde.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <>
        <SimplePageHero
          title="Pedido de Casamento"
          subtitle="Sacramento do Matrimónio"
          breadcrumbs={[
            { label: "Sacramentos", href: "/sacramentos" },
            { label: "Casamento" },
          ]}
        />
        <div className="container mx-auto max-w-2xl px-4 py-12">
          <Card className="text-center">
            <CardContent className="pt-8 pb-8">
              <CheckCircle className="mx-auto h-16 w-16 text-primary" />
              <h2 className="mt-6 font-serif text-2xl font-semibold">
                Pedido Enviado com Sucesso!
              </h2>
              <p className="mt-4 text-muted-foreground">
                O vosso pedido de casamento foi recebido. A secretaria paroquial entrará em
                contacto convosco para agendar uma reunião de preparação matrimonial.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                A preparação para o matrimónio deve iniciar-se com pelo menos 6 meses de
                antecedência.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Button variant="outline" onClick={() => navigate("/")}>
                  Voltar à Página Inicial
                </Button>
                <Button onClick={() => setIsSuccess(false)}>
                  Fazer Novo Pedido
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </>
    );
  }

  return (
    <>
      <SimplePageHero
        title="Pedido de Casamento"
        subtitle="Preencha o formulário para solicitar o sacramento do Matrimónio"
        breadcrumbs={[
          { label: "Sacramentos", href: "/sacramentos" },
          { label: "Casamento" },
        ]}
      />

      <div className="container mx-auto max-w-3xl px-4 py-12">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* Dados do Noivo */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Dados do Noivo
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="nome_noivo"
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
                      <FormLabel>Nome Completo *</FormLabel>
                      <FormControl>
                        <Input placeholder="Nome completo do noivo" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="data_nascimento_noivo"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Data de Nascimento *</FormLabel>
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
                                : "Selecionar data"}
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date > new Date()}
                            initialFocus
                            locale={pt}
                            captionLayout="dropdown-buttons"
                            fromYear={1940}
                            toYear={new Date().getFullYear() - 16}
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="telefone_noivo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Telefone *</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type="tel"
                            placeholder="912 345 678"
                            className="pl-9"
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="batizado_noivo"
                  render={({ field }) => (
                    <FormItem className="flex items-center gap-3 rounded-md border p-3 sm:col-span-2">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="flex-1">
                        <FormLabel className="cursor-pointer">
                          O noivo é batizado na Igreja Católica
                        </FormLabel>
                      </div>
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Dados da Noiva */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Dados da Noiva
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="nome_noiva"
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
                      <FormLabel>Nome Completo *</FormLabel>
                      <FormControl>
                        <Input placeholder="Nome completo da noiva" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="data_nascimento_noiva"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Data de Nascimento *</FormLabel>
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
                                : "Selecionar data"}
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date > new Date()}
                            initialFocus
                            locale={pt}
                            captionLayout="dropdown-buttons"
                            fromYear={1940}
                            toYear={new Date().getFullYear() - 16}
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="telefone_noiva"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Telefone *</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type="tel"
                            placeholder="912 345 678"
                            className="pl-9"
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="batizada_noiva"
                  render={({ field }) => (
                    <FormItem className="flex items-center gap-3 rounded-md border p-3 sm:col-span-2">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="flex-1">
                        <FormLabel className="cursor-pointer">
                          A noiva é batizada na Igreja Católica
                        </FormLabel>
                      </div>
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Contacto */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" />
                  Dados de Contacto
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email de Contacto *</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type="email"
                            placeholder="email@exemplo.com"
                            className="pl-9"
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormDescription>
                        Email principal para comunicações sobre o vosso casamento
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="morada"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Morada *</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Textarea
                            placeholder="Rua, número, código postal, localidade"
                            className="min-h-[80px] pl-9"
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Data Pretendida e Observações */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-primary" />
                  Sobre a Cerimónia
                </CardTitle>
                <CardDescription>
                  A preparação matrimonial deve iniciar-se com pelo menos 6 meses de
                  antecedência
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <FormField
                  control={form.control}
                  name="data_pretendida"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Data Pretendida para o Casamento *</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full sm:w-[280px] justify-start text-left font-normal",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {field.value
                                ? format(field.value, "PPP", { locale: pt })
                                : "Selecionar data"}
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => {
                              const sixMonthsFromNow = new Date();
                              sixMonthsFromNow.setMonth(sixMonthsFromNow.getMonth() + 6);
                              return date < sixMonthsFromNow;
                            }}
                            initialFocus
                            locale={pt}
                          />
                        </PopoverContent>
                      </Popover>
                      <FormDescription>
                        A confirmação depende da disponibilidade da igreja.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="observacoes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Observações (opcional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Informações adicionais, preferências de horário, ou pedidos especiais..."
                          className="min-h-[100px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Submit */}
            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => navigate(-1)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isSubmitting} size="lg">
                {isSubmitting ? "A enviar..." : "Enviar Pedido"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </>
  );
}
