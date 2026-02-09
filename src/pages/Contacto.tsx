import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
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
import SimplePageHero from "@/components/SimplePageHero";
import { toast } from "sonner";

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

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      nome: "",
      email: "",
      telefone: "",
      assunto: "",
      mensagem: "",
    },
  });

  const onSubmit = (_data: ContactFormValues) => {
    // For now, just show success — email integration will be added later
    setSubmitted(true);
    toast.success("Mensagem registada! O envio por email será ativado em breve.");
  };

  return (
    <>
      <SimplePageHero
        title="Contacto"
        subtitle="Entre em contacto com a secretaria paroquial."
        breadcrumbs={[{ label: "Contacto" }]}
      />

      <section className="heritage-section">
        <div className="heritage-container">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-accent/20 shadow-heritage">
                <CardHeader>
                  <CardTitle className="font-serif text-xl">Secretaria Paroquial</CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-foreground">Morada</p>
                      <p className="text-muted-foreground">Terreiro D. João V</p>
                      <p className="text-muted-foreground">2640-492 Mafra</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-foreground">Telefone</p>
                      <a href="tel:+351261816170" className="text-muted-foreground hover:text-accent transition-colors">
                        +351 261 816 170
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-foreground">Email</p>
                      <a href="mailto:paroquia.mafra@patriarcado-lisboa.pt" className="text-muted-foreground hover:text-accent transition-colors break-all">
                        paroquia.mafra@patriarcado-lisboa.pt
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 mt-0.5 text-accent shrink-0" />
                    <div className="text-sm">
                      <p className="font-medium text-foreground">Horário de atendimento</p>
                      <p className="text-muted-foreground">Segunda a Sexta: 9h30 – 12h30 / 14h30 – 18h00</p>
                      <p className="text-muted-foreground">Sábado: 9h30 – 12h30</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Map placeholder */}
              <Card className="border-accent/20 shadow-heritage overflow-hidden">
                <div className="aspect-video bg-muted flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Terreiro D. João V, Mafra</p>
                    <a
                      href="https://maps.google.com/?q=Basílica+de+Mafra"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-accent hover:underline mt-1 inline-block"
                    >
                      Abrir no Google Maps →
                    </a>
                  </div>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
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
                      <h3 className="font-serif text-xl font-semibold mb-2">Mensagem registada</h3>
                      <p className="text-muted-foreground max-w-sm mb-6">
                        Obrigado pelo seu contacto. A funcionalidade de envio por email será ativada em breve. Entretanto, pode contactar-nos diretamente por telefone ou email.
                      </p>
                      <Button variant="outline" onClick={() => { setSubmitted(false); form.reset(); }}>
                        Enviar outra mensagem
                      </Button>
                    </div>
                  ) : (
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                        <div className="grid sm:grid-cols-2 gap-5">
                          <FormField
                            control={form.control}
                            name="nome"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Nome *</FormLabel>
                                <FormControl>
                                  <Input placeholder="O seu nome" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email *</FormLabel>
                                <FormControl>
                                  <Input type="email" placeholder="email@exemplo.com" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-5">
                          <FormField
                            control={form.control}
                            name="telefone"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Telefone</FormLabel>
                                <FormControl>
                                  <Input type="tel" placeholder="+351 ..." {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="assunto"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Assunto *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Selecione o assunto" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {assuntos.map((a) => (
                                      <SelectItem key={a.value} value={a.value}>
                                        {a.label}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="mensagem"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Mensagem *</FormLabel>
                              <FormControl>
                                <Textarea
                                  placeholder="Escreva a sua mensagem..."
                                  className="min-h-[140px] resize-y"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button type="submit" className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-brand-dark">
                          <Send className="w-4 h-4 mr-2" />
                          Enviar mensagem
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
