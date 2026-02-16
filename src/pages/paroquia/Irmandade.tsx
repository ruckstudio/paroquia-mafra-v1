import { Crown, Calendar, Users, Heart, Church, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SimplePageHero from "@/components/SimplePageHero";

const atividades = [
  {
    titulo: "Adoração ao Santíssimo",
    descricao: "Momentos de adoração eucarística na Igreja de Santo André.",
    icon: Crown,
  },
  {
    titulo: "Celebrações Festivas",
    descricao: "Organização das festas do Corpo de Deus e outras solenidades eucarísticas.",
    icon: Calendar,
  },
  {
    titulo: "Obras de Caridade",
    descricao: "Apoio a famílias necessitadas e colaboração com o Centro Social Paroquial.",
    icon: Heart,
  },
  {
    titulo: "Formação Espiritual",
    descricao: "Encontros de formação e aprofundamento da devoção eucarística.",
    icon: BookOpen,
  },
];

export default function Irmandade() {
  return (
    <>
      <SimplePageHero
        title="Irmandade do Santíssimo Sacramento"
        subtitle="Conheça a história e atividades desta instituição centenária."
        breadcrumbs={[
          { label: "Paróquia", href: "/paroquia/historia" },
          { label: "Irmandade" },
        ]}
      />

      <section className="heritage-section">
        <div className="heritage-container space-y-12">
          {/* Introdução */}
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mx-auto mb-5">
              <Crown className="h-7 w-7 text-accent" />
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              A Irmandade do Santíssimo Sacramento da Paróquia de Santo André de Mafra é uma
              instituição com séculos de história, dedicada ao culto eucarístico e ao serviço da
              comunidade.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Fundada com o objetivo de promover a devoção ao Santíssimo Sacramento, a Irmandade
              tem desempenhado ao longo dos séculos um papel fundamental na vida religiosa e social
              da vila de Mafra, organizando celebrações litúrgicas, procissões e obras de caridade.
            </p>
          </div>

          {/* Atividades */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Users className="h-6 w-6 text-accent" /> Atividades
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {atividades.map((at) => {
                const Icon = at.icon;
                return (
                  <Card
                    key={at.titulo}
                    className="border-accent/20 shadow-heritage hover:shadow-md transition-shadow"
                  >
                    <CardContent className="p-5 flex items-start gap-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-accent/10 shrink-0">
                        <Icon className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-serif font-semibold text-foreground mb-1">
                          {at.titulo}
                        </h3>
                        <p className="text-sm text-muted-foreground">{at.descricao}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Como participar */}
          <Card className="bg-secondary/50 border-accent/10">
            <CardHeader className="pb-2">
              <CardTitle className="font-serif text-xl">Como participar</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>
                A Irmandade está aberta a todos os fiéis que desejem aprofundar a sua devoção
                eucarística e contribuir para a vida da comunidade paroquial.
              </p>
              <p>
                Para se inscrever ou obter mais informações, dirija-se à secretaria paroquial ou
                fale com o pároco após as celebrações.
              </p>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center pt-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button asChild>
                <Link to="/contacto">Contactar a Paróquia</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/paroquia/historia">
                  <Church className="h-4 w-4 mr-2" /> História da Paróquia
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
