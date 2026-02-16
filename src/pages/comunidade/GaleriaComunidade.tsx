import { Camera, Images, Calendar, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SimplePageHero from "@/components/SimplePageHero";

const albumsPlaceholder = [
  {
    titulo: "Festas de Santo André 2024",
    descricao: "Celebração do padroeiro da paróquia.",
    fotos: 0,
    data: "Novembro 2024",
  },
  {
    titulo: "Procissão do Corpo de Deus",
    descricao: "Procissão eucarística pelas ruas de Mafra.",
    fotos: 0,
    data: "Junho 2024",
  },
  {
    titulo: "Catequese — Primeira Comunhão",
    descricao: "Celebração da Primeira Comunhão.",
    fotos: 0,
    data: "Maio 2024",
  },
  {
    titulo: "Páscoa 2024",
    descricao: "Celebrações da Semana Santa e Vigília Pascal.",
    fotos: 0,
    data: "Março 2024",
  },
  {
    titulo: "Natal 2023",
    descricao: "Missa do Galo e celebrações natalícias.",
    fotos: 0,
    data: "Dezembro 2023",
  },
  {
    titulo: "Peregrinação a Fátima",
    descricao: "Peregrinação paroquial ao Santuário de Fátima.",
    fotos: 0,
    data: "Outubro 2023",
  },
];

export default function GaleriaComunidade() {
  return (
    <>
      <SimplePageHero
        title="Galeria da Comunidade"
        subtitle="Fotografias de eventos e atividades da nossa comunidade paroquial."
        breadcrumbs={[
          { label: "Comunidade" },
          { label: "Galeria" },
        ]}
      />

      <section className="heritage-section">
        <div className="heritage-container space-y-8">
          {/* Info banner */}
          <Card className="bg-secondary/50 border-accent/10">
            <CardContent className="p-5 flex items-start gap-3">
              <Camera className="h-5 w-5 text-accent shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-foreground font-medium mb-1">
                  Galeria em construção
                </p>
                <p className="text-sm text-muted-foreground">
                  Estamos a preparar a galeria fotográfica da comunidade. Em breve poderá ver
                  fotografias dos nossos eventos e celebrações. Entretanto, visite a{" "}
                  <Link to="/paroquia/galeria" className="text-accent hover:underline">
                    galeria da paróquia
                  </Link>{" "}
                  para ver imagens dos nossos templos.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Álbuns previstos */}
          <div>
            <h2 className="font-serif text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Images className="h-6 w-6 text-accent" /> Álbuns Previstos
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {albumsPlaceholder.map((album) => (
                <Card
                  key={album.titulo}
                  className="border-accent/10 hover:border-accent/25 transition-colors overflow-hidden"
                >
                  {/* Placeholder thumbnail */}
                  <div className="aspect-video bg-secondary flex items-center justify-center">
                    <Camera className="h-10 w-10 text-muted-foreground/30" />
                  </div>
                  <CardContent className="p-4 space-y-1.5">
                    <h3 className="font-serif font-semibold text-foreground text-sm leading-snug">
                      {album.titulo}
                    </h3>
                    <p className="text-xs text-muted-foreground">{album.descricao}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground pt-1">
                      <Calendar className="h-3 w-3" />
                      <span>{album.data}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center pt-4">
            <p className="text-muted-foreground mb-4">
              Quer partilhar fotografias de eventos paroquiais? Contacte-nos!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button asChild>
                <Link to="/contacto">Enviar Fotografias</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/paroquia/galeria">
                  Galeria da Paróquia <ArrowRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
