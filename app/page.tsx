"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Wifi, Zap, Shield, Headphones, ArrowRight, Check, Phone, Mail, ChevronLeft, ChevronRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"

export default function HomePage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const heroImages = [
    {
      src: "/modern-family-using-high-speed-internet-at-home-wi.jpg",
      alt: "Família moderna usando internet de alta velocidade em casa",
    },
    {
      src: "/fiber-optic-cables-glowing-with-blue-light-in-data.jpg",
      alt: "Cabos de fibra óptica brilhando com luz azul em data center",
    },
    {
      src: "/technician-installing-fiber-optic-internet-in-mode.jpg",
      alt: "Técnico instalando internet de fibra óptica",
    },
    {
      src: "/young-person-gaming-with-multiple-monitors-and-rgb.jpg",
      alt: "Jovem jogando com múltiplos monitores e RGB",
    },
    {
      src: "/professional-working-from-home-with-video-conferen.jpg",
      alt: "Profissional trabalhando em casa com videoconferência",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1))
    }, 5000)

    return () => clearInterval(interval)
  }, [heroImages.length])

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1))
  }

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex === 0 ? heroImages.length - 1 : prevIndex - 1))
  }

  const goToImage = (index: number) => {
    setCurrentImageIndex(index)
  }

  return (
    <div className="min-h-screen">
      <Header />

      
      <section className="relative pt-16 min-h-screen flex items-center overflow-hidden bg-gray-900">
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover"
                priority={index === 0}
              />
            </div>
          ))}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
        </div>

        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-background/20 backdrop-blur-sm hover:bg-background/40 text-foreground p-2 rounded-full transition-all duration-300"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-background/20 backdrop-blur-sm hover:bg-background/40 text-foreground p-2 rounded-full transition-all duration-300"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToImage(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentImageIndex ? "bg-primary scale-125" : "bg-background/50 hover:bg-background/70"
              }`}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <Badge className="mb-6 animate-fade-in-up">Internet de Alta Velocidade</Badge>
              <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6 animate-fade-in-up animation-delay-200 text-white">
                Conecte-se ao <span className="text-primary">Futuro</span> da Internet
              </h1>
              <p className="text-xl text-white/90 mb-8 text-pretty animate-fade-in-up animation-delay-400">
                Experimente velocidades de até 1GB com estabilidade garantida e suporte 24/7. A melhor conexão para sua
                casa ou empresa.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up animation-delay-600">
                <Button size="lg" className="text-lg px-8">
                  Ver Planos
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 bg-black/30 backdrop-blur-sm border-white/50 text-white hover:bg-black/50 hover:text-white"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  (11) 9999-9999
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-gradient-to-br from-muted/30 to-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Tecnologia que Transforma</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Nossa infraestrutura de fibra óptica oferece a conexão mais estável e rápida do mercado.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span>99.9% de disponibilidade</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span>Latência ultra baixa</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                    <Check className="h-4 w-4 text-primary" />
                  </div>
                  <span>Velocidade simétrica</span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative h-64 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <Image
                  src="/fiber-optic-cables-glowing-with-blue-light-in-data.jpg"
                  alt="Cabos de fibra óptica em data center"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold">Data Center Moderno</h3>
                  <p className="text-sm opacity-90">Infraestrutura de ponta</p>
                </div>
              </div>
              <div className="relative h-64 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <Image
                  src="/technician-installing-fiber-optic-internet-in-mode.jpg"
                  alt="Técnico instalando internet"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold">Instalação Profissional</h3>
                  <p className="text-sm opacity-90">Equipe especializada</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Por que escolher a NetConnect?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Oferecemos a melhor experiência em conectividade com tecnologia de ponta
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Zap className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Ultra Velocidade</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Até 1GB de velocidade para download e upload</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>100% Fibra Óptica</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Tecnologia mais avançada e estável do mercado</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Headphones className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Suporte 24/7</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Atendimento especializado a qualquer hora</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Wifi className="h-8 w-8 text-primary" />
                </div>
                <CardTitle>Wi-Fi Grátis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Roteador Wi-Fi 6 incluso sem custo adicional</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossos Planos</h2>
            <p className="text-xl text-muted-foreground">Escolha o plano ideal para suas necessidades</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            
            <Card className="relative hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Básico</CardTitle>
                <CardDescription>Ideal para uso residencial</CardDescription>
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
                <Button className="w-full mt-6">Contratar</Button>
              </CardContent>
            </Card>

            
            <Card className="relative hover:shadow-xl transition-all duration-300 border-primary">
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
                  <span>Suporte prioritário</span>
                </div>
                <Button className="w-full mt-6">Contratar</Button>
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
                  <span>Suporte VIP 24/7</span>
                </div>
                <Button className="w-full mt-6">Contratar</Button>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/planos">
              <Button variant="outline" size="lg">
                Ver Todos os Planos
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Para Todos os Momentos</h2>
            <p className="text-xl text-muted-foreground">Nossa internet se adapta ao seu estilo de vida</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500">
              <div className="relative h-80">
                <Image
                  src="/young-person-gaming-with-multiple-monitors-and-rgb.jpg"
                  alt="Gaming com internet de alta velocidade"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-xl font-bold mb-2">Gaming</h3>
                  <p className="text-sm opacity-90">Zero lag, máxima performance</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500">
              <div className="relative h-80">
                <Image
                  src="/professional-working-from-home-with-video-conferen.jpg"
                  alt="Home office com internet estável"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-xl font-bold mb-2">Home Office</h3>
                  <p className="text-sm opacity-90">Conexão estável para trabalhar</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500">
              <div className="relative h-80">
                <Image
                  src="/family-watching-streaming-movies-together-on-smart.jpg"
                  alt="Família assistindo streaming"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-xl font-bold mb-2">Streaming</h3>
                  <p className="text-sm opacity-90">4K sem travamentos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Pronto para se conectar?</h2>
          <p className="text-xl mb-8 opacity-90">Entre em contato conosco e descubra o plano ideal para você</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" className="text-lg px-8">
              <Phone className="mr-2 h-5 w-5" />
              Ligar Agora
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              <Mail className="mr-2 h-5 w-5" />
              Enviar E-mail
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
