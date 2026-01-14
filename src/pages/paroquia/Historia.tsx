import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BookOpen, Church, Landmark, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const timelineEvents = [
  {
    ano: "1278",
    titulo: "Origens Medievais",
    descricao: "Primeira referência documentada à Igreja de Santo André de Mafra, numa época em que a povoação era ainda pequena mas já possuía comunidade cristã organizada."
  },
  {
    ano: "1344",
    titulo: "Estabelecimento Paroquial",
    descricao: "A paróquia é formalmente constituída, estabelecendo-se como centro espiritual da região. A Igreja de Santo André torna-se a matriz da comunidade."
  },
  {
    ano: "1519",
    titulo: "Reconstrução Manuelina",
    descricao: "A Igreja de Santo André é reconstruída no estilo manuelino, recebendo o notável portal que ainda hoje podemos admirar."
  },
  {
    ano: "1717",
    titulo: "Início das Obras do Palácio",
    descricao: "D. João V ordena a construção do grandioso Palácio-Convento de Mafra, que incluirá a imponente Basílica Real."
  },
  {
    ano: "1730",
    titulo: "Consagração da Basílica",
    descricao: "A Basílica de Mafra é solenemente consagrada em cerimónia presidida pelo Patriarca de Lisboa, tornando-se um dos maiores templos de Portugal."
  },
  {
    ano: "1834",
    titulo: "Extinção das Ordens Religiosas",
    descricao: "Com a extinção das ordens religiosas, os frades arrábidos abandonam o convento e a Basílica passa a estar sob administração da paróquia."
  },
  {
    ano: "1910",
    titulo: "Classificação Monumental",
    descricao: "A Igreja de Santo André é classificada como Monumento Nacional, reconhecendo o seu valor histórico e artístico."
  },
  {
    ano: "2019",
    titulo: "Património Mundial UNESCO",
    descricao: "O conjunto do Palácio Nacional e Basílica de Mafra é inscrito na lista do Património Mundial da UNESCO, como 'Real Edifício de Mafra'."
  },
  {
    ano: "Hoje",
    titulo: "Comunidade Viva",
    descricao: "Com mais de 26 mil seguidores nas redes sociais e uma comunidade ativa, a Paróquia de Mafra continua a sua missão de evangelização e serviço há mais de 700 anos."
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const Historia = () => {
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
              <BookOpen className="w-8 h-8 text-accent" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4">
              Nossa História
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Mais de 700 anos de fé, tradição e serviço à comunidade de Mafra
            </p>
          </motion.div>
        </div>
      </section>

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
              A Paróquia de Santo André de Mafra é uma comunidade católica viva, 
              enraizada numa história de fé que remonta ao século XIII. Dos antigos 
              muros da Igreja de Santo André à majestosa Basílica do Palácio Nacional, 
              somos herdeiros de uma tradição espiritual que atravessa gerações.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Hoje, esta herança expressa-se numa comunidade dinâmica que celebra 
              a fé nos nossos 8 templos, serve os mais necessitados através do 
              Centro Social Paroquial, e forma as novas gerações na catequese. 
              Somos chamados a ser sinal do amor de Deus para Mafra e para o mundo.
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
            Marcos da Nossa História
          </motion.h2>

          <div className="relative">
            {/* Linha central */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block" />

            <div className="space-y-8 md:space-y-12">
              {timelineEvents.map((event, index) => (
                <motion.div
                  key={event.ano}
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
                            {event.ano}
                          </div>
                          <div>
                            <h3 className="font-serif font-semibold text-xl mb-2">
                              {event.titulo}
                            </h3>
                            <p className="text-muted-foreground text-sm">
                              {event.descricao}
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
                    alt="Igreja de Santo André"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-white/80 text-sm">Monumento Nacional</span>
                    <h3 className="text-white font-serif text-2xl font-semibold">
                      Igreja de Santo André
                    </h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4">
                    A Igreja Matriz de Santo André, classificada como Monumento Nacional, 
                    é o coração espiritual da paróquia desde o século XIII. O seu portal 
                    manuelino e retábulo barroco testemunham séculos de devoção.
                  </p>
                  <Button asChild variant="outline">
                    <Link to="/paroquia/templos">
                      Conhecer nossos templos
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
                    alt="Basílica de Mafra"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-white/80 text-sm">Património Mundial UNESCO</span>
                    <h3 className="text-white font-serif text-2xl font-semibold">
                      Basílica de Mafra
                    </h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <p className="text-muted-foreground mb-4">
                    A monumental Basílica do Palácio Nacional de Mafra, classificada 
                    Património Mundial da UNESCO em 2019, é um dos expoentes máximos 
                    do barroco português e local de celebração eucarística.
                  </p>
                  <Button asChild variant="outline">
                    <Link to="/paroquia/templos">
                      Visitar a Basílica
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
              Faça Parte Desta História
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-6">
              Junte-se à nossa comunidade e continue a escrever os próximos 
              capítulos desta história de fé.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild variant="secondary" size="lg">
                <Link to="/liturgia/horarios">
                  <Church className="w-5 h-5 mr-2" />
                  Participar numa Missa
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground/30 hover:bg-primary-foreground/10">
                <Link to="/comunidade/grupos">
                  Conhecer os Grupos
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
