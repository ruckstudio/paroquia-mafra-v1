import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Clock, 
  BookOpen, 
  Calendar, 
  Headphones, 
  Church, 
  Heart,
  ArrowRight,
  MapPin,
  Bell
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Mock data - será substituído por dados do Supabase
const mockMissas = [
  { dia: "Domingo", hora: "10:00", local: "Basílica de Mafra", destaque: true },
  { dia: "Domingo", hora: "12:00", local: "Igreja de Santo André", destaque: false },
  { dia: "Sábado", hora: "18:00", local: "Basílica de Mafra", destaque: true },
  { dia: "Dias de Semana", hora: "09:00", local: "Basílica de Mafra", destaque: false },
];

const mockAvisos = [
  {
    id: 1,
    tipo: "urgente",
    titulo: "Inscrições Catequese 2024/2025",
    descricao: "As inscrições para o novo ano catequético estão abertas até 15 de Setembro.",
    data: "2024-09-01",
  },
  {
    id: 2,
    tipo: "importante",
    titulo: "Festa de Santo André",
    descricao: "Celebração do padroeiro da paróquia no dia 30 de Novembro.",
    data: "2024-11-30",
  },
  {
    id: 3,
    tipo: "informativo",
    titulo: "Novo horário da secretaria",
    descricao: "A partir de Outubro, a secretaria funcionará das 9h30 às 18h.",
    data: "2024-10-01",
  },
];

const mockLiturgiaHoje = {
  data: "14 de Janeiro de 2026",
  tempoLiturgico: "Tempo Comum",
  semana: "1ª Semana",
  corLiturgica: "verde",
  santo: "São Félix de Nola",
  primeiraLeitura: "1 Sam 1, 9-20",
  salmo: "Salmo 83",
  evangelho: "Mc 1, 21-28",
  tituloEvangelho: "Jesus ensina com autoridade",
};

const mockProximosEventos = [
  {
    id: 1,
    titulo: "Adoração Eucarística",
    data: "17 Jan",
    hora: "18:00",
    local: "Basílica",
    tipo: "liturgico",
  },
  {
    id: 2,
    titulo: "Encontro de Jovens",
    data: "20 Jan",
    hora: "20:00",
    local: "Salão Paroquial",
    tipo: "formativo",
  },
  {
    id: 3,
    titulo: "Ensaio do Coro",
    data: "22 Jan",
    hora: "21:00",
    local: "Igreja",
    tipo: "cultural",
  },
];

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

