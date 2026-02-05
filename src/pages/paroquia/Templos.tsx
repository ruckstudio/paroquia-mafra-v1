import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, Clock, Phone, Mail, Calendar, Church } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import PageHero from "@/components/PageHero";
import { useTranslation } from "react-i18next";

const templosData = [
  {
    id: "basilica",
    endereco: "Terreiro D. João V, 2640-492 Mafra",
    coordenadas: { lat: 38.9369587, lng: -9.3259297 },
    horariosMissa: [
      { diaKey: "sunday", hora: "10:00", observacaoKey: "conventualMass" },
      { diaKey: "sunday", hora: "12:00", observacaoKey: "" },
      { diaKey: "saturday", hora: "18:00", observacaoKey: "vesperMass" },
      { diaKey: "weekdays", hora: "09:00", observacaoKey: "" },
    ],
    destaque: true,
    unesco: true,
    imagePlaceholder: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800",
  },
  {
    id: "santoAndre",
    endereco: "Largo General Conde São Januário, 2640-456 Mafra",
    coordenadas: { lat: 38.9364831, lng: -9.3400047 },
    horariosMissa: [
      { diaKey: "sunday", hora: "11:00", observacaoKey: "" },
      { diaKey: "saturday", hora: "09:00", observacaoKey: "" },
    ],
    destaque: true,
    monumentoNacional: true,
    imagePlaceholder: "https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=800",
  },
  {
    id: "achada",
    endereco: "Achada, Mafra",
    coordenadas: { lat: 38.95, lng: -9.35 },
    horariosMissa: [{ diaKey: "sunday", hora: "09:00", observacaoKey: "alternate" }],
    destaque: false,
    imagePlaceholder: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800",
  },
  {
    id: "barreira",
    endereco: "Barreira, Mafra",
    coordenadas: { lat: 38.94, lng: -9.34 },
    horariosMissa: [{ diaKey: "sunday", hora: "09:00", observacaoKey: "rotative" }],
    destaque: false,
    imagePlaceholder: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800",
  },
  {
    id: "murgueira",
    endereco: "Murgueira, Mafra",
    coordenadas: { lat: 38.93, lng: -9.33 },
    horariosMissa: [{ diaKey: "sunday", hora: "09:00", observacaoKey: "rotative" }],
    destaque: false,
    imagePlaceholder: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800",
  },
  {
    id: "barreiralva",
    endereco: "Barreiralva, Mafra",
    coordenadas: { lat: 38.92, lng: -9.32 },
    horariosMissa: [{ diaKey: "sunday", hora: "09:00", observacaoKey: "rotative" }],
    destaque: false,
    imagePlaceholder: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800",
  },
  {
    id: "murtais",
    endereco: "Murtais, Mafra",
    coordenadas: { lat: 38.91, lng: -9.31 },
    horariosMissa: [{ diaKey: "sunday", hora: "09:00", observacaoKey: "rotative" }],
    destaque: false,
    imagePlaceholder: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800",
  },
  {
    id: "zambujal",
    endereco: "Zambujal, Mafra",
    coordenadas: { lat: 38.90, lng: -9.30 },
    horariosMissa: [{ diaKey: "sunday", hora: "09:00", observacaoKey: "rotative" }],
    destaque: false,
    imagePlaceholder: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800",
  },
];

