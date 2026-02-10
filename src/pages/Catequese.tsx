import { BookOpen, Calendar, FileText, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SimplePageHero from "@/components/SimplePageHero";

const anos = [
  { nivel: "1.º Ano", faixa: "6-7 anos", horario: "Sábado, 10h00" },
  { nivel: "2.º Ano", faixa: "7-8 anos", horario: "Sábado, 10h00" },
  { nivel: "3.º Ano", faixa: "8-9 anos", horario: "Sábado, 10h00" },
  { nivel: "4.º Ano", faixa: "9-10 anos", horario: "Sábado, 11h00" },
  { nivel: "5.º Ano", faixa: "10-11 anos", horario: "Sábado, 11h00" },
  { nivel: "6.º Ano", faixa: "11-12 anos", horario: "Sábado, 11h00" },
  { nivel: "7.º Ano", faixa: "12-13 anos", horario: "Sábado, 14h30" },
  { nivel: "8.º Ano", faixa: "13-14 anos", horario: "Sábado, 14h30" },
  { nivel: "9.º Ano", faixa: "14-15 anos", horario: "Sábado, 14h30" },
  { nivel: "10.º Ano – Crisma", faixa: "15-16 anos", horario: "Sábado, 16h00" },
];

export default function Catequese() {
  return (
    <>
      <SimplePageHero
        title="Catequese"
        subtitle="Informações sobre inscrições, horários e programa de catequese."
        breadcrumbs={[{ label: "Catequese" }]}
      />

      <section className="heritage-section">
        <div className="heritage-container space-y-10">
          {/* Inscrições */}
          <Card className="border-accent/20 shadow-heritage">
            <CardHeader>
              <CardTitle className="font-serif text-xl flex items-center gap-2">
                <FileText className="h-5 w-5 text-accent" /> Inscrições
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>As inscrições decorrem anualmente em <strong className="text-foreground">setembro</strong>, na secretaria paroquial.</p>
              <div>
                <p className="font-medium text-foreground mb-1">Documentos necessários:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Fotocópia do Bilhete de Identidade / Cartão de Cidadão</li>
                  <li>Certidão de Batismo (se batizado noutra paróquia)</li>
                  <li>Fotografia tipo passe</li>
                  <li>Contribuição anual de acordo com as possibilidades da família</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Horários */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-5 flex items-center gap-2">
              <Calendar className="h-6 w-6 text-accent" /> Horários por Ano
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {anos.map((ano) => (
                <Card key={ano.nivel} className="border-accent/10 hover:border-accent/25 transition-colors">
                  <CardContent className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold text-foreground text-sm sm:text-base">{ano.nivel}</p>
                      <p className="text-xs text-muted-foreground">{ano.faixa}</p>
                    </div>
                    <Badge variant="secondary" className="text-xs shrink-0">{ano.horario}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center pt-4">
            <p className="text-muted-foreground mb-4">Para mais informações, contacte a secretaria paroquial.</p>
            <Button asChild>
              <Link to="/contacto">
                <Phone className="h-4 w-4 mr-2" /> Contactar Secretaria
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
