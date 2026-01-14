import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, Clock, Phone, Mail, Calendar, ExternalLink, Church } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const templos = [
  {
    id: "basilica",
    nome: "Basílica de Mafra",
    tipo: "Basílica",
    descricao: "A Basílica do Palácio Nacional de Mafra é um dos mais importantes monumentos do barroco português. Classificada como Património Mundial da UNESCO desde 2019, possui 6 órgãos históricos e um carrilhão de 98 sinos.",
    endereco: "Terreiro D. João V, 2640-492 Mafra",
    coordenadas: { lat: 38.9369587, lng: -9.3259297 },
    horariosMissa: [
      { dia: "Domingo", hora: "10:00", observacao: "Missa Conventual" },
      { dia: "Domingo", hora: "12:00", observacao: "" },
      { dia: "Sábado", hora: "18:00", observacao: "Missa Vespertina" },
      { dia: "Dias de Semana", hora: "09:00", observacao: "" },
    ],
    destaque: true,
    unesco: true,
    imagePlaceholder: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800",
  },
  {
    id: "santo-andre",
    nome: "Igreja de Santo André",
    tipo: "Igreja Matriz",
    descricao: "A Igreja de Santo André, classificada como Monumento Nacional, é a igreja matriz da paróquia. De origem medieval (séc. XIII), possui um notável portal manuelino e um belo retábulo-mor barroco.",
    endereco: "Largo General Conde São Januário, 2640-456 Mafra",
    coordenadas: { lat: 38.9364831, lng: -9.3400047 },
    horariosMissa: [
      { dia: "Domingo", hora: "11:00", observacao: "" },
      { dia: "Sábado", hora: "09:00", observacao: "" },
    ],
    destaque: true,
    unesco: false,
    monumentoNacional: true,
    imagePlaceholder: "https://images.unsplash.com/photo-1548625149-fc4a29cf7092?w=800",
  },
  {
    id: "achada",
    nome: "Capela da Achada",
    tipo: "Capela",
    descricao: "Pequena capela rural dedicada a Nossa Senhora, servindo a comunidade da Achada. Local de devoção mariana com tradição secular.",
    endereco: "Achada, Mafra",
    coordenadas: { lat: 38.95, lng: -9.35 },
    horariosMissa: [
      { dia: "Domingo", hora: "09:00", observacao: "Alternado" },
    ],
    destaque: false,
    imagePlaceholder: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800",
  },
  {
    id: "barreira",
    nome: "Capela da Barreira",
    tipo: "Capela",
    descricao: "Capela que serve a comunidade da Barreira, com celebrações eucarísticas regulares e festas tradicionais.",
    endereco: "Barreira, Mafra",
    coordenadas: { lat: 38.94, lng: -9.34 },
    horariosMissa: [
      { dia: "Domingo", hora: "09:00", observacao: "Alternado" },
    ],
    destaque: false,
    imagePlaceholder: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800",
  },
  {
    id: "murgueira",
    nome: "Capela da Murgueira",
    tipo: "Capela",
    descricao: "Capela situada na localidade da Murgueira, com celebrações em regime rotativo com outras capelas da paróquia.",
    endereco: "Murgueira, Mafra",
    coordenadas: { lat: 38.93, lng: -9.33 },
    horariosMissa: [
      { dia: "Domingo", hora: "09:00", observacao: "Rotativo" },
    ],
    destaque: false,
    imagePlaceholder: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800",
  },
  {
    id: "barreiralva",
    nome: "Capela de Barreiralva",
    tipo: "Capela",
    descricao: "Capela rural que serve a comunidade de Barreiralva, integrando o sistema rotativo de celebrações.",
    endereco: "Barreiralva, Mafra",
    coordenadas: { lat: 38.92, lng: -9.32 },
    horariosMissa: [
      { dia: "Domingo", hora: "09:00", observacao: "Rotativo" },
    ],
    destaque: false,
    imagePlaceholder: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800",
  },
  {
    id: "murtais",
    nome: "Capela dos Murtais",
    tipo: "Capela",
    descricao: "Capela situada nos Murtais, com missas em sistema rotativo aos domingos.",
    endereco: "Murtais, Mafra",
    coordenadas: { lat: 38.91, lng: -9.31 },
    horariosMissa: [
      { dia: "Domingo", hora: "09:00", observacao: "Rotativo" },
    ],
    destaque: false,
    imagePlaceholder: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800",
  },
  {
    id: "zambujal",
    nome: "Capela do Zambujal",
    tipo: "Capela",
    descricao: "Capela rural do Zambujal, parte integrante da rede de capelas com celebrações rotativas.",
    endereco: "Zambujal, Mafra",
    coordenadas: { lat: 38.90, lng: -9.30 },
    horariosMissa: [
      { dia: "Domingo", hora: "09:00", observacao: "Rotativo" },
    ],
    destaque: false,
    imagePlaceholder: "https://images.unsplash.com/photo-1544967082-d9d25d867d66?w=800",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const Templos = () => {
  const templosDestaque = templos.filter(t => t.destaque);
  const capelas = templos.filter(t => !t.destaque);

  return (
    <>
      {/* Hero */}
      <section className="bg-heritage-gradient py-16 md:py-24">
        <div className="heritage-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-accent" />
              <Church className="w-8 h-8 text-accent" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4">
              Nossos Templos
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A Paróquia de Santo André de Mafra possui 8 templos, incluindo a 
              majestosa Basílica do Palácio Nacional (Património Mundial UNESCO) 
              e a histórica Igreja Matriz de Santo André.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Templos em Destaque */}
      <section className="heritage-section">
        <div className="heritage-container">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-serif text-3xl font-semibold mb-8 text-center"
          >
            Templos Principais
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
                      alt={templo.nome}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      {templo.unesco && (
                        <Badge className="bg-accent text-accent-foreground">
                          UNESCO
                        </Badge>
                      )}
                      {templo.monumentoNacional && (
                        <Badge variant="secondary">
                          Monumento Nacional
                        </Badge>
                      )}
                    </div>
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Badge variant="outline" className="mb-2">{templo.tipo}</Badge>
                        <CardTitle className="font-serif text-2xl">{templo.nome}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{templo.descricao}</p>
                    
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                      <span>{templo.endereco}</span>
                    </div>

                    <div className="border-t border-border pt-4">
                      <h4 className="font-medium mb-3 flex items-center gap-2">
                        <Clock className="w-4 h-4 text-accent" />
                        Horários de Missa
                      </h4>
                      <div className="space-y-2">
                        {templo.horariosMissa.map((missa, idx) => (
                          <div key={idx} className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">{missa.dia}</span>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{missa.hora}</span>
                              {missa.observacao && (
                                <span className="text-xs text-muted-foreground">({missa.observacao})</span>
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
                          Ver no Mapa
                        </a>
                      </Button>
                      <Button asChild size="sm" className="flex-1 bg-accent hover:bg-heritage-gold-dark">
                        <Link to="/liturgia/horarios">
                          <Calendar className="w-4 h-4 mr-2" />
                          Todos os Horários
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
              Capelas da Paróquia
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              As capelas rurais servem as comunidades das aldeias em regime rotativo, 
              mantendo viva a tradição de fé nas zonas mais afastadas do centro.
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
                    <Badge variant="outline" className="w-fit mb-2">{capela.tipo}</Badge>
                    <CardTitle className="font-serif text-lg">{capela.nome}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">{capela.descricao}</p>
                    
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="w-4 h-4 mt-0.5 text-accent shrink-0" />
                      <span className="text-muted-foreground">{capela.endereco}</span>
                    </div>

                    <div className="border-t border-border pt-3">
                      {capela.horariosMissa.map((missa, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">{missa.dia}</span>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{missa.hora}</span>
                            {missa.observacao && (
                              <Badge variant="secondary" className="text-xs">{missa.observacao}</Badge>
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
              <strong>Nota:</strong> As capelas funcionam em regime rotativo. 
              Consulte o calendário semanal ou contacte a secretaria para confirmar 
              a próxima celebração.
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
              Visite-nos
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-6">
              Seja para uma celebração eucarística, para conhecer o nosso património, 
              ou simplesmente para um momento de oração, será sempre bem-vindo.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild variant="secondary" size="lg">
                <Link to="/liturgia/horarios">
                  <Clock className="w-5 h-5 mr-2" />
                  Ver Horários Completos
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground/30 hover:bg-primary-foreground/10">
                <Link to="/contacto">
                  Contactar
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
