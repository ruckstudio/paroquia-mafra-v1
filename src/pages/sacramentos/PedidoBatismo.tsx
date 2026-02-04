import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { pt, enUS } from "date-fns/locale";
import { useTranslation } from "react-i18next";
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

export default function PedidoBatismo() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t, i18n } = useTranslation("sacraments");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const dateLocale = i18n.language.startsWith("pt") ? pt : enUS;

  const formSchema = z.object({
    nome_crianca: z.string().min(2, t("validation.nameMin")).max(100),
    data_nascimento_crianca: z.date({ required_error: t("validation.dateRequired") }),
    nome_pai: z.string().min(2, t("validation.nameMin")).max(100),
    nome_mae: z.string().min(2, t("validation.nameMin")).max(100),
    nome_padrinho: z.string().min(2, t("validation.nameMin")).max(100),
    nome_madrinha: z.string().min(2, t("validation.nameMin")).max(100),
    email: z.string().email(t("validation.emailInvalid")).max(255),
    telefone: z.string().min(9, t("validation.phoneInvalid")).max(20),
    morada: z.string().min(5, t("validation.addressMin")).max(200),
    data_pretendida: z.date().optional(),
    observacoes: z.string().max(500).optional(),
  });

  type FormData = z.infer<typeof formSchema>;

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

      setOrderNumber(numeroPedido);
      setIsSuccess(true);
      toast({
        title: t("baptism.toast.success"),
        description: t("baptism.success.orderNumber", { number: numeroPedido }),
      });
    } catch (error: any) {
      toast({
        title: t("baptism.toast.error"),
        description: error.message || t("baptism.toast.errorDescription"),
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
          title={t("baptism.title")}
          subtitle={t("baptism.successSubtitle")}
          breadcrumbs={[
            { label: t("baptism.breadcrumbs.sacraments"), href: "/sacramentos" },
            { label: t("baptism.breadcrumbs.baptism") },
          ]}
        />
        <div className="container mx-auto max-w-2xl px-4 py-12">
          <Card className="text-center">
            <CardContent className="pt-8 pb-8">
              <CheckCircle className="mx-auto h-16 w-16 text-primary" />
              <h2 className="mt-6 font-serif text-2xl font-semibold">
                {t("baptism.success.title")}
              </h2>
              <p className="mt-4 text-muted-foreground">
                {t("baptism.success.message")}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Button variant="outline" onClick={() => navigate("/")}>
                  {t("baptism.buttons.backHome")}
                </Button>
                <Button onClick={() => setIsSuccess(false)}>
                  {t("baptism.buttons.newRequest")}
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
        title={t("baptism.title")}
        subtitle={t("baptism.subtitle")}
        breadcrumbs={[
          { label: t("baptism.breadcrumbs.sacraments"), href: "/sacramentos" },
          { label: t("baptism.breadcrumbs.baptism") },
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
                  {t("baptism.sections.child.title")}
                </CardTitle>
                <CardDescription>
                  {t("baptism.sections.child.description")}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="nome_crianca"
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
                      <FormLabel>{t("baptism.fields.childName")} *</FormLabel>
                      <FormControl>
                        <Input placeholder={t("baptism.fields.childNamePlaceholder")} {...field} />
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
                      <FormLabel>{t("baptism.fields.birthDate")} *</FormLabel>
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
                                ? format(field.value, "PPP", { locale: dateLocale })
                                : t("baptism.fields.selectDate")}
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
                            locale={dateLocale}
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
                  {t("baptism.sections.parents.title")}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="nome_pai"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("baptism.fields.fatherName")} *</FormLabel>
                      <FormControl>
                        <Input placeholder={t("baptism.fields.fatherNamePlaceholder")} {...field} />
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
                      <FormLabel>{t("baptism.fields.motherName")} *</FormLabel>
                      <FormControl>
                        <Input placeholder={t("baptism.fields.motherNamePlaceholder")} {...field} />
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
                  {t("baptism.sections.godparents.title")}
                </CardTitle>
                <CardDescription>
                  {t("baptism.sections.godparents.description")}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="nome_padrinho"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("baptism.fields.godfatherName")} *</FormLabel>
                      <FormControl>
                        <Input placeholder={t("baptism.fields.godfatherNamePlaceholder")} {...field} />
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
                      <FormLabel>{t("baptism.fields.godmotherName")} *</FormLabel>
                      <FormControl>
                        <Input placeholder={t("baptism.fields.godmotherNamePlaceholder")} {...field} />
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
                  {t("baptism.sections.contact.title")}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("baptism.fields.email")} *</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type="email"
                            placeholder={t("baptism.fields.emailPlaceholder")}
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
                      <FormLabel>{t("baptism.fields.phone")} *</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type="tel"
                            placeholder={t("baptism.fields.phonePlaceholder")}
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
                      <FormLabel>{t("baptism.fields.address")} *</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Textarea
                            placeholder={t("baptism.fields.addressPlaceholder")}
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
                  {t("baptism.sections.preferences.title")}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6">
                <FormField
                  control={form.control}
                  name="data_pretendida"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>{t("baptism.fields.preferredDate")}</FormLabel>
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
                                ? format(field.value, "PPP", { locale: dateLocale })
                                : t("baptism.fields.preferredDatePlaceholder")}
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
                            locale={dateLocale}
                          />
                        </PopoverContent>
                      </Popover>
                      <FormDescription>
                        {t("baptism.fields.preferredDateDescription")}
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
                      <FormLabel>{t("baptism.fields.observations")}</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder={t("baptism.fields.observationsPlaceholder")}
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
                {t("common:buttons.cancel", { defaultValue: "Cancelar" })}
              </Button>
              <Button type="submit" disabled={isSubmitting} size="lg">
                {isSubmitting ? t("baptism.buttons.submitting") : t("baptism.buttons.submit")}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </>
  );
}
