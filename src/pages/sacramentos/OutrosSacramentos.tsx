import { Heart, Shield, Flame, Cross, Phone, HandHeart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SimplePageHero from "@/components/SimplePageHero";

const sacramentos = [
  {
    titulo: "Crisma / Confirmação",
    icon: Flame,
    descricao:
      "O sacramento da Confirmação completa a graça do Batismo, fortalecendo o cristão com os dons do Espírito Santo.",
    requisitos: [
      "Ter completado o percurso catequético (10.º ano)",
      "Certidão de Batismo",
      "Frequência regular das celebrações",
      "Participação no retiro de preparação",
    ],
    nota: "A Crisma é celebrada anualmente, normalmente no mês de maio ou junho.",
  },
  {
    titulo: "Confissão / Reconciliação",
    icon: HandHeart,
    descricao:
      "No sacramento da Reconciliação, o cristão recebe o perdão de Deus através do ministério do sacerdote.",
    requisitos: [
      "Disponível antes de todas as Missas (30 min antes)",
      "Confissões durante a Quaresma: consultar horários especiais",
      "Possibilidade de confissão por marcação",
    ],
    nota: "Pode pedir marcação para confissão através da secretaria paroquial.",
  },
  {
    titulo: "Unção dos Enfermos",
    icon: Shield,
    descricao:
      "Sacramento de conforto espiritual para doentes graves, idosos ou pessoas em situação de fragilidade.",
    requisitos: [
      "Solicitar através da secretaria ou diretamente ao pároco",
      "Disponível para visitas domiciliárias e hospitalares",
      "Celebração comunitária no Dia Mundial do Doente (11 fev.)",
    ],
    nota: "Em caso de urgência, contacte diretamente o pároco.",
  },
  {
    titulo: "Primeira Comunhão",
    icon: Cross,
    descricao:
      "A Primeira Comunhão Eucarística é celebrada após a preparação catequética adequada.",
    requisitos: [
      "Frequência do 4.º ano de catequese",
      "Estar batizado",
      "Participação dos pais no percurso de preparação",
      "Celebração comunitária em data a definir",
    ],
    nota: "As inscrições na catequese decorrem em setembro.",
  },
  {
    titulo: "Comunhão aos Doentes",
    icon: Heart,
    descricao:
      "Ministros extraordinários da comunhão levam a Eucaristia a doentes e idosos que não podem deslocar-se à igreja.",
    requisitos: [
      "Solicitar através da secretaria paroquial",
      "Visitas semanais ou mensais conforme necessidade",
      "Inclui acompanhamento espiritual",
    ],
    nota: "Este serviço é assegurado por ministros extraordinários da comunhão.",
  },
];

export default function OutrosSacramentos() {
  return (
    <>
      <SimplePageHero
        title="Outros Sacramentos"
        subtitle="Informações sobre Crisma, Confissão, Unção dos Enfermos e outros sacramentos."
        breadcrumbs={[
          { label: "Sacramentos", href: "/sacramentos/batismo" },
          { label: "Outros Sacramentos" },
        ]}
      />

      <section className="heritage-section">
        <div className="heritage-container space-y-6">
          {sacramentos.map((sac) => {
            const Icon = sac.icon;
            return (
              <Card
                key={sac.titulo}
                className="border-accent/20 shadow-heritage hover:shadow-md transition-shadow"
              >
                <CardHeader className="pb-2">
                  <CardTitle className="font-serif text-xl flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-accent/10 shrink-0">
                      <Icon className="h-5 w-5 text-accent" />
                    </div>
                    {sac.titulo}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 ml-[52px]">
                  <p className="text-sm text-muted-foreground">{sac.descricao}</p>
                  <div>
                    <p className="text-sm font-medium text-foreground mb-1.5">
                      Informações e requisitos:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                      {sac.requisitos.map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </div>
                  {sac.nota && (
                    <p className="text-xs text-muted-foreground italic border-l-2 border-accent/30 pl-3">
                      {sac.nota}
                    </p>
                  )}
                </CardContent>
              </Card>
            );
          })}

          {/* CTA */}
          <div className="text-center pt-4 space-y-3">
            <p className="text-muted-foreground">
              Para mais informações ou marcações, contacte a secretaria paroquial.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button asChild>
                <Link to="/contacto">
                  <Phone className="h-4 w-4 mr-2" /> Contactar Secretaria
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/sacramentos/batismo">Ver Pedido de Batismo</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/sacramentos/casamento">Ver Pedido de Casamento</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
