import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { 
  Clock, 
  BookOpen, 
  Calendar, 
  Headphones, 
  Church, 
  Heart,
  ArrowRight,
  MapPin,
  Bell,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  usePublicAvisos,
  usePublicEventos,
  usePublicHorarios,
  useLatestHomilia,
  diasSemana,
  formatTime,
  formatDuration,
  formatDatePt,
  formatEventDate,
} from "@/hooks/usePublicData";
import {
  HorariosSkeleton,
  AvisosSkeleton,
  EventosSkeleton,
  HomiliaSkeleton,
} from "@/components/home/HomeSkeletons";
import { LiturgicalBadge } from "@/components/LiturgicalBadge";
import { useLiturgicalColor } from "@/hooks/useLiturgicalColor";
import { LiturgicalColorDemo } from "@/components/LiturgicalColorDemo";

// Static mock data for liturgia do dia (would come from external API in future)
const mockLiturgiaHoje = {
  data: new Date().toLocaleDateString("pt-PT", { day: "numeric", month: "long", year: "numeric" }),
  semana: "3ª Semana",
  santo: "São Timóteo e São Tito",
  primeiraLeitura: "2 Tim 1, 1-8",
  salmo: "Salmo 95",
  evangelho: "Mc 3, 31-35",
  tituloEvangelho: "Quem fizer a vontade de Deus, esse é meu irmão",
};

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// Helper to get display day for horarios - moved inside component for i18n
const Index = () => {
  const { t } = useTranslation("home");
  
  // Fetch dynamic data
  const { data: avisos, isLoading: avisosLoading } = usePublicAvisos(3);
  const { data: eventos, isLoading: eventosLoading } = usePublicEventos(3);
  const { data: horarios, isLoading: horariosLoading } = usePublicHorarios();
  const { data: ultimaHomilia, isLoading: homiliaLoading } = useLatestHomilia();

  // Process horarios for display - get main ones (destacados)
  const horariosDestaque = horarios?.slice(0, 4) || [];

  // Helper to get display day for horarios
  const getDisplayDay = (diaSemana: number, tipo: string): string => {
    if (tipo === "ferial") return t("massSchedule.weekdays");
    if (diaSemana === 0) return t("massSchedule.sunday");
    if (diaSemana === 6) return t("massSchedule.saturday");
    return diasSemana[diaSemana];
  };

  return (
    <>
      {/* Hero Section - Impactante */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background image with overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1548625149-fc4a29cf7092?q=80&w=2070&auto=format&fit=crop')`,
          }}
        />
        
        {/* Dark gradient overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-heritage-stone/80 via-heritage-stone/70 to-heritage-stone/90" />
        
        {/* Subtle pattern overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="heritage-container relative z-10 text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl mx-auto"
          >
            {/* UNESCO Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-accent/20 backdrop-blur-sm border border-accent/30"
            >
              <span className="text-accent font-semibold text-sm tracking-wide uppercase">
                ✦ Património Mundial da UNESCO ✦
              </span>
            </motion.div>

            {/* Ornament - decorative, uses brand gold */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-20 bg-gradient-to-r from-transparent to-brand" />
              <Church className="w-10 h-10 text-brand drop-shadow-lg" />
              <div className="h-px w-20 bg-gradient-to-l from-transparent to-brand" />
            </div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 drop-shadow-lg tracking-tight">
              Paróquia de Santo André
            </h1>
            <p className="text-2xl md:text-3xl text-brand font-serif mb-3 drop-shadow-md">
              Mafra
            </p>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 drop-shadow-sm">
              Servindo a comunidade há mais de 700 anos
            </p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-brand-light shadow-gold hover:scale-[1.02] transition-all duration-200 text-base px-8">
                <Link to="/liturgia/horarios">
                  <Clock className="w-5 h-5 mr-2" />
                  Horários de Missas
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10 hover:border-white/60 backdrop-blur-sm text-base px-8">
                <Link to="/contacto">
                  Contactar Secretaria
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center p-1.5"
          >
            <div className="w-1.5 h-2.5 bg-white/60 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Liturgia do Dia - Quick Widget */}
      <section className="heritage-section bg-card border-y border-border">
        <div className="heritage-container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <Card className="border-accent/20 shadow-heritage overflow-hidden">
              <CardHeader className="bg-secondary/50 border-b border-border">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-6 h-6 text-accent" />
                    <div>
                      <CardTitle className="font-serif text-xl">{t("liturgy.title")}</CardTitle>
                      <p className="text-sm text-muted-foreground">{mockLiturgiaHoje.data}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <LiturgicalBadge size="sm" />
                    <Badge variant="outline">{mockLiturgiaHoje.semana}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">{t("liturgy.firstReading")}</p>
                    <p className="font-serif text-lg">{mockLiturgiaHoje.primeiraLeitura}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">{t("liturgy.psalm")}</p>
                    <p className="font-serif text-lg">{mockLiturgiaHoje.salmo}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">{t("liturgy.gospel")}</p>
                    <p className="font-serif text-lg">{mockLiturgiaHoje.evangelho}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">{t("liturgy.saintOfDay")}</p>
                    <p className="font-serif text-lg">{mockLiturgiaHoje.santo}</p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                  <p className="text-sm text-muted-foreground italic">
                    "{mockLiturgiaHoje.tituloEvangelho}"
                  </p>
                  <Button asChild variant="ghost" size="sm" className="text-accent hover:text-accent">
                    <Link to="/liturgia/diaria">
                      {t("liturgy.viewFullReadings")}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Demo Cores Litúrgicas */}
      <section className="heritage-section bg-secondary/20">
        <div className="heritage-container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <LiturgicalColorDemo />
          </motion.div>
        </div>
      </section>

      {/* Horários de Missas */}
      <section className="heritage-section">
        <div className="heritage-container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-10">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-3">
                {t("massSchedule.title")}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t("massSchedule.subtitle")}
              </p>
            </motion.div>

            {horariosLoading ? (
              <HorariosSkeleton />
            ) : horariosDestaque.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                {horariosDestaque.map((horario, index) => (
                  <motion.div key={horario.id} variants={fadeInUp}>
                    <Card className={`h-full hover:shadow-heritage-lg hover:-translate-y-1 transition-all duration-300 ${index === 0 ? 'border-accent shadow-gold ring-1 ring-accent/20' : 'border-border'}`}>
                      <CardContent className="p-6 text-center">
                        <p className="text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
                          {getDisplayDay(horario.dia_semana, horario.tipo)}
                        </p>
                        <p className="font-serif text-4xl font-bold text-foreground mb-3">
                          {formatTime(horario.hora)}
                        </p>
                        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 text-accent" />
                          {horario.local}
                        </div>
                        {horario.observacao && (
                          <p className="text-xs text-muted-foreground mt-2">
                            ({horario.observacao})
                          </p>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">{t("massSchedule.noSchedules")}</p>
              </div>
            )}

            <div className="text-center">
              <Button asChild variant="outline" size="lg" className="hover:border-accent hover:text-accent transition-colors">
                <Link to="/liturgia/horarios">
                  {t("massSchedule.viewAll")}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Avisos Paroquiais */}
      <section className="heritage-section bg-secondary/30">
        <div className="heritage-container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="flex items-center justify-between mb-10 flex-wrap gap-4">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-2">
                  {t("notices.title")}
                </h2>
                <p className="text-muted-foreground">
                  {t("notices.subtitle")}
                </p>
              </div>
              <Button asChild variant="ghost" className="text-accent hover:text-accent">
                <Link to="/avisos">
                  {t("notices.viewAll")}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </motion.div>

            {avisosLoading ? (
              <AvisosSkeleton />
            ) : avisos && avisos.length > 0 ? (
              <div className="grid md:grid-cols-3 gap-6">
                {avisos.map((aviso) => (
                  <motion.div key={aviso.id} variants={fadeInUp}>
                    <Card className="h-full hover:shadow-heritage transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-3 mb-4">
                          <div className={`p-2 rounded-full ${
                            aviso.tipo === 'urgente' 
                              ? 'bg-destructive/10 text-destructive' 
                              : aviso.tipo === 'importante'
                              ? 'bg-accent/10 text-accent'
                              : 'bg-muted text-muted-foreground'
                          }`}>
                            <Bell className="w-4 h-4" />
                          </div>
                          <div className="flex-1">
                            <Badge variant={
                              aviso.tipo === 'urgente' ? 'destructive' : 
                              aviso.tipo === 'importante' ? 'default' : 'secondary'
                            } className="mb-2">
                              {t(`notices.types.${aviso.tipo}`)}
                            </Badge>
                            <h3 className="font-serif font-semibold text-lg">
                              {aviso.titulo}
                            </h3>
                          </div>
                        </div>
                        <p className="text-muted-foreground text-sm line-clamp-3">
                          {aviso.conteudo}
                        </p>
                        {aviso.link_url && (
                          <Button asChild variant="link" size="sm" className="px-0 mt-2 text-accent">
                            <a href={aviso.link_url} target="_blank" rel="noopener noreferrer">
                              {t("notices.learnMore")} <ArrowRight className="w-3 h-3 ml-1" />
                            </a>
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">{t("notices.noNotices")}</p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Próximos Eventos & Última Homilia */}
      <section className="heritage-section">
        <div className="heritage-container">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Próximos Eventos */}
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Calendar className="w-6 h-6 text-accent" />
                  <h2 className="font-serif text-2xl font-semibold">{t("events.title")}</h2>
                </div>
                <Button asChild variant="ghost" size="sm" className="text-accent">
                  <Link to="/comunidade/eventos">
                    {t("events.viewCalendar")}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>

              {eventosLoading ? (
                <EventosSkeleton />
              ) : eventos && eventos.length > 0 ? (
                <div className="space-y-4">
                  {eventos.map((evento) => {
                    const eventDate = formatEventDate(evento.data_inicio);
                    return (
                      <Card key={evento.id} className="hover:shadow-heritage transition-shadow">
                        <CardContent className="p-4 flex items-center gap-4">
                          <div className="flex flex-col items-center justify-center w-14 h-14 rounded-lg bg-secondary text-center">
                            <span className="text-xs text-muted-foreground uppercase">
                              {eventDate.month}
                            </span>
                            <span className="font-serif text-xl font-semibold">
                              {eventDate.day}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium truncate">{evento.titulo}</h3>
                            <p className="text-sm text-muted-foreground">
                              {new Date(evento.data_inicio).toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" })} • {evento.local}
                            </p>
                          </div>
                          <Badge variant="outline" className="shrink-0">
                            {evento.categoria}
                          </Badge>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              ) : (
                <Card className="border-dashed">
                  <CardContent className="p-8 text-center">
                    <Calendar className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
                    <p className="text-muted-foreground">{t("events.noEvents")}</p>
                  </CardContent>
                </Card>
              )}
            </motion.div>

            {/* Última Homilia */}
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Headphones className="w-6 h-6 text-accent" />
                  <h2 className="font-serif text-2xl font-semibold">{t("homilies.title")}</h2>
                </div>
                <Button asChild variant="ghost" size="sm" className="text-accent">
                  <Link to="/homilias">
                    {t("homilies.viewArchive")}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>

              {homiliaLoading ? (
                <HomiliaSkeleton />
              ) : ultimaHomilia ? (
                <Card className="overflow-hidden">
                  <div className="aspect-video bg-gradient-to-br from-heritage-stone to-heritage-stone-light flex items-center justify-center">
                    <div className="text-center text-primary-foreground p-6">
                      <p className="text-sm opacity-80 mb-2">{ultimaHomilia.tempo_liturgico || "Tempo Comum"}</p>
                      <h3 className="font-serif text-xl md:text-2xl font-semibold mb-4">
                        "{ultimaHomilia.titulo}"
                      </h3>
                      {ultimaHomilia.evangelho_referencia && (
                        <Badge className="bg-accent text-accent-foreground">
                          {ultimaHomilia.evangelho_referencia}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="font-medium">{t("homilies.pastor")}</p>
                        <p className="text-sm text-muted-foreground">{formatDatePt(ultimaHomilia.data)}</p>
                      </div>
                      <p className="text-sm text-muted-foreground">{formatDuration(ultimaHomilia.duracao)}</p>
                    </div>
                    
                    {/* Audio player placeholder */}
                    <div className="bg-secondary rounded-lg p-4">
                      <div className="flex items-center gap-4">
                        <Button size="icon" className="bg-accent hover:bg-heritage-gold-dark shrink-0" asChild>
                          <a href={ultimaHomilia.audio_url} target="_blank" rel="noopener noreferrer">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z"/>
                            </svg>
                          </a>
                        </Button>
                        <div className="flex-1">
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full w-0 bg-accent rounded-full" />
                          </div>
                          <div className="flex justify-between text-xs text-muted-foreground mt-1">
                            <span>0:00</span>
                            <span>{formatDuration(ultimaHomilia.duracao)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-dashed">
                  <CardContent className="p-8 text-center">
                    <Headphones className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
                    <p className="text-muted-foreground">{t("homilies.noHomilies")}</p>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTAs Section */}
      <section className="heritage-section bg-primary text-primary-foreground">
        <div className="heritage-container">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {/* Batismo */}
            <motion.div variants={fadeInUp} className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                <Heart className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">{t("cta.baptism.title")}</h3>
              <p className="text-primary-foreground/80 mb-4 text-sm">
                {t("cta.baptism.description")}
              </p>
              <Button asChild variant="secondary" size="sm">
                <Link to="/sacramentos/batismo">
                  {t("cta.baptism.button")}
                </Link>
              </Button>
            </motion.div>

            {/* Casamento */}
            <motion.div variants={fadeInUp} className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">{t("cta.marriage.title")}</h3>
              <p className="text-primary-foreground/80 mb-4 text-sm">
                {t("cta.marriage.description")}
              </p>
              <Button asChild variant="secondary" size="sm">
                <Link to="/sacramentos/casamento">
                  {t("cta.marriage.button")}
                </Link>
              </Button>
            </motion.div>

            {/* Catequese */}
            <motion.div variants={fadeInUp} className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">{t("cta.catechesis.title")}</h3>
              <p className="text-primary-foreground/80 mb-4 text-sm">
                {t("cta.catechesis.description")}
              </p>
              <Button asChild variant="secondary" size="sm">
                <Link to="/catequese">
                  {t("cta.catechesis.button")}
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Index;
