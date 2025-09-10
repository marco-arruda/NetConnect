import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, X, Zap, Users, Building } from "lucide-react"

export default function PlanosPage() {
  return (
    <div className="min-h-screen">
      <Header />

      
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6">Planos de Internet</Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-balance mb-6">
              Escolha o plano <span className="text-primary">perfeito</span> para você
            </h1>
            <p className="text-xl text-muted-foreground text-pretty">
              Temos opções para todos os perfis: residencial, familiar ou empresarial. Todos com fibra óptica e suporte
              24/7.
            </p>
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <Users className="h-8 w-8 text-primary mr-3" />
              <h2 className="text-3xl md:text-4xl font-bold">Planos Residenciais</h2>
            </div>
            <p className="text-xl text-muted-foreground">Para sua casa e família</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            
            <Card className="relative hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Básico</CardTitle>
                <CardDescription>Ideal para uso básico</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">200MB</span>
                  <p className="text-muted-foreground">R$ 79,90/mês</p>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Download até 200MB</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Upload até 100MB</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Wi-Fi grátis</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Instalação gratuita</span>
                </div>
                <div className="flex items-center space-x-2">
                  <X className="h-5 w-5 text-muted-foreground" />
                  <span className="text-muted-foreground">Suporte prioritário</span>
                </div>
                <Button className="w-full mt-6">Contratar Agora</Button>
              </CardContent>
            </Card>

            
            <Card className="relative hover:shadow-xl transition-all duration-300 border-primary scale-105">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">Mais Popular</Badge>
              </div>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Premium</CardTitle>
                <CardDescription>Para famílias conectadas</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">500MB</span>
                  <p className="text-muted-foreground">R$ 129,90/mês</p>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Download até 500MB</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Upload até 250MB</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Wi-Fi 6 grátis</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Instalação gratuita</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Suporte prioritário</span>
                </div>
                <Button className="w-full mt-6">Contratar Agora</Button>
              </CardContent>
            </Card>

            
            <Card className="relative hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Ultra</CardTitle>
                <CardDescription>Máxima performance</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">1GB</span>
                  <p className="text-muted-foreground">R$ 199,90/mês</p>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Download até 1GB</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Upload até 500MB</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Wi-Fi 6E grátis</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Instalação gratuita</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Suporte VIP 24/7</span>
                </div>
                <Button className="w-full mt-6">Contratar Agora</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <Building className="h-8 w-8 text-primary mr-3" />
              <h2 className="text-3xl md:text-4xl font-bold">Planos Empresariais</h2>
            </div>
            <p className="text-xl text-muted-foreground">Soluções profissionais para seu negócio</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            <Card className="relative hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Empresarial</CardTitle>
                <CardDescription>Para pequenas e médias empresas</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">1GB</span>
                  <p className="text-muted-foreground">R$ 299,90/mês</p>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Download até 1GB</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Upload até 1GB</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>IP fixo incluso</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>SLA 99.9% garantido</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Suporte técnico especializado</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Instalação e configuração</span>
                </div>
                <Button className="w-full mt-6">Solicitar Proposta</Button>
              </CardContent>
            </Card>

            
            <Card className="relative hover:shadow-xl transition-all duration-300 border-primary">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">Corporativo</Badge>
              </div>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Corporativo</CardTitle>
                <CardDescription>Para grandes empresas</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">10GB+</span>
                  <p className="text-muted-foreground">Sob consulta</p>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Velocidade personalizada</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Múltiplos IPs fixos</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>SLA 99.99% garantido</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Gerente de conta dedicado</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Suporte 24/7 prioritário</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-5 w-5 text-primary" />
                  <span>Redundância e backup</span>
                </div>
                <Button className="w-full mt-6">Falar com Consultor</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Compare os Recursos</h2>
            <p className="text-xl text-muted-foreground">Veja o que está incluso em cada plano</p>
          </div>

          <div className="max-w-6xl mx-auto overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4 font-semibold">Recursos</th>
                  <th className="text-center p-4 font-semibold">Básico</th>
                  <th className="text-center p-4 font-semibold">Premium</th>
                  <th className="text-center p-4 font-semibold">Ultra</th>
                  <th className="text-center p-4 font-semibold">Empresarial</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-4">Velocidade Download</td>
                  <td className="text-center p-4">200MB</td>
                  <td className="text-center p-4">500MB</td>
                  <td className="text-center p-4">1GB</td>
                  <td className="text-center p-4">1GB+</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4">Velocidade Upload</td>
                  <td className="text-center p-4">100MB</td>
                  <td className="text-center p-4">250MB</td>
                  <td className="text-center p-4">500MB</td>
                  <td className="text-center p-4">1GB</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4">Wi-Fi Incluso</td>
                  <td className="text-center p-4">
                    <Check className="h-5 w-5 text-primary mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <Check className="h-5 w-5 text-primary mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <Check className="h-5 w-5 text-primary mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <Check className="h-5 w-5 text-primary mx-auto" />
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-4">IP Fixo</td>
                  <td className="text-center p-4">
                    <X className="h-5 w-5 text-muted-foreground mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <X className="h-5 w-5 text-muted-foreground mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <X className="h-5 w-5 text-muted-foreground mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <Check className="h-5 w-5 text-primary mx-auto" />
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-4">Suporte Prioritário</td>
                  <td className="text-center p-4">
                    <X className="h-5 w-5 text-muted-foreground mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <Check className="h-5 w-5 text-primary mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <Check className="h-5 w-5 text-primary mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <Check className="h-5 w-5 text-primary mx-auto" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Zap className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Pronto para acelerar?</h2>
          <p className="text-xl mb-8 opacity-90">
            Escolha seu plano e tenha internet de fibra óptica instalada em até 48 horas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" className="text-lg px-8">
              Contratar Agora
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              Falar com Consultor
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
