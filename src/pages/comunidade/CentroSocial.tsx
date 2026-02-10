import { Heart, Clock, Phone, MapPin, Users, GraduationCap, Home } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SimplePageHero from "@/components/SimplePageHero";

const servicos = [
  { nome: "Apoio a Idosos", descricao: "Atividades de convívio, acompanhamento e apoio domiciliário.", icon: Home },
  { nome: "Apoio a Famílias", descricao: "Orientação social e distribuição de bens essenciais.", icon: Users },
  { nome: "Formação e Educação", descricao: "Cursos, workshops e atividades educativas.", icon: GraduationCap },
  { nome: "Voluntariado", descricao: "Oportunidades de serviço comunitário para todas as idades.", icon: Heart },
];

export default function CentroSocial() {
  return (
    <>
      <SimplePageHero
        title="Centro Social Paroquial"
        subtitle="Atividades e serviços do Centro Social Paroquial."
        breadcrumbs={[
          { label: "Comunidade" },
          { label: "Centro Social" },
        ]}
      />

      <section className="heritage-section">
        <div className="heritage-container space-y-10">
          {/* About */}
          <div className="max-w-3xl">
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-3">Sobre o Centro Social</h2>
            <p className="text-muted-foreground leading-relaxed">
              O Centro Social Paroquial é uma instituição particular de solidariedade social (IPSS) ao serviço da comunidade. Desenvolve atividades de apoio social, educativo e cultural, promovendo a dignidade humana e a solidariedade entre todos.
            </p>
          </div>

          {/* Services */}
          <div>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-foreground mb-4 sm:mb-5">Serviços</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {servicos.map((s) => {
                const Icon = s.icon;
                return (
                  <Card key={s.nome} className="border-accent/20 shadow-heritage">
                    <CardContent className="flex gap-4 p-5">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10 shrink-0">
                        <Icon className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{s.nome}</h3>
                        <p className="text-sm text-muted-foreground">{s.descricao}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Schedule & Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <Card className="border-accent/20 shadow-heritage">
              <CardHeader>
                <CardTitle className="font-serif text-lg flex items-center gap-2">
                  <Clock className="h-5 w-5 text-accent" /> Horário de Funcionamento
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-1">
                <p>Segunda a Sexta: 9h00 – 17h00</p>
                <p>Encerrado aos fins de semana e feriados</p>
              </CardContent>
            </Card>
            <Card className="border-accent/20 shadow-heritage">
              <CardHeader>
                <CardTitle className="font-serif text-lg flex items-center gap-2">
                  <Phone className="h-5 w-5 text-accent" /> Contactos
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-1">
                <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> +351 261 816 170</p>
                <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Mafra</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
