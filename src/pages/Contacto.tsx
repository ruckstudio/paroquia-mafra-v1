import { useState } from "react";
import { useForm } from "react-hook-form";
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

const contactSchema = z.object({
  nome: z.string().trim().min(2, "O nome deve ter pelo menos 2 caracteres").max(100),
  email: z.string().trim().email("Email inválido").max(255),
  telefone: z.string().trim().max(20).optional().or(z.literal("")),
  assunto: z.string().min(1, "Selecione um assunto"),
  mensagem: z.string().trim().min(10, "A mensagem deve ter pelo menos 10 caracteres").max(2000),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const assuntos = [
  { value: "informacao", label: "Informação geral" },
  { value: "sacramento", label: "Sacramentos" },
  { value: "catequese", label: "Catequese" },
  { value: "certidao", label: "Certidões" },
  { value: "evento", label: "Eventos" },
  { value: "outro", label: "Outro assunto" },
];

export default function Contacto() {
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const { data: config } = useConfiguracoes([
    "paroquia_nome", "paroquia_localizacao", "paroquia_contacto",
    "paroquia_telefone", "paroquia_morada", "paroquia_morada_linha2",
    "paroquia_horario_secretaria",
  ]);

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
      toast.error("Erro ao enviar mensagem. Tente novamente.");
      return;
    }
    setSubmitted(true);
    toast.success("Mensagem enviada com sucesso!");
  };

  const morada = config?.paroquia_morada || "Terreiro D. João V";
  const morada2 = config?.paroquia_morada_linha2 || "2640-492 Mafra";
  const telefone = config?.paroquia_telefone || "+351 261 816 170";
  const email = config?.paroquia_contacto || "paroquia.mafra@patriarcado-lisboa.pt";
  const horario = config?.paroquia_horario_secretaria || "Segunda a Sexta: 9h30 – 12h30 / 14h30 – 18h00 | Sábado: 9h30 – 12h30";

  return (
    <>
      <SimplePageHero
        title="Contacto"
        subtitle="Entre em contacto com a secretaria paroquial."
        breadcrumbs={[{ label: "Contacto" }]}
      />

      <section className="heritage-section">
        <div className="heritage-container">
          <div className="grid lg:grid-cols-5 gap-6 lg:gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-4 sm:space-y-6 order-2 lg:order-1">
              <Card className="border-accent/20 shadow-heritage">
                <CardHeader>
                  <CardTitle className="font-serif text-xl">Secretaria Paroquial</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-foreground">Morada</p>
                      <p className="text-muted-foreground">{morada}</p>
                      <p className="text-muted-foreground">{morada2}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-foreground">Telefone</p>
                      <a href={`tel:${telefone.replace(/\s/g, "")}`} className="text-muted-foreground hover:text-accent transition-colors">
                        {telefone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-foreground">Email</p>
                      <a href={`mailto:${email}`} className="text-muted-foreground hover:text-accent transition-colors break-all">
                        {email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-foreground">Horário de atendimento</p>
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
                  <CardTitle className="font-serif text-xl">Enviar Mensagem</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Preencha o formulário e entraremos em contacto consigo o mais brevemente possível.
                  </p>
                </CardHeader>
                <CardContent>
                  {submitted ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <div className="flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                        <CheckCircle className="w-8 h-8 text-accent" />
                      </div>
                      <h3 className="font-serif text-xl font-semibold mb-2">Mensagem enviada</h3>
                      <p className="text-muted-foreground max-w-sm mb-6">
                        Obrigado pelo seu contacto. Entraremos em contacto consigo o mais brevemente possível.
                      </p>
                      <Button variant="outline" onClick={() => { setSubmitted(false); form.reset(); }}>
                        Enviar outra mensagem
                      </Button>
                    </div>
                  ) : (
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                        <div className="grid sm:grid-cols-2 gap-5">
                          <FormField control={form.control} name="nome" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Nome *</FormLabel>
                              <FormControl><Input placeholder="O seu nome" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="email" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email *</FormLabel>
                              <FormControl><Input type="email" placeholder="email@exemplo.com" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </div>
                        <div className="grid sm:grid-cols-2 gap-5">
                          <FormField control={form.control} name="telefone" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Telefone</FormLabel>
                              <FormControl><Input type="tel" placeholder="+351 ..." {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="assunto" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Assunto *</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger><SelectValue placeholder="Selecione o assunto" /></SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {assuntos.map((a) => (
                                    <SelectItem key={a.value} value={a.value}>{a.label}</SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </div>
                        <FormField control={form.control} name="mensagem" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Mensagem *</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Escreva a sua mensagem..." className="min-h-[140px] resize-y" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <Button type="submit" disabled={isSending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-brand-dark">
                          <Send className="w-4 h-4 mr-2" />
                          {isSending ? "A enviar..." : "Enviar mensagem"}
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
