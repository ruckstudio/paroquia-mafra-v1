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

export default function PedidoCasamento() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t, i18n } = useTranslation("sacraments");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const dateLocale = i18n.language.startsWith("pt") ? pt : enUS;

  const formSchema = z.object({
    nome_noivo: z.string().min(2, t("validation.nameMin")).max(100),
    data_nascimento_noivo: z.date({ required_error: t("validation.dateRequired") }),
    estado_civil_noivo: z.string().min(1, t("validation.civilStatusRequired")),
    batizado_noivo: z.boolean(),
    nome_noiva: z.string().min(2, t("validation.nameMin")).max(100),
    data_nascimento_noiva: z.date({ required_error: t("validation.dateRequired") }),
    estado_civil_noiva: z.string().min(1, t("validation.civilStatusRequired")),
    batizada_noiva: z.boolean(),
    email: z.string().email(t("validation.emailInvalid")).max(255),
    telefone_noivo: z.string().min(9, t("validation.phoneInvalid")).max(20),
    telefone_noiva: z.string().min(9, t("validation.phoneInvalid")).max(20),
    morada: z.string().min(5, t("validation.addressMin")).max(200),
    data_pretendida: z.date({ required_error: t("validation.weddingDateRequired") }),
    observacoes: z.string().max(500).optional(),
  });

  type FormData = z.infer<typeof formSchema>;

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
      const numeroPedido = `CAS-${Date.now().toString(36).toUpperCase()}`;

      const { error } = await supabase.from("pedidos_sacramentos").insert({
        tipo: "casamento",
        numero_pedido: numeroPedido,
        data_pretendida: data.data_pretendida.toISOString().split("T")[0],
        dados: {
          nome_noivo: data.nome_noivo,
          data_nascimento_noivo: data.data_nascimento_noivo.toISOString().split("T")[0],
          estado_civil_noivo: data.estado_civil_noivo,
          batizado_noivo: data.batizado_noivo,
          telefone_noivo: data.telefone_noivo,
          nome_noiva: data.nome_noiva,
          data_nascimento_noiva: data.data_nascimento_noiva.toISOString().split("T")[0],
          estado_civil_noiva: data.estado_civil_noiva,
          batizada_noiva: data.batizada_noiva,
          telefone_noiva: data.telefone_noiva,
          email: data.email,
          morada: data.morada,
          data_casamento_pretendida: data.data_pretendida.toISOString().split("T")[0],
          observacoes: data.observacoes || null,
        },
      });

      if (error) throw error;

      setOrderNumber(numeroPedido);
      setIsSuccess(true);
      toast({
        title: t("marriage.toast.success"),
        description: t("marriage.success.orderNumber", { number: numeroPedido }),
      });
    } catch (error: any) {
      toast({
        title: t("marriage.toast.error"),
        description: error.message || t("marriage.toast.errorDescription"),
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
          title={t("marriage.title")}
          subtitle={t("marriage.successSubtitle")}
          breadcrumbs={[
            { label: t("marriage.breadcrumbs.sacraments"), href: "/sacramentos" },
            { label: t("marriage.breadcrumbs.marriage") },
          ]}
        />
        <div className="container mx-auto max-w-2xl px-4 py-12">
          <Card className="text-center">
            <CardContent className="pt-8 pb-8">
              <CheckCircle className="mx-auto h-16 w-16 text-primary" />
              <h2 className="mt-6 font-serif text-2xl font-semibold">
                {t("marriage.success.title")}
              </h2>
              <p className="mt-4 text-muted-foreground">
                {t("marriage.success.message")}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {t("marriage.success.note")}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <Button variant="outline" onClick={() => navigate("/")}>
                  {t("marriage.buttons.backHome")}
                </Button>
                <Button onClick={() => setIsSuccess(false)}>
                  {t("marriage.buttons.newRequest")}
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
        title={t("marriage.title")}
        subtitle={t("marriage.subtitle")}
        breadcrumbs={[
          { label: t("marriage.breadcrumbs.sacraments"), href: "/sacramentos" },
          { label: t("marriage.breadcrumbs.marriage") },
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
                  {t("marriage.sections.groom.title")}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="nome_noivo"
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
                      <FormLabel>{t("marriage.fields.groomName")} *</FormLabel>
                      <FormControl>
                        <Input placeholder={t("marriage.fields.groomNamePlaceholder")} {...field} />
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
                      <FormLabel>{t("marriage.fields.birthDate")} *</FormLabel>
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
                                : t("marriage.fields.selectDate")}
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
                      <FormLabel>{t("marriage.fields.phone")} *</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type="tel"
                            placeholder={t("marriage.fields.phonePlaceholder")}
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
                          {t("marriage.fields.groomBaptized")}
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
                  {t("marriage.sections.bride.title")}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="nome_noiva"
                  render={({ field }) => (
                    <FormItem className="sm:col-span-2">
                      <FormLabel>{t("marriage.fields.brideName")} *</FormLabel>
                      <FormControl>
                        <Input placeholder={t("marriage.fields.brideNamePlaceholder")} {...field} />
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
                      <FormLabel>{t("marriage.fields.birthDate")} *</FormLabel>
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
                                : t("marriage.fields.selectDate")}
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
                      <FormLabel>{t("marriage.fields.phone")} *</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type="tel"
                            placeholder={t("marriage.fields.phonePlaceholder")}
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
                          {t("marriage.fields.brideBaptized")}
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
                  {t("marriage.sections.contact.title")}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6">
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("marriage.fields.email")} *</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            type="email"
                            placeholder={t("marriage.fields.emailPlaceholder")}
                            className="pl-9"
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormDescription>
                        {t("marriage.fields.emailDescription")}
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
                      <FormLabel>{t("marriage.fields.address")} *</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Textarea
                            placeholder={t("marriage.fields.addressPlaceholder")}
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
                  {t("marriage.sections.ceremony.title")}
                </CardTitle>
                <CardDescription>
                  {t("marriage.fields.weddingDateDescription")}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <FormField
                  control={form.control}
                  name="data_pretendida"
                  render={({ field }) => (
                    <FormItem className="flex flex-col">
                      <FormLabel>{t("marriage.fields.weddingDate")} *</FormLabel>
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
                                : t("marriage.fields.weddingDatePlaceholder")}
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
                            locale={dateLocale}
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="observacoes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t("marriage.fields.observations")}</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder={t("marriage.fields.observationsPlaceholder")}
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
                {isSubmitting ? t("marriage.buttons.submitting") : t("marriage.buttons.submit")}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </>
  );
}
