import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BookOpen, Church, Landmark, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import PageHero from "@/components/PageHero";
import { useTranslation } from "react-i18next";

const timelineYears = ["1278", "1344", "1519", "1717", "1730", "1834", "1910", "2019", "today"] as const;

const Historia = () => {
  const { t } = useTranslation("parish");

  return (
    <>
      {/* Hero */}
      <PageHero
        icon={BookOpen}
        title={t("history.hero.title")}
        description={t("history.hero.description")}
        badge={t("history.hero.badge")}
        backgroundImage="https://images.unsplash.com/photo-1555881400-74d7acaacd8b?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Introdução */}
      <section className="heritage-section">
        <div className="heritage-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              {t("history.intro.paragraph1")}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("history.intro.paragraph2")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="heritage-section bg-secondary/30">
        <div className="heritage-container">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-serif text-3xl font-semibold mb-12 text-center"
          >
            {t("history.timeline.title")}
          </motion.h2>

          <div className="relative">
            {/* Linha central */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block" />

            <div className="space-y-8 md:space-y-12">
              {timelineYears.map((year, index) => (
                <motion.div
                  key={year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative md:flex md:items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Card */}
                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <Card className="hover:shadow-heritage transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent font-serif font-bold text-lg shrink-0">
                            {year === "today" ? t("history.timeline.events.today.title").split(" ")[0] : year}
                          </div>
                          <div>
                            <h3 className="font-serif font-semibold text-xl mb-2">
                              {t(`history.timeline.events.${year}.title`)}
                            </h3>
                            <p className="text-muted-foreground text-sm">
                              {t(`history.timeline.events.${year}.description`)}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Ponto na linha */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-background hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Destaques */}
      <section className="heritage-section">
        <div className="heritage-container">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Igreja de Santo André */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="h-full overflow-hidden">
                <div className="aspect-video relative">
                  <img
                    src="https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=800"
                    alt={t("history.highlights.santoAndre.title")}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-white/80 text-sm">{t("history.highlights.santoAndre.badge")}</span>
                    <h3 className="text-white font-serif text-2xl font-semibold">
                      {t("history.highlights.santoAndre.title")}
                    </h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4">
                    {t("history.highlights.santoAndre.description")}
                  </p>
                  <Button asChild variant="outline">
                    <Link to="/paroquia/templos">
                      {t("history.highlights.santoAndre.button")}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Basílica */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Card className="h-full overflow-hidden">
                <div className="aspect-video relative">
                  <img
                    src="https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800"
                    alt={t("history.highlights.basilica.title")}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-white/80 text-sm">{t("history.highlights.basilica.badge")}</span>
                    <h3 className="text-white font-serif text-2xl font-semibold">
                      {t("history.highlights.basilica.title")}
                    </h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4">
                    {t("history.highlights.basilica.description")}
                  </p>
                  <Button asChild variant="outline">
                    <Link to="/paroquia/templos">
                      {t("history.highlights.basilica.button")}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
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
            <Landmark className="w-12 h-12 mx-auto mb-4 text-accent" />
            <h2 className="font-serif text-3xl font-semibold mb-4">
              {t("history.cta.title")}
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-6">
              {t("history.cta.description")}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild variant="secondary" size="lg">
                <Link to="/liturgia/horarios">
                  <Church className="w-5 h-5 mr-2" />
                  {t("history.cta.massButton")}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground/30 hover:bg-primary-foreground/10">
                <Link to="/comunidade/grupos">
                  {t("history.cta.groupsButton")}
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Historia;