const Templos = () => {
  const { t } = useTranslation("parish");
  
  const templosDestaque = templosData.filter(t => t.destaque);
  const capelas = templosData.filter(t => !t.destaque);

  const getTempleType = (id: string) => {
    if (id === "basilica") return t("temples.types.basilica");
    if (id === "santoAndre") return t("temples.types.mainChurch");
    return t("temples.types.chapel");
  };

  return (
    <>
      {/* Hero */}
      <PageHero
        icon={Church}
        title={t("temples.hero.title")}
        description={t("temples.hero.description")}
        badge={t("temples.hero.badge")}
        backgroundImage="https://images.unsplash.com/photo-1555881400-74d7acaacd8b?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Templos em Destaque */}
      <section className="heritage-section">
        <div className="heritage-container">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-serif text-3xl font-semibold mb-8 text-center"
          >
            {t("temples.mainTemples")}
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {templosDestaque.map((templo, index) => (
              <motion.div
                key={templo.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden h-full hover:shadow-heritage-lg transition-shadow">
                  <div className="relative aspect-video">
                    <img
                      src={templo.imagePlaceholder}
                      alt={t(`temples.templesData.${templo.id}.name`)}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      {templo.unesco && (
                        <Badge className="bg-accent text-accent-foreground">
                          {t("temples.badges.unesco")}
                        </Badge>
                      )}
                      {templo.monumentoNacional && (
                        <Badge variant="secondary">
                          {t("temples.badges.nationalMonument")}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Badge variant="outline" className="mb-2">{getTempleType(templo.id)}</Badge>
                        <CardTitle className="font-serif text-2xl">
                          {t(`temples.templesData.${templo.id}.name`)}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                      {t(`temples.templesData.${templo.id}.description`)}
                    </p>
                    
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                      <span>{templo.endereco}</span>
                    </div>

                    <div className="border-t border-border pt-4">
                      <h4 className="font-medium mb-3 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-accent" />
                        {t("temples.massSchedules")}
                      </h4>
                      <div className="space-y-2">
                        {templo.horariosMissa.map((missa, idx) => (
                          <div key={idx} className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">
                              {t(`temples.days.${missa.diaKey}`)}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{missa.hora}</span>
                              {missa.observacaoKey && (
                                <span className="text-xs text-muted-foreground">
                                  ({t(`temples.observations.${missa.observacaoKey}`)})
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button asChild variant="outline" size="sm" className="flex-1">
                        <a 
                          href={`https://www.google.com/maps/search/?api=1&query=${templo.coordenadas.lat},${templo.coordenadas.lng}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MapPin className="w-4 h-4 mr-2" />
                          {t("temples.buttons.viewOnMap")}
                        </a>
                      </Button>
                      <Button asChild size="sm" className="flex-1 bg-accent hover:bg-heritage-gold-dark">
                        <Link to="/liturgia/horarios">
                          <Calendar className="w-4 h-4 mr-2" />
                          {t("temples.buttons.allSchedules")}
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Capelas */}
      <section className="heritage-section bg-secondary/30">
        <div className="heritage-container">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="font-serif text-3xl font-semibold mb-3">
              {t("temples.chapels.title")}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t("temples.chapels.description")}
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {capelas.map((capela, index) => (
              <motion.div
                key={capela.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full hover:shadow-heritage transition-shadow">
                  <CardHeader>
                    <Badge variant="outline" className="w-fit mb-2">{getTempleType(capela.id)}</Badge>
                    <CardTitle className="font-serif text-lg">
                      {t(`temples.templesData.${capela.id}.name`)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      {t(`temples.templesData.${capela.id}.description`)}
                    </p>
                    
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                      <span className="text-muted-foreground">{capela.endereco}</span>
                    </div>

                    <div className="border-t border-border pt-3">
                      {capela.horariosMissa.map((missa, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">
                            {t(`temples.days.${missa.diaKey}`)}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{missa.hora}</span>
                            {missa.observacaoKey && (
                              <Badge variant="secondary" className="text-xs">
                                {t(`temples.observations.${missa.observacaoKey}`)}
                              </Badge>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 p-6 bg-card rounded-lg border border-border text-center"
          >
            <p className="text-muted-foreground mb-4">
              <strong>Nota:</strong> {t("temples.notice.text")}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-accent" />
                <a href="tel:+351261816170" className="hover:text-accent">(+351) 261 816 170</a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-accent" />
                <a href="mailto:paroquia.mafra@patriarcado-lisboa.pt" className="hover:text-accent">
                  paroquia.mafra@patriarcado-lisboa.pt
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="heritage-section bg-primary text-primary-foreground">
        <div className="heritage-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl font-semibold mb-4">
              {t("temples.cta.title")}
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-6">
              {t("temples.cta.description")}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild variant="secondary" size="lg">
                <Link to="/liturgia/horarios">
                  <Clock className="w-5 h-5 mr-2" />
                  {t("temples.cta.schedules")}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground/30 hover:bg-primary-foreground/10">
                <Link to="/contacto">
                  {t("temples.cta.contact")}
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Templos;
