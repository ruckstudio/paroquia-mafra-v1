import { Music, Heart, Compass, BookOpen, Users, Flame } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SimplePageHero from "@/components/SimplePageHero";

const grupos = [
  {
    nome: "Grupo Coral",
    descricao: "Animação musical das celebrações litúrgicas e eventos paroquiais.",
    icon: Music,
    horario: "Sábados, 17h00",
    responsavel: "Maria Silva",
  },
  {
    nome: "Escuteiros (CNE)",
    descricao: "Formação integral de jovens através do escutismo católico.",
    icon: Compass,
    horario: "Sábados, 14h00 – 17h00",
    responsavel: "João Martins",
  },
  {
    nome: "Conferência Vicentina",
    descricao: "Apoio social a famílias carenciadas da paróquia.",
    icon: Heart,
    horario: "1.ª Terça do mês, 21h00",
    responsavel: "Ana Costa",
  },
  {
    nome: "Legião de Maria",
    descricao: "Devoção mariana e apostolado junto dos doentes e idosos.",
    icon: BookOpen,
    horario: "Quintas-feiras, 15h00",
    responsavel: "Teresa Oliveira",
  },
  {
    nome: "Grupo de Jovens",
    descricao: "Encontros, retiros e atividades para jovens da paróquia.",
    icon: Users,
    horario: "Sextas-feiras, 21h00",
    responsavel: "Pedro Santos",
  },
  {
    nome: "Movimento Eucarístico",
    descricao: "Adoração eucarística e dinamização da vida espiritual.",
    icon: Flame,
    horario: "1.ª Sexta do mês, 18h00",
    responsavel: "Manuel Ferreira",
  },
];

export default function Grupos() {
  return (
    <>
      <SimplePageHero
        title="Grupos e Movimentos"
        subtitle="Conheça os grupos e movimentos da nossa paróquia."
        breadcrumbs={[
          { label: "Comunidade" },
          { label: "Grupos" },
        ]}
      />

      <section className="heritage-section">
        <div className="heritage-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {grupos.map((grupo) => {
              const Icon = grupo.icon;
              return (
                <Card key={grupo.nome} className="border-accent/20 shadow-heritage hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10 shrink-0">
                        <Icon className="h-5 w-5 text-accent" />
                      </div>
                      <CardTitle className="font-serif text-base sm:text-lg leading-tight">{grupo.nome}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2 pt-0">
                    <p className="text-sm text-muted-foreground leading-relaxed">{grupo.descricao}</p>
                    <div className="text-xs text-muted-foreground space-y-1 pt-3 border-t border-border/60">
                      <p><span className="font-medium text-foreground">Horário:</span> {grupo.horario}</p>
                      <p><span className="font-medium text-foreground">Responsável:</span> {grupo.responsavel}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
