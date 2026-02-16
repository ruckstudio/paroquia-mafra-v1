import { Flame, Calendar, MapPin, Church } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SimplePageHero from "@/components/SimplePageHero";

const procissoes = [
  {
    titulo: "Procissão dos Passos",
    data: "Quaresma (2.º Domingo)",
    descricao:
      "Procissão penitencial pelas ruas de Mafra, recordando a Paixão de Cristo. Uma das tradições mais antigas da paróquia.",
    local: "Igreja de Santo André → Centro Histórico",
    tipo: "Quaresmal",
  },
  {
    titulo: "Procissão do Senhor Morto",
    data: "Sexta-feira Santa",
    descricao:
      "Solene procissão do enterro do Senhor, com participação de toda a comunidade paroquial.",
    local: "Basílica de Mafra",
    tipo: "Quaresmal",
  },
  {
    titulo: "Procissão do Corpo de Deus",
    data: "Solenidade do Corpo de Deus (Junho)",
    descricao:
      "Procissão eucarística pelas ruas de Mafra, com altares decorados ao longo do percurso.",
    local: "Basílica de Mafra → Ruas de Mafra",
    tipo: "Eucarística",
  },
  {
    titulo: "Festas de Santo André",
    data: "30 de Novembro",
    descricao:
      "Celebração do padroeiro da paróquia com Missa Solene e procissão em honra de Santo André Apóstolo.",
    local: "Igreja de Santo André",
    tipo: "Patronal",
  },
  {
    titulo: "Procissão de Nossa Senhora",
    data: "15 de Agosto",
    descricao:
      "Celebração da Assunção de Nossa Senhora com procissão solene e festividades comunitárias.",
    local: "Igreja de Santo André → Centro",
    tipo: "Mariana",
  },
  {
    titulo: "Via Sacra ao ar livre",
    data: "Quaresma (Sextas-feiras)",
    descricao:
      "Meditação das estações da Cruz pelas ruas de Mafra, durante as sextas-feiras da Quaresma.",
    local: "Percurso pelo centro histórico",
    tipo: "Quaresmal",
  },
];

const TIPO_STYLES: Record<string, string> = {
  Quaresmal: "bg-liturgy-purple/15 text-liturgy-purple",
  Eucarística: "bg-brand/15 text-brand-dark",
  Patronal: "bg-liturgy-red/15 text-liturgy-red",
  Mariana: "bg-liturgy-blue/15 text-liturgy-blue",
};

export default function Procissoes() {
  return (
    <>
      <SimplePageHero
        title="Procissões e Celebrações"
        subtitle="Calendário de procissões e celebrações especiais da paróquia."
        breadcrumbs={[
          { label: "Liturgia", href: "/liturgia/horarios" },
          { label: "Procissões" },
        ]}
      />

      <section className="heritage-section">
        <div className="heritage-container space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {procissoes.map((proc) => (
              <Card
                key={proc.titulo}
                className="border-accent/20 shadow-heritage hover:shadow-md transition-shadow"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="font-serif text-lg leading-snug">
                      {proc.titulo}
                    </CardTitle>
                    <Badge className={`shrink-0 border-0 text-xs ${TIPO_STYLES[proc.tipo] || ""}`}>
                      {proc.tipo}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm text-muted-foreground">{proc.descricao}</p>
                  <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" /> {proc.data}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {proc.local}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Note */}
          <Card className="bg-secondary/50 border-accent/10">
            <CardContent className="p-5 flex items-start gap-3">
              <Flame className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-foreground font-medium mb-1">
                  Datas sujeitas a confirmação
                </p>
                <p className="text-sm text-muted-foreground">
                  As datas indicadas são aproximadas. Para informações atualizadas, consulte os{" "}
                  <Link to="/avisos" className="text-accent hover:underline">
                    avisos paroquiais
                  </Link>{" "}
                  ou contacte a{" "}
                  <Link to="/contacto" className="text-accent hover:underline">
                    secretaria
                  </Link>
                  .
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="text-center pt-4">
            <Button asChild variant="outline">
              <Link to="/liturgia/horarios">
                <Church className="h-4 w-4 mr-2" /> Ver Horários das Missas
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
