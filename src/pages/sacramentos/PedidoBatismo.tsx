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
  Baby,
  Users,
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
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import SimplePageHero from "@/components/SimplePageHero";

const formSchema = z.object({
  // Dados da Criança
  nome_crianca: z.string().min(2, "Nome deve ter pelo menos 2 caracteres").max(100),
  data_nascimento_crianca: z.date({ required_error: "Selecione a data de nascimento" }),
  // Dados dos Pais
  nome_pai: z.string().min(2, "Nome deve ter pelo menos 2 caracteres").max(100),
  nome_mae: z.string().min(2, "Nome deve ter pelo menos 2 caracteres").max(100),
  // Dados dos Padrinhos
  nome_padrinho: z.string().min(2, "Nome deve ter pelo menos 2 caracteres").max(100),
  nome_madrinha: z.string().min(2, "Nome deve ter pelo menos 2 caracteres").max(100),
  // Contacto
  email: z.string().email("Email inválido").max(255),
  telefone: z.string().min(9, "Telefone inválido").max(20),
  morada: z.string().min(5, "Morada deve ter pelo menos 5 caracteres").max(200),
  // Data pretendida
  data_pretendida: z.date().optional(),
  // Observações
  observacoes: z.string().max(500).optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function PedidoBatismo() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nome_crianca: "",
      nome_pai: "",
      nome_mae: "",
      nome_padrinho: "",
      nome_madrinha: "",
      email: "",
      telefone: "",
      morada: "",
      observacoes: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      // Generate order number
      const numeroPedido = `BAT-${Date.now().toString(36).toUpperCase()}`;

      const { error } = await supabase.from("pedidos_sacramentos").insert({
        tipo: "batismo",
        numero_pedido: numeroPedido,
        data_pretendida: data.data_pretendida?.toISOString().split("T")[0] || null,
        dados: {
          nome_crianca: data.nome_crianca,
          data_nascimento_crianca: data.data_nascimento_crianca.toISOString().split("T")[0],
          nome_pai: data.nome_pai,
          nome_mae: data.nome_mae,
          nome_padrinho: data.nome_padrinho,
          nome_madrinha: data.nome_madrinha,
          email: data.email,
          telefone: data.telefone,
          morada: data.morada,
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
          title="Pedido de Batismo"
          subtitle="Sacramento da iniciação cristã"
          breadcrumbs={[
            { label: "Sacramentos", href: "/sacramentos" },
            { label: "Batismo" },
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
                O seu pedido de batismo foi recebido. A secretaria paroquial entrará em
                contacto consigo brevemente para agendar a preparação e a cerimónia.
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
        title="Pedido de Batismo"
        subtitle="Preencha o formulário para solicitar o sacramento do Batismo"
        breadcrumbs={[
          { label: "Sacramentos", href: "/sacramentos" },
          { label: "Batismo" },
        ]}
      />

      <div className="container mx-auto max-w-3xl px-4 py-12">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/* Dados da Criança */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Baby className="h-5 w-5 text-primary" />
                  Dados da Criança
                </CardTitle>
                <CardDescription>
                  Informações sobre a criança a ser batizada
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="nome_crianca"
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
                      <FormLabel>Nome Completo *</FormLabel>
                      <FormControl>
                        <Input placeholder="Nome completo da criança" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="data_nascimento_crianca"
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
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Dados dos Pais */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Dados dos Pais
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="nome_pai"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome do Pai *</FormLabel>
                      <FormControl>
                        <Input placeholder="Nome completo do pai" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="nome_mae"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome da Mãe *</FormLabel>
                      <FormControl>
                        <Input placeholder="Nome completo da mãe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            {/* Dados dos Padrinhos */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Dados dos Padrinhos
                </CardTitle>
                <CardDescription>
                  Os padrinhos devem ser católicos praticantes e ter recebido os
                  sacramentos de Batismo, Eucaristia e Confirmação
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="nome_padrinho"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome do Padrinho *</FormLabel>
                      <FormControl>
                        <Input placeholder="Nome completo do padrinho" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="nome_madrinha"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome da Madrinha *</FormLabel>
                      <FormControl>
                        <Input placeholder="Nome completo da madrinha" {...field} />
                      </FormControl>
                      <FormMessage />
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
              <CardContent className="grid gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email *</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type="email"
                            placeholder="seu@email.com"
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
                  name="telefone"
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
                  name="morada"
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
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
                  <CalendarIcon className="h-5 w-5 text-primary" />
                  Preferências
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6">
                <FormField
                  control={form.control}
                  name="data_pretendida"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>Data Pretendida (opcional)</FormLabel>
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
                                : "Selecionar data preferida"}
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date < new Date()}
                            initialFocus
                            locale={pt}
                          />
                        </PopoverContent>
                      </Popover>
                      <FormDescription>
                        Indique uma data preferida. A confirmação depende da disponibilidade.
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
                          placeholder="Informações adicionais ou pedidos especiais..."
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
