import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Clock, MapPin, Calendar, Bell, Church, Download, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Dados mock - serão substituídos por dados do Supabase
const horariosMissa = {
  dominical: [
    { hora: "10:00", local: "Basílica de Mafra", observacao: "Missa Conventual", destaque: true },
    { hora: "11:00", local: "Igreja de Santo André", observacao: "", destaque: false },
    { hora: "12:00", local: "Basílica de Mafra", observacao: "", destaque: false },
    { hora: "09:00", local: "Capelas (rotativo)", observacao: "Rotativo semanal", destaque: false },
  ],
  sabado: [
    { hora: "09:00", local: "Igreja de Santo André", observacao: "", destaque: false },
    { hora: "18:00", local: "Basílica de Mafra", observacao: "Missa Vespertina", destaque: true },
  ],
  ferial: [
    { hora: "09:00", local: "Basílica de Mafra", observacao: "Segunda a Sexta", destaque: false },
  ],
  confissoes: [
    { hora: "17:00 - 18:00", local: "Basílica de Mafra", observacao: "Sábados", destaque: false },
    { hora: "09:30 - 10:00", local: "Basílica de Mafra", observacao: "Dias de Semana", destaque: false },
  ],
  adoracao: [
    { hora: "18:00 - 19:00", local: "Basílica de Mafra", observacao: "Quintas-feiras", destaque: false },
    { hora: "1º Sexta", local: "Basílica de Mafra", observacao: "Adoração Mensal", destaque: true },
  ],
};

const capelasRotativo = [
  { semana: "1ª Semana", capela: "Achada" },
  { semana: "2ª Semana", capela: "Murgueira" },
  { semana: "3ª Semana", capela: "Barreiralva" },
  { semana: "4ª Semana", capela: "Murtais" },
  { semana: "5ª Semana", capela: "Zambujal" },
];

const aviso = {
  ativo: true,
  tipo: "importante",
  mensagem: "Devido às obras de restauro, algumas missas programadas para a Basílica podem sofrer alterações. Confirme sempre através do telefone da secretaria."
};

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const Horarios = () => {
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
              <Clock className="w-8 h-8 text-accent" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-accent" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4">
              Horários das Celebrações
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Junte-se a nós em qualquer das nossas celebrações. Será sempre bem-vindo, 
              seja paroquiano há anos ou esteja apenas de passagem.
            </p>
          </motion.div>
        </div>
      </section>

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
                <p className="font-medium text-foreground">Aviso Importante</p>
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
                <TabsTrigger value="domingo">Domingo</TabsTrigger>
                <TabsTrigger value="sabado">Sábado</TabsTrigger>
                <TabsTrigger value="semana">Dias de Semana</TabsTrigger>
                <TabsTrigger value="confissoes">Confissões</TabsTrigger>
                <TabsTrigger value="adoracao">Adoração</TabsTrigger>
              </TabsList>
            </motion.div>

            <TabsContent value="domingo">
              <motion.div {...fadeInUp}>
                <Card>
                  <CardHeader>
                    <CardTitle className="font-serif flex items-center gap-2">
                      <Church className="w-5 h-5 text-accent" />
                      Missas Dominicais
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[100px]">Horário</TableHead>
                          <TableHead>Local</TableHead>
                          <TableHead className="text-right">Observação</TableHead>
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
                                {missa.local}
                              </div>
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground">
                              {missa.observacao}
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
                      Missas de Sábado
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[100px]">Horário</TableHead>
                          <TableHead>Local</TableHead>
                          <TableHead className="text-right">Observação</TableHead>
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
                                {missa.local}
                              </div>
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground">
                              {missa.observacao}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <p className="text-sm text-muted-foreground mt-4">
                      A missa vespertina de sábado (18h) satisfaz a obrigação dominical.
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
                      Missas Feriais
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[100px]">Horário</TableHead>
                          <TableHead>Local</TableHead>
                          <TableHead className="text-right">Observação</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {horariosMissa.ferial.map((missa, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{missa.hora}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-muted-foreground" />
                                {missa.local}
                              </div>
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground">
                              {missa.observacao}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <p className="text-sm text-muted-foreground mt-4">
                      Não há missa ferial às segundas-feiras. Em dias santos de guarda, 
                      consulte os avisos para horários especiais.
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
                      Sacramento da Reconciliação
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[150px]">Horário</TableHead>
                          <TableHead>Local</TableHead>
                          <TableHead className="text-right">Dia</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {horariosMissa.confissoes.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{item.hora}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-muted-foreground" />
                                {item.local}
                              </div>
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground">
                              {item.observacao}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <p className="text-sm text-muted-foreground mt-4">
                      As confissões podem ser agendadas fora destes horários através 
                      da secretaria paroquial.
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
                      Adoração Eucarística
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[150px]">Horário</TableHead>
                          <TableHead>Local</TableHead>
                          <TableHead className="text-right">Observação</TableHead>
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
                                {item.local}
                              </div>
                            </TableCell>
                            <TableCell className="text-right text-muted-foreground">
                              {item.observacao}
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
                Sistema Rotativo das Capelas
              </h2>
              <p className="text-muted-foreground mb-6">
                As missas dominicais nas capelas rurais funcionam em regime rotativo, 
                alternando semanalmente entre as diferentes comunidades.
              </p>
              <Card>
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Semana do Mês</TableHead>
                        <TableHead>Capela</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {capelasRotativo.map((item, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{item.semana}</TableCell>
                          <TableCell>{item.capela}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
              <p className="text-sm text-muted-foreground mt-4">
                Horário: 09:00 • Confirme sempre com a secretaria
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-2xl font-semibold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-accent" />
                Adicionar ao Calendário
              </h2>
              <p className="text-muted-foreground mb-6">
                Nunca perca uma celebração. Adicione os horários das missas ao 
                seu calendário pessoal.
              </p>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    <Download className="w-4 h-4 mr-2" />
                    Adicionar ao Google Calendar
                  </a>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    <Download className="w-4 h-4 mr-2" />
                    Descarregar ficheiro iCal (.ics)
                  </a>
                </Button>
              </div>

              <div className="mt-8 p-4 bg-card rounded-lg border border-border">
                <h3 className="font-medium mb-2">Dúvidas sobre horários?</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  A secretaria paroquial está disponível para esclarecer qualquer dúvida.
                </p>
                <p className="text-sm">
                  <strong>Tel:</strong> (+351) 261 816 170
                </p>
                <p className="text-sm text-muted-foreground">
                  Seg-Sex: 9h30-12h30, 14h30-18h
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
              Venha Celebrar Connosco
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-6">
              Seja para a missa dominical, para uma confissão ou simplesmente para 
              um momento de oração, as portas dos nossos templos estão abertas para si.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild variant="secondary" size="lg">
                <Link to="/paroquia/templos">
                  <MapPin className="w-5 h-5 mr-2" />
                  Ver Nossos Templos
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary-foreground/30 hover:bg-primary-foreground/10">
                <Link to="/liturgia/diaria">
                  Liturgia do Dia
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