const Index = () => {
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

            {/* Ornament */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="h-px w-20 bg-gradient-to-r from-transparent to-accent" />
              <Church className="w-10 h-10 text-accent drop-shadow-lg" />
              <div className="h-px w-20 bg-gradient-to-l from-transparent to-accent" />
            </div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 drop-shadow-lg tracking-tight">
              Paróquia de Santo André
            </h1>
            <p className="text-2xl md:text-3xl text-accent font-serif mb-3 drop-shadow-md">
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
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-heritage-gold-light shadow-gold hover:scale-[1.02] transition-all duration-200 text-base px-8">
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
                      <CardTitle className="font-serif text-xl">Liturgia do Dia</CardTitle>
                      <p className="text-sm text-muted-foreground">{mockLiturgiaHoje.data}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="liturgy-green">
                      {mockLiturgiaHoje.tempoLiturgico}
                    </Badge>
                    <Badge variant="outline">{mockLiturgiaHoje.semana}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">1ª Leitura</p>
                    <p className="font-serif text-lg">{mockLiturgiaHoje.primeiraLeitura}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Salmo</p>
                    <p className="font-serif text-lg">{mockLiturgiaHoje.salmo}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Evangelho</p>
                    <p className="font-serif text-lg">{mockLiturgiaHoje.evangelho}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Santo do Dia</p>
                    <p className="font-serif text-lg">{mockLiturgiaHoje.santo}</p>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                  <p className="text-sm text-muted-foreground italic">
                    "{mockLiturgiaHoje.tituloEvangelho}"
                  </p>
                  <Button asChild variant="ghost" size="sm" className="text-accent hover:text-accent">
                    <Link to="/liturgia/diaria">
                      Ver leituras completas
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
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
                Horários de Missas
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Celebrações eucarísticas na Basílica de Mafra e nos templos da paróquia
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              {mockMissas.map((missa, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className={`h-full hover:shadow-heritage-lg hover:-translate-y-1 transition-all duration-300 ${missa.destaque ? 'border-accent shadow-gold ring-1 ring-accent/20' : 'border-border'}`}>
                    <CardContent className="p-6 text-center">
                      <p className="text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
                        {missa.dia}
                      </p>
                      <p className="font-serif text-4xl font-bold text-foreground mb-3">
                        {missa.hora}
                      </p>
                      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 text-accent" />
                        {missa.local}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="text-center">
              <Button asChild variant="outline" size="lg" className="hover:border-accent hover:text-accent transition-colors">
                <Link to="/liturgia/horarios">
                  Ver todos os horários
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
                  Avisos Paroquiais
                </h2>
                <p className="text-muted-foreground">
                  Informações importantes da nossa comunidade
                </p>
              </div>
              <Button asChild variant="ghost" className="text-accent hover:text-accent">
                <Link to="/avisos">
                  Ver todos
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {mockAvisos.map((aviso) => (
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
                        <div>
                          <Badge variant={
                            aviso.tipo === 'urgente' ? 'destructive' : 
                            aviso.tipo === 'importante' ? 'default' : 'secondary'
                          } className="mb-2">
                            {aviso.tipo}
                          </Badge>
                          <h3 className="font-serif font-semibold text-lg">
                            {aviso.titulo}
                          </h3>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm">
                        {aviso.descricao}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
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
                  <h2 className="font-serif text-2xl font-semibold">Próximos Eventos</h2>
                </div>
                <Button asChild variant="ghost" size="sm" className="text-accent">
                  <Link to="/comunidade/eventos">
                    Ver calendário
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>

              <div className="space-y-4">
                {mockProximosEventos.map((evento) => (
                  <Card key={evento.id} className="hover:shadow-heritage transition-shadow">
                    <CardContent className="p-4 flex items-center gap-4">
                      <div className="flex flex-col items-center justify-center w-14 h-14 rounded-lg bg-secondary text-center">
                        <span className="text-xs text-muted-foreground uppercase">
                          {evento.data.split(' ')[1]}
                        </span>
                        <span className="font-serif text-xl font-semibold">
                          {evento.data.split(' ')[0]}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium">{evento.titulo}</h3>
                        <p className="text-sm text-muted-foreground">
                          {evento.hora} • {evento.local}
                        </p>
                      </div>
                      <Badge variant="outline" className="shrink-0">
                        {evento.tipo}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>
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
                  <h2 className="font-serif text-2xl font-semibold">Última Homilia</h2>
                </div>
                <Button asChild variant="ghost" size="sm" className="text-accent">
                  <Link to="/homilias">
                    Ver arquivo
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>

              <Card className="overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-heritage-stone to-heritage-stone-light flex items-center justify-center">
                  <div className="text-center text-primary-foreground p-6">
                    <p className="text-sm opacity-80 mb-2">2º Domingo do Tempo Comum</p>
                    <h3 className="font-serif text-xl md:text-2xl font-semibold mb-4">
                      "O chamamento dos primeiros discípulos"
                    </h3>
                    <Badge className="bg-accent text-accent-foreground">
                      Jo 1, 35-42
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="font-medium">Padre Lourenço Lino</p>
                      <p className="text-sm text-muted-foreground">12 de Janeiro de 2026</p>
                    </div>
                    <p className="text-sm text-muted-foreground">12:34</p>
                  </div>
                  
                  {/* Audio player placeholder */}
                  <div className="bg-secondary rounded-lg p-4">
                    <div className="flex items-center gap-4">
                      <Button size="icon" className="bg-accent hover:bg-heritage-gold-dark shrink-0">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      </Button>
                      <div className="flex-1">
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full w-0 bg-accent rounded-full" />
                        </div>
                        <div className="flex justify-between text-xs text-muted-foreground mt-1">
                          <span>0:00</span>
                          <span>12:34</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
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
              <h3 className="font-serif text-xl font-semibold mb-2">Pedir Batismo</h3>
              <p className="text-primary-foreground/80 mb-4 text-sm">
                O primeiro sacramento. Agende o batismo do seu filho.
              </p>
              <Button asChild variant="secondary" size="sm">
                <Link to="/sacramentos/batismo">
                  Fazer pedido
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
              <h3 className="font-serif text-xl font-semibold mb-2">Pedir Casamento</h3>
              <p className="text-primary-foreground/80 mb-4 text-sm">
                Celebre o seu amor na nossa histórica Basílica.
              </p>
              <Button asChild variant="secondary" size="sm">
                <Link to="/sacramentos/casamento">
                  Fazer pedido
                </Link>
              </Button>
            </motion.div>

            {/* Catequese */}
            <motion.div variants={fadeInUp} className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/20 flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-serif text-xl font-semibold mb-2">Inscrever Catequese</h3>
              <p className="text-primary-foreground/80 mb-4 text-sm">
                Formação cristã para crianças e jovens.
              </p>
              <Button asChild variant="secondary" size="sm">
                <Link to="/catequese">
                  Ver mais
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
