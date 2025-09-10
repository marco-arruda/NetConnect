import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Award, Clock } from "lucide-react"

export default function QuemSomosPage() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6">Nossa História</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-balance mb-6">
              Conectando o Brasil há mais de <span className="text-primary">15 anos</span>
            </h1>
            <p className="text-xl text-muted-foreground text-pretty">
              Somos uma empresa brasileira especializada em soluções de conectividade, comprometida em levar internet de
              qualidade para todos os cantos do país.
            </p>
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">500K+</div>
              <p className="text-muted-foreground">Clientes Ativos</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">15+</div>
              <p className="text-muted-foreground">Anos de Experiência</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">200+</div>
              <p className="text-muted-foreground">Cidades Atendidas</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">99.9%</div>
              <p className="text-muted-foreground">Uptime Garantido</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Nossa Missão</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Democratizar o acesso à internet de alta qualidade, conectando pessoas, empresas e comunidades através
                de tecnologia de ponta e atendimento humanizado.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Acreditamos que uma boa conexão não é apenas sobre velocidade, mas sobre possibilitar sonhos, negócios e
                relacionamentos.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Users className="h-16 w-16 text-primary mx-auto mb-4" />
                  <p className="text-lg font-semibold">Conectando Pessoas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossos Valores</h2>
            <p className="text-xl text-muted-foreground">Os princípios que guiam nossa empresa</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardContent className="pt-8">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">Excelência</h3>
                <p className="text-muted-foreground">
                  Buscamos sempre a melhor qualidade em nossos serviços e atendimento
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardContent className="pt-8">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">Confiabilidade</h3>
                <p className="text-muted-foreground">
                  Garantimos estabilidade e disponibilidade em todos os nossos serviços
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardContent className="pt-8">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-4">Proximidade</h3>
                <p className="text-muted-foreground">
                  Mantemos relacionamento próximo e personalizado com nossos clientes
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossa Trajetória</h2>
            <p className="text-xl text-muted-foreground">Marcos importantes da nossa história</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 w-4 h-4 bg-primary rounded-full"></div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-lg font-bold">2009 - Fundação</h3>
                      <p className="text-muted-foreground">Início das operações em São Paulo</p>
                    </div>
                    <Badge variant="outline">15 anos atrás</Badge>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 w-4 h-4 bg-primary rounded-full"></div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-lg font-bold">2015 - Expansão</h3>
                      <p className="text-muted-foreground">Chegada a 50 cidades do interior</p>
                    </div>
                    <Badge variant="outline">9 anos atrás</Badge>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 w-4 h-4 bg-primary rounded-full"></div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-lg font-bold">2020 - Fibra Óptica</h3>
                      <p className="text-muted-foreground">100% da rede convertida para fibra óptica</p>
                    </div>
                    <Badge variant="outline">4 anos atrás</Badge>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 w-4 h-4 bg-accent rounded-full"></div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-lg font-bold">2024 - Presente</h3>
                      <p className="text-muted-foreground">500K+ clientes em 200+ cidades</p>
                    </div>
                    <Badge>Hoje</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
