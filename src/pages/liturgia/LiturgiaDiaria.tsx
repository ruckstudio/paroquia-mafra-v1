import { BookOpen, ExternalLink, Calendar, Sun, Moon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import SimplePageHero from "@/components/SimplePageHero";

const recursos = [
  {
    titulo: "Liturgia das Horas",
    descricao: "Ofício Divino completo: Laudes, Vésperas, Completas e Ofício de Leituras.",
    url: "https://liturgiadashoras.online",
    icon: Sun,
  },
  {
    titulo: "Evangelho do Dia",
    descricao: "Leituras e Evangelho do dia com comentário pastoral.",
    url: "https://www.paroquias.org/evangelho.php",
    icon: BookOpen,
  },
  {
    titulo: "Calendário Litúrgico",
    descricao: "Calendário litúrgico oficial da Igreja Católica em Portugal.",
    url: "https://www.liturgia.pt/calendario/",
    icon: Calendar,
  },
  {
    titulo: "Rezar no Dia a Dia",
    descricao: "Propostas de oração diária e meditação com textos litúrgicos.",
    url: "https://www.rezarnodiadia.pt",
    icon: Moon,
  },
];

const oracoes = [
  {
    titulo: "Oração da Manhã",
    texto:
      "Senhor, no início deste dia, consagro-Vos os meus pensamentos, palavras e ações. Guiai-me em tudo o que fizer, para que tudo seja para Vossa honra e glória. Amén.",
  },
  {
    titulo: "Oração da Noite",
    texto:
      "Senhor, agradeço-Vos por este dia que termina. Perdoai as minhas faltas e protegei-me durante a noite. Que o Vosso anjo da guarda vele por mim e por todos os que amo. Amén.",
  },
];

export default function LiturgiaDiaria() {
  return (
    <>
      <SimplePageHero
        title="Liturgia Diária"
        subtitle="Leituras, orações e recursos para viver a liturgia no dia a dia."
        breadcrumbs={[
          { label: "Liturgia", href: "/liturgia/horarios" },
          { label: "Liturgia Diária" },
        ]}
      />

      <section className="heritage-section">
        <div className="heritage-container space-y-12">
          {/* Recursos externos */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-accent" /> Recursos Litúrgicos
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recursos.map((recurso) => {
                const Icon = recurso.icon;
                return (
                  <Card
                    key={recurso.titulo}
                    className="border-accent/20 shadow-heritage hover:shadow-md transition-shadow"
                  >
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-accent/10 shrink-0">
                          <Icon className="h-5 w-5 text-accent" />
                        </div>
                        <div className="flex-1 min-w-0 space-y-1.5">
                          <h3 className="font-serif font-semibold text-foreground">
                            {recurso.titulo}
                          </h3>
                          <p className="text-sm text-muted-foreground">{recurso.descricao}</p>
                          <Button variant="link" asChild className="h-auto p-0 text-accent">
                            <a
                              href={recurso.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Visitar <ExternalLink className="h-3.5 w-3.5 ml-1" />
                            </a>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Orações */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Sun className="h-6 w-6 text-accent" /> Orações do Dia
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {oracoes.map((oracao) => (
                <Card key={oracao.titulo} className="border-accent/20">
                  <CardHeader className="pb-2">
                    <CardTitle className="font-serif text-lg">{oracao.titulo}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed italic">
                      "{oracao.texto}"
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center pt-4">
            <p className="text-muted-foreground mb-4">
              Consulte também os horários das celebrações na nossa paróquia.
            </p>
            <Button asChild>
              <a href="/liturgia/horarios">
                <Calendar className="h-4 w-4 mr-2" /> Ver Horários
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
