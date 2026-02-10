import { useMemo } from "react";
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
import { Skeleton } from "@/components/ui/skeleton";
import PageHero from "@/components/PageHero";
import { useTranslation } from "react-i18next";
import { useHorarios, DIAS_SEMANA, Horario } from "@/hooks/useHorarios";

const capelasRotativoKeys = ["first", "second", "third", "fourth", "fifth"] as const;
const capelasNames = ["Achada", "Murgueira", "Barreiralva", "Murtais", "Zambujal"];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

function HorarioTable({ horarios, t, showDia = false }: { horarios: Horario[]; t: (key: string) => string; showDia?: boolean }) {
  if (horarios.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 py-8 text-muted-foreground">
        <Clock className="h-8 w-8" />
        <p>{t("schedules.noSchedules")}</p>
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          {showDia && <TableHead>{t("schedules.table.day")}</TableHead>}
          <TableHead className="w-[100px]">{t("schedules.table.time")}</TableHead>
          <TableHead>{t("schedules.table.location")}</TableHead>
          <TableHead className="text-right">{t("schedules.table.observation")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {horarios.map((h) => (
          <TableRow key={h.id}>
            {showDia && (
              <TableCell className="text-sm">
                {DIAS_SEMANA[h.dia_semana] ?? h.dia_semana}
              </TableCell>
            )}
            <TableCell className="font-medium">{h.hora?.slice(0, 5)}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                {h.local}
              </div>
            </TableCell>
            <TableCell className="text-right text-muted-foreground">
              {h.observacao || ""}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

function TableSkeleton() {
  return (
    <div className="space-y-3 p-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="flex gap-4">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-24 ml-auto" />
        </div>
      ))}
    </div>
  );
}

const Horarios = () => {
  const { t } = useTranslation("liturgy");
  const { t: tCommon } = useTranslation("common");
  const { horarios, isLoading } = useHorarios({ ativo: true });

  const grouped = useMemo(() => {
    const dominical = horarios.filter((h) => h.tipo === "dominical");
    const domingo = dominical.filter((h) => h.dia_semana === 0);
    const sabado = dominical.filter((h) => h.dia_semana === 6);
    const outrosDominical = dominical.filter((h) => h.dia_semana !== 0 && h.dia_semana !== 6);
    const ferial = horarios.filter((h) => h.tipo === "ferial");
    const especial = horarios.filter((h) => h.tipo === "especial");
    return { domingo: [...domingo, ...outrosDominical], sabado, ferial, especial };
  }, [horarios]);

  const aviso = {
    ativo: true,
    tipo: "importante",
    mensagem: t("schedules.notice.defaultMessage"),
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
              <TabsList className="grid grid-cols-2 md:grid-cols-4 gap-1 w-full max-w-lg">
                <TabsTrigger value="domingo">{t("schedules.tabs.sunday")}</TabsTrigger>
                <TabsTrigger value="sabado">{t("schedules.tabs.saturday")}</TabsTrigger>
                <TabsTrigger value="semana">{t("schedules.tabs.weekdays")}</TabsTrigger>
                <TabsTrigger value="especial">{t("schedules.tabs.special")}</TabsTrigger>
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
                    {isLoading ? <TableSkeleton /> : <HorarioTable horarios={grouped.domingo} t={t} />}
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
                    {isLoading ? <TableSkeleton /> : <HorarioTable horarios={grouped.sabado} t={t} />}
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
                    {isLoading ? <TableSkeleton /> : <HorarioTable horarios={grouped.ferial} t={t} showDia />}
                    <p className="text-sm text-muted-foreground mt-4">
                      {t("schedules.masses.weekday.note")}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="especial">
              <motion.div {...fadeInUp}>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif flex items-center gap-2">
                      <Church className="w-5 h-5 text-accent" />
                      {t("schedules.tabs.special")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {isLoading ? <TableSkeleton /> : <HorarioTable horarios={grouped.especial} t={t} showDia />}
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
