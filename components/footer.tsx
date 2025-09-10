import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div>
            <div className="mb-4">
              <Image
                src="/netconnect-logo-footer.png"
                alt="NetConnect"
                width={150}
                height={60}
                className="h-12 w-auto"
              />
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Conectando você ao futuro com internet de alta velocidade e qualidade superior.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 hover:text-primary cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 hover:text-primary cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>

          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/quem-somos" className="hover:text-primary transition-colors">
                  Quem Somos
                </Link>
              </li>
              <li>
                <Link href="/planos" className="hover:text-primary transition-colors">
                  Planos
                </Link>
              </li>
              <li>
                <Link href="/contatos" className="hover:text-primary transition-colors">
                  Contatos
                </Link>
              </li>
            </ul>
          </div>

          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Serviços</h4>
            <ul className="space-y-2 text-sm">
              <li>Internet Residencial</li>
              <li>Internet Empresarial</li>
              <li>Suporte Técnico</li>
              <li>Instalação Gratuita</li>
            </ul>
          </div>

          
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contato</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>(11) 9999-9999</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>contato@netconnect.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>São Paulo, SP</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm">
          <p>&copy; 2024 NetConnect. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
