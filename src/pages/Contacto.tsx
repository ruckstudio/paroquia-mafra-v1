import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import SimplePageHero from "@/components/SimplePageHero";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useConfiguracoes } from "@/hooks/useConfiguracoes";

const createContactSchema = (t: (key: string) => string) => z.object({
  nome: z.string().trim().min(2, t("contactPage.validation.nameMin")).max(100),
  email: z.string().trim().email(t("contactPage.validation.emailInvalid")).max(255),
  telefone: z.string().trim().max(20).optional().or(z.literal("")),
  assunto: z.string().min(1, t("contactPage.validation.subjectRequired")),
  mensagem: z.string().trim().min(10, t("contactPage.validation.messageMin")).max(2000),
});

type ContactFormValues = z.infer<ReturnType<typeof createContactSchema>>;

const subjectKeys = ["informacao", "sacramento", "catequese", "certidao", "evento", "outro"] as const;

export default function Contacto() {
  const { t } = useTranslation("common");
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const { data: config } = useConfiguracoes([
    "paroquia_nome", "paroquia_localizacao", "paroquia_contacto",
    "paroquia_telefone", "paroquia_morada", "paroquia_morada_linha2",
    "paroquia_horario_secretaria",
  ]);

  const contactSchema = createContactSchema(t);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { nome: "", email: "", telefone: "", assunto: "", mensagem: "" },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSending(true);
    const { error } = await supabase.from("mensagens_contacto").insert({
      nome: data.nome,
      email: data.email,
      telefone: data.telefone || null,
      assunto: data.assunto,
      mensagem: data.mensagem,
    });
    setIsSending(false);
    if (error) {
      toast.error(t("contactPage.errors.sendFailed"));
      return;
    }
    setSubmitted(true);
    toast.success(t("contactPage.success.title"));
  };

  const morada = config?.paroquia_morada || "Terreiro D. João V";
  const morada2 = config?.paroquia_morada_linha2 || "2640-492 Mafra";
  const telefone = config?.paroquia_telefone || "+351 261 816 170";
  const email = config?.paroquia_contacto || "paroquia.mafra@patriarcado-lisboa.pt";
  const horario = config?.paroquia_horario_secretaria || "Segunda a Sexta: 9h30 – 12h30 / 14h30 – 18h00 | Sábado: 9h30 – 12h30";

  return (
    <>
      <SimplePageHero
        title={t("contactPage.title")}
        subtitle={t("contactPage.subtitle")}
        breadcrumbs={[{ label: t("contactPage.title") }]}
      />

      <section className="heritage-section">
        <div className="heritage-container">
          <div className="grid lg:grid-cols-5 gap-6 lg:gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-4 sm:space-y-6 order-2 lg:order-1">
              <Card className="border-accent/20 shadow-heritage">
                <CardHeader>
                  <CardTitle className="font-serif text-xl">{t("contactPage.office.title")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-foreground">{t("contactPage.office.address")}</p>
                      <p className="text-muted-foreground">{morada}</p>
                      <p className="text-muted-foreground">{morada2}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-foreground">{t("contactPage.office.phone")}</p>
                      <a href={`tel:${telefone.replace(/\s/g, "")}`} className="text-muted-foreground hover:text-accent transition-colors">
                        {telefone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-foreground">{t("contactPage.office.email")}</p>
                      <a href={`mailto:${email}`} className="text-muted-foreground hover:text-accent transition-colors break-all">
                        {email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-foreground">{t("contactPage.office.hours")}</p>
                      {horario.split("|").map((line, i) => (
                        <p key={i} className="text-muted-foreground">{line.trim()}</p>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Google Maps embed */}
              <Card className="border-accent/20 shadow-heritage overflow-hidden">
                <iframe
                  title="Localização da Paróquia"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3105.5!2d-9.3262!3d38.9368!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1ed5b5e5e5e5e5%3A0x0!2sBas%C3%ADlica+de+Mafra!5e0!3m2!1spt-PT!2spt!4v1700000000000"
                  className="w-full aspect-video border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3 order-1 lg:order-2">
              <Card className="border-accent/20 shadow-heritage">
                <CardHeader>
                  <CardTitle className="font-serif text-xl">{t("contactPage.form.title")}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {t("contactPage.form.description")}
                  </p>
                </CardHeader>
                <CardContent>
                  {submitted ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                        <CheckCircle className="w-8 h-8 text-accent" />
                      </div>
                      <h3 className="font-serif text-xl font-semibold mb-2">{t("contactPage.success.title")}</h3>
                      <p className="text-muted-foreground max-w-sm mb-6">
                        {t("contactPage.success.description")}
                      </p>
                      <Button variant="outline" onClick={() => { setSubmitted(false); form.reset(); }}>
                        {t("contactPage.success.sendAnother")}
                      </Button>
                    </div>
                  ) : (
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                        <div className="grid sm:grid-cols-2 gap-5">
                          <FormField control={form.control} name="nome" render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("contactPage.form.name")}</FormLabel>
                              <FormControl><Input placeholder={t("contactPage.form.namePlaceholder")} {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("contactPage.form.email")}</FormLabel>
                              <FormControl><Input type="email" placeholder={t("contactPage.form.emailPlaceholder")} {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </div>
                        <div className="grid sm:grid-cols-2 gap-5">
                          <FormField control={form.control} name="telefone" render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("contactPage.form.phone")}</FormLabel>
                              <FormControl><Input type="tel" placeholder={t("contactPage.form.phonePlaceholder")} {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="assunto" render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t("contactPage.form.subject")}</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger><SelectValue placeholder={t("contactPage.form.subjectPlaceholder")} /></SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {subjectKeys.map((key) => (
                                    <SelectItem key={key} value={key}>{t(`contactPage.subjects.${key}`)}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </div>
                        <FormField control={form.control} name="mensagem" render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t("contactPage.form.message")}</FormLabel>
                            <FormControl>
                              <Textarea placeholder={t("contactPage.form.messagePlaceholder")} className="min-h-[140px] resize-y" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <Button type="submit" disabled={isSending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-brand-dark">
                          <Send className="w-4 h-4 mr-2" />
                          {isSending ? t("contactPage.form.sending") : t("contactPage.form.submit")}
                        </Button>
                      </form>
                    </Form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
