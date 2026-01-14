import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { User, Mail, Phone, Church, Heart, BookOpen, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Paroco = () => {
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
              <User className="w-8 h-8 text-accent" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4">
              O Nosso Pároco
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Padre Lourenço Lino, ao serviço da comunidade de Mafra
            </p>
          </motion.div>
        </div>
      </section>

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
                  alt="Padre Lourenço Lino"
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
                Padre Lourenço Lino
              </h2>
              <p className="text-accent font-medium mb-6">Pároco de Mafra</p>

              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  O Padre Lourenço Lino exerce o seu ministério pastoral na Paróquia 
                  de Santo André de Mafra, servindo a comunidade com dedicação e zelo 
                  apostólico.
                </p>
                <p>
                  Com formação teológica sólida e um coração pastoral sensível às 
                  necessidades do povo de Deus, o Padre Lourenço dedica-se especialmente 
                  à celebração eucarística, à administração dos sacramentos e ao 
                  acompanhamento espiritual dos fiéis.
                </p>
                <p>
                  As suas homilias dominicais, disponíveis no arquivo do portal, 
                  refletem uma reflexão profunda sobre a Palavra de Deus e a sua 
                  aplicação à vida quotidiana.
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <Church className="w-5 h-5 text-accent" />
                  <span>Pároco da Paróquia de Santo André de Mafra</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <BookOpen className="w-5 h-5 text-accent" />
                  <span>Diocese de Lisboa • Patriarcado</span>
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
                  A nossa paróquia é uma família. Aqui, cada pessoa é acolhida como 
                  um irmão, cada celebração é um encontro com Cristo, e cada serviço 
                  prestado ao próximo é uma expressão do amor de Deus. Sejam bem-vindos 
                  a esta comunidade de fé que caminha junta há mais de sete séculos.
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <User className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold">Padre Lourenço Lino</p>
                    <p className="text-sm text-muted-foreground">Pároco de Mafra</p>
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
            O Ministério Pastoral
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Church,
                titulo: "Celebração Eucarística",
                descricao: "Presidindo às missas dominicais e feriais, tornando presente o sacrifício de Cristo."
              },
              {
                icon: Heart,
                titulo: "Sacramentos",
                descricao: "Batismos, casamentos, confissões e unção dos enfermos, acompanhando os fiéis nos momentos importantes."
              },
              {
                icon: BookOpen,
                titulo: "Pregação",
                descricao: "Homilias que iluminam a Palavra de Deus e a aplicam à vida concreta da comunidade."
              },
              {
                icon: User,
                titulo: "Acompanhamento Espiritual",
                descricao: "Disponível para orientação espiritual e aconselhamento pastoral."
              },
              {
                icon: Mail,
                titulo: "Comunicação",
                descricao: "Presente nas redes sociais e agora neste portal, levando a mensagem do Evangelho a todos."
              },
              {
                icon: Phone,
                titulo: "Disponibilidade",
                descricao: "Ao serviço da comunidade, especialmente nos momentos de necessidade e urgência pastoral."
              }
            ].map((item, index) => (
              <motion.div
                key={item.titulo}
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
                    <h3 className="font-serif font-semibold text-lg mb-2">{item.titulo}</h3>
                    <p className="text-sm text-muted-foreground">{item.descricao}</p>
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
                Ouça as Homilias
              </h3>
              <p className="text-primary-foreground/80 mb-4">
                Não pôde estar presente na missa? Ouça as reflexões do Padre Lourenço 
                no nosso arquivo de homilias.
              </p>
              <Button asChild variant="secondary">
                <Link to="/homilias">
                  Arquivo de Homilias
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
                Precisa de Falar?
              </h3>
              <p className="text-primary-foreground/80 mb-4">
                Para assuntos pastorais, agendamento de sacramentos ou orientação 
                espiritual, contacte a secretaria paroquial.
              </p>
              <Button asChild variant="outline" className="border-primary-foreground/30 hover:bg-primary-foreground/10">
                <Link to="/contacto">
                  Contactar Secretaria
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
