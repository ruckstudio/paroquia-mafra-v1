import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Clock, MapPin, Calendar, Bell, Church, Download, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import PageHero from "@/components/PageHero";
import { useTranslation } from "react-i18next";

// Dados mock - serão substituídos por dados do Supabase
const horariosMissa = {
  dominical: [
    { hora: "10:00", localKey: "basilica", observacaoKey: "conventualMass", destaque: true },
    { hora: "11:00", localKey: "santoAndre", observacaoKey: "", destaque: false },
    { hora: "12:00", localKey: "basilica", observacaoKey: "", destaque: false },
    { hora: "09:00", localKey: "chapelsRotative", observacaoKey: "weeklyRotative", destaque: false },
  ],
  sabado: [
    { hora: "09:00", localKey: "santoAndre", observacaoKey: "", destaque: false },
    { hora: "18:00", localKey: "basilica", observacaoKey: "vesperMass", destaque: true },
  ],
  ferial: [
    { hora: "09:00", localKey: "basilica", observacaoKey: "mondayToFriday", destaque: false },
  ],
  confissoes: [
    { hora: "17:00 - 18:00", localKey: "basilica", observacaoKey: "saturdays", destaque: false },
    { hora: "09:30 - 10:00", localKey: "basilica", observacaoKey: "weekdays", destaque: false },
  ],
  adoracao: [
    { hora: "18:00 - 19:00", localKey: "basilica", observacaoKey: "thursdays", destaque: false },
    { hora: "1º Sexta", localKey: "basilica", observacaoKey: "monthlyAdoration", destaque: true },
  ],
};

