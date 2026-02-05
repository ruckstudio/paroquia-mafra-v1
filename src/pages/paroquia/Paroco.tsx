import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { User, Mail, Phone, Church, Heart, BookOpen, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import PageHero from "@/components/PageHero";
import { useTranslation } from "react-i18next";

const ministryItems = [
  { key: "eucharist", icon: Church },
  { key: "sacraments", icon: Heart },
  { key: "preaching", icon: BookOpen },
  { key: "spiritual", icon: User },
  { key: "communication", icon: Mail },
  { key: "availability", icon: Phone },
] as const;

const Paroco = () => {
  const { t } = useTranslation("parish");

  return (
    <>
      {/* Hero */}
      <PageHero
        icon={User}
        title={t("priest.hero.title")}
        description={t("priest.hero.description")}
        badge={t("priest.hero.badge")}
        backgroundImage="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Perfil */}
      <section className="heritage-section">
        <div className="heritage-container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Foto */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-lg overflow-hidden shadow-heritage-lg">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600"
                  alt={t("priest.profile.name")}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/20 rounded-lg -z-10" />
            </motion.div>

            {/* Biografia */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-3xl font-semibold mb-2">
                {t("priest.profile.name")}
              </h2>
              <p className="text-accent font-medium mb-6">{t("priest.profile.role")}</p>

              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>{t("priest.profile.bio.paragraph1")}</p>
                <p>{t("priest.profile.bio.paragraph2")}</p>
                <p>{t("priest.profile.bio.paragraph3")}</p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Church className="w-5 h-5 text-accent" />
                  <span>{t("priest.profile.parishRole")}</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <BookOpen className="w-5 h-5 text-accent" />
                  <span>{t("priest.profile.diocese")}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mensagem */}
      <section className="heritage-section bg-secondary/30">
        <div className="heritage-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <Card className="overflow-hidden">
              <CardContent className="p-8 md:p-12">
                <div className="text-accent text-6xl font-serif leading-none mb-6">"</div>
                <blockquote className="font-serif text-xl md:text-2xl text-foreground leading-relaxed mb-6">
                  {t("priest.quote.text")}
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <User className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold">{t("priest.profile.name")}</p>
                    <p className="text-sm text-muted-foreground">{t("priest.profile.role")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Ministério */}
      <section className="heritage-section">
        <div className="heritage-container">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-serif text-3xl font-semibold mb-10 text-center"
          >
            {t("priest.ministry.title")}
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ministryItems.map((item, index) => (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-heritage transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="font-serif font-semibold text-lg mb-2">
                      {t(`priest.ministry.items.${item.key}.title`)}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {t(`priest.ministry.items.${item.key}.description`)}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTAs */}
      <section className="heritage-section bg-primary text-primary-foreground">
        <div className="heritage-container">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center md:text-left"
            >
              <h3 className="font-serif text-2xl font-semibold mb-3">
                {t("priest.cta.homilies.title")}
              </h3>
              <p className="text-primary-foreground/80 mb-4">
                {t("priest.cta.homilies.description")}
              </p>
              <Button asChild variant="secondary">
                <Link to="/homilias">
                  {t("priest.cta.homilies.button")}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center md:text-left"
            >
              <h3 className="font-serif text-2xl font-semibold mb-3">
                {t("priest.cta.contact.title")}
              </h3>
              <p className="text-primary-foreground/80 mb-4">
                {t("priest.cta.contact.description")}
              </p>
              <Button asChild variant="outline" className="border-primary-foreground/30 hover:bg-primary-foreground/10">
                <Link to="/contacto">
                  {t("priest.cta.contact.button")}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Paroco;