const capelasRotativoKeys = ["first", "second", "third", "fourth", "fifth"] as const;
const capelasNames = ["Achada", "Murgueira", "Barreiralva", "Murtais", "Zambujal"];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const Horarios = () => {
  const { t } = useTranslation("liturgy");
  const { t: tCommon } = useTranslation("common");

  const aviso = {
    ativo: true,
    tipo: "importante",
    mensagem: t("schedules.notice.defaultMessage")
  };

  return (
    <>
      {/* Hero */}
      <PageHero
        icon={Clock}
        title={t("schedules.hero.title")}
        description={t("schedules.hero.description")}
        badge={t("schedules.hero.badge")}
        backgroundImage="https://images.unsplash.com/photo-1548625149-fc4a29cf7092?q=80&w=2070&auto=format&fit=crop"
      />

      {/* Aviso */}
      {aviso.ativo && (
        <section className="border-b border-border">
          <div className="heritage-container py-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-start gap-3 p-4 rounded-lg bg-accent/10 border border-accent/20"
            >
              <Bell className="w-5 h-5 text-accent shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-foreground">{t("schedules.notice.title")}</p>
                <p className="text-sm text-muted-foreground">{aviso.mensagem}</p>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Horários Principais */}
      <section className="heritage-section">
        <div className="heritage-container">
          <Tabs defaultValue="domingo" className="w-full">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-center mb-8"
            >
              <TabsList className="grid grid-cols-3 md:grid-cols-5 gap-1">
                <TabsTrigger value="domingo">{t("schedules.tabs.sunday")}</TabsTrigger>
                <TabsTrigger value="sabado">{t("schedules.tabs.saturday")}</TabsTrigger>
                <TabsTrigger value="semana">{t("schedules.tabs.weekdays")}</TabsTrigger>
                <TabsTrigger value="confissoes">{t("schedules.tabs.confessions")}</TabsTrigger>
                <TabsTrigger value="adoracao">{t("schedules.tabs.adoration")}</TabsTrigger>
              </TabsList>
            </motion.div>

            <TabsContent value="domingo">
              <motion.div {...fadeInUp}>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif flex items-center gap-2">
                      <Church className="w-5 h-5 text-accent" />
                      {t("schedules.masses.sunday.title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[100px]">{t("schedules.table.time")}</TableHead>
                          <TableHead>{t("schedules.table.location")}</TableHead>
                          <TableHead className="text-right">{t("schedules.table.observation")}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {horariosMissa.dominical.map((missa, index) => (
                          <TableRow key={index} className={missa.destaque ? "bg-accent/5" : ""}>
                            <TableCell className="font-medium">
                              <div className="flex items-center gap-2">
                                {missa.destaque && (
                                  <span className="w-2 h-2 rounded-full bg-accent" />
                                )}
                                {missa.hora}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-muted-foreground" />
                                {t(`schedules.locations.${missa.localKey}`)}
                              </div>
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground">
                              {missa.observacaoKey && t(`schedules.masses.observations.${missa.observacaoKey}`)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="sabado">
              <motion.div {...fadeInUp}>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif flex items-center gap-2">
                      <Church className="w-5 h-5 text-accent" />
                      {t("schedules.masses.saturday.title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[100px]">{t("schedules.table.time")}</TableHead>
                          <TableHead>{t("schedules.table.location")}</TableHead>
                          <TableHead className="text-right">{t("schedules.table.observation")}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {horariosMissa.sabado.map((missa, index) => (
                          <TableRow key={index} className={missa.destaque ? "bg-accent/5" : ""}>
                            <TableCell className="font-medium">
                              <div className="flex items-center gap-2">
                                {missa.destaque && (
                                  <span className="w-2 h-2 rounded-full bg-accent" />
                                )}
                                {missa.hora}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-muted-foreground" />
                                {t(`schedules.locations.${missa.localKey}`)}
                              </div>
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground">
                              {missa.observacaoKey && t(`schedules.masses.observations.${missa.observacaoKey}`)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <p className="text-sm text-muted-foreground mt-4">
                      {t("schedules.masses.saturday.note")}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="semana">
              <motion.div {...fadeInUp}>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif flex items-center gap-2">
                      <Church className="w-5 h-5 text-accent" />
                      {t("schedules.masses.weekday.title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[100px]">{t("schedules.table.time")}</TableHead>
                          <TableHead>{t("schedules.table.location")}</TableHead>
                          <TableHead className="text-right">{t("schedules.table.observation")}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {horariosMissa.ferial.map((missa, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{missa.hora}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-muted-foreground" />
                                {t(`schedules.locations.${missa.localKey}`)}
                              </div>
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground">
                              {missa.observacaoKey && t(`schedules.masses.observations.${missa.observacaoKey}`)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <p className="text-sm text-muted-foreground mt-4">
                      {t("schedules.masses.weekday.note")}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="confissoes">
              <motion.div {...fadeInUp}>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif flex items-center gap-2">
                      {t("schedules.confessions.title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[150px]">{t("schedules.table.time")}</TableHead>
                          <TableHead>{t("schedules.table.location")}</TableHead>
                          <TableHead className="text-right">{t("schedules.table.day")}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {horariosMissa.confissoes.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{item.hora}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-muted-foreground" />
                                {t(`schedules.locations.${item.localKey}`)}
                              </div>
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground">
                              {t(`schedules.confessions.days.${item.observacaoKey}`)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <p className="text-sm text-muted-foreground mt-4">
                      {t("schedules.confessions.note")}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="adoracao">
              <motion.div {...fadeInUp}>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif flex items-center gap-2">
                      {t("schedules.adoration.title")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[150px]">{t("schedules.table.time")}</TableHead>
                          <TableHead>{t("schedules.table.location")}</TableHead>
                          <TableHead className="text-right">{t("schedules.table.observation")}</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {horariosMissa.adoracao.map((item, index) => (
                          <TableRow key={index} className={item.destaque ? "bg-accent/5" : ""}>
                            <TableCell className="font-medium">
                              <div className="flex items-center gap-2">
                                {item.destaque && (
                                  <span className="w-2 h-2 rounded-full bg-accent" />
                                )}
                                {item.hora}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-muted-foreground" />
                                {t(`schedules.locations.${item.localKey}`)}
                              </div>
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground">
                              {t(`schedules.adoration.observations.${item.observacaoKey}`)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Capelas Rotativo */}
      <section className="heritage-section bg-secondary/30">
        <div className="heritage-container">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-2xl font-semibold mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-accent" />
                {t("schedules.rotativeSystem.title")}
              </h2>
              <p className="text-muted-foreground mb-6">
                {t("schedules.rotativeSystem.description")}
              </p>
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{t("schedules.table.weekOfMonth")}</TableHead>
                        <TableHead>{t("schedules.table.chapel")}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {capelasRotativoKeys.map((weekKey, index) => (
                        <TableRow key={weekKey}>
                          <TableCell className="font-medium">
                            {t(`schedules.rotativeSystem.weeks.${weekKey}`)}
                          </TableCell>
                          <TableCell>{capelasNames[index]}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
              <p className="text-sm text-muted-foreground mt-4">
                {t("schedules.rotativeSystem.timeNote")}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-2xl font-semibold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-accent" />
                {t("schedules.calendar.title")}
              </h2>
              <p className="text-muted-foreground mb-6">
                {t("schedules.calendar.description")}
              </p>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    <Download className="w-4 h-4 mr-2" />
                    {t("schedules.calendar.googleCalendar")}
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    <Download className="w-4 h-4 mr-2" />
                    {t("schedules.calendar.download")}
                  </a>
                </Button>
              </div>

              <div className="mt-8 p-4 bg-card rounded-lg border border-border">
                <h3 className="font-medium mb-2">{tCommon("contact.questions")}</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {tCommon("contact.officeAvailable")}
                </p>
                <p className="text-sm">
                  <strong>{tCommon("contact.phone")}:</strong> (+351) 261 816 170
                </p>
                <p className="text-sm text-muted-foreground">
                  {tCommon("contact.hours")}
                </p>
              </div>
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
            <h2 className="font-serif text-3xl font-semibold mb-4">
              {t("schedules.cta.title")}
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-6">
              {t("schedules.cta.description")}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild variant="secondary" size="lg">
                <Link to="/paroquia/templos">
                  <MapPin className="w-5 h-5 mr-2" />
                  {t("schedules.cta.temples")}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground/30 hover:bg-primary-foreground/10">
                <Link to="/contacto">
                  {t("schedules.cta.contact")}
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Horarios;
